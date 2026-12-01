"use client";

import { useEffect, useRef, useState } from "react";
import { projects, projectStatuses, whenOf, type Project, type ProjectStatus } from "@/lib/projects";
import "./projects-globe.css";

/**
 * Projects globe. A large dotted globe, tilted so India's latitude sits at
 * the centre and zoomed so India's campuses read clearly, revolves slowly;
 * it eases right down while India faces the viewer, so the markers are on
 * screen most of the time. Three status tabs switch which projects are listed
 * (a ruled list on the left) and marked; hovering or focusing a project turns
 * the globe to its campus and labels it.
 *
 * Land comes from public/globe-land-hd.png: Natural Earth's 1:50m land outline
 * (public domain, via the world-atlas package), rasterised at 0.2°.
 */

type Vec3 = [number, number, number];

const DEG = Math.PI / 180;
/** Central India (lon 80) facing the viewer. */
const INDIA_PHI = -80 * DEG;
/** Tilt so latitude 22 (central India) sits at the centre of the view. */
const THETA = -22 * DEG;
/** Radians per second at full speed (about 45 s a turn), and the share kept over India. */
const SPIN = 0.14;
const SLOW = 0.16;
/** Degrees between dots. */
const STEP = 0.5;

/** Globe colours: white to periwinkle, navy land and markers. */
const INK = "43, 54, 168";
const SEA = "107, 123, 230";
const MARK = "28, 37, 125";

function toVec(lat: number, lon: number): Vec3 {
  const r = lat * DEG;
  const a = lon * DEG;
  const c = Math.cos(r);
  return [c * Math.sin(a), Math.sin(r), c * Math.cos(a)];
}

const CT = Math.cos(THETA);
const ST = Math.sin(THETA);

/** Spin around the polar axis by phi, then tilt towards the viewer. */
function rotate(x: number, y: number, z: number, phi: number): Vec3 {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const x1 = x * cp + z * sp;
  const z1 = -x * sp + z * cp;
  return [x1, y * CT + z1 * ST, -y * ST + z1 * CT];
}

/** Shortest signed angle from a to b. */
const angleTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/** Dots evenly spaced on the sphere, split into land and (sparser) ocean. Flat xyz arrays. */
async function makeDots() {
  const img = new Image();
  img.src = "/globe-land-hd.png";
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(img, 0, 0);
  const { data, width, height } = x.getImageData(0, 0, c.width, c.height);
  const isLand = (lat: number, lon: number) => {
    const u = Math.min(width - 1, Math.floor(((lon + 180) / 360) * width));
    const v = Math.min(height - 1, Math.floor(((90 - lat) / 180) * height));
    return data[(v * width + u) * 4] > 127;
  };
  const land: number[] = [];
  const ocean: number[] = [];
  let row = 0;
  for (let lat = -90 + STEP / 2; lat < 90; lat += STEP, row++) {
    const n = Math.max(1, Math.round((360 / STEP) * Math.cos(lat * DEG)));
    for (let i = 0; i < n; i++) {
      const lon = -180 + (i + 0.5) * (360 / n);
      if (isLand(lat, lon)) land.push(...toVec(lat, lon));
      else if (row % 3 === 0 && i % 3 === 0) ocean.push(...toVec(lat, lon));
    }
  }
  return { land: new Float32Array(land), ocean: new Float32Array(ocean) };
}

/** Every project of a status; those with a known campus get a marker. */
const byStatus = (s: ProjectStatus) => projects.filter((p) => p.status === s);

/** Rows shown before "Show all"; the full list then scrolls inside the panel. */
const LIST_MAX = 6;

const ALL_STATUSES = projectStatuses.map((s) => s.id);

/**
 * `statuses` picks which tabs show (all three by default, as on the home page).
 * With one, the tab band is left out and only that status's projects are listed
 * and marked, as on the /projects/<status> pages.
 */
export function ProjectsGlobe({ statuses = ALL_STATUSES }: { statuses?: ProjectStatus[] }) {
  const [status, setStatus] = useState<ProjectStatus>(statuses[0]);
  const statusRef = useRef(status);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const hoveredRef = useRef(hovered);
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const all = byStatus(status);
  const visible = expanded ? all : all.slice(0, LIST_MAX);
  const more = all.length - Math.min(all.length, LIST_MAX);
  const label = projectStatuses.find((s) => s.id === status)!;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    let cancelled = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let R = 0;
    let cx = 0;
    let cy = 0;
    // Start a little before India so the first thing the globe does is bring it round.
    let phi = INDIA_PHI - (reduceMotion ? 0 : 35 * DEG);
    let last = performance.now();
    let dots: { land: Float32Array; ocean: Float32Array } | null = null;
    let readyAt = 0;
    const font = getComputedStyle(document.body).fontFamily;
    const shell = document.createElement("canvas");
    const sctx = shell.getContext("2d")!;

    /** The sphere's body and rim, drawn once per size. */
    const paintShell = () => {
      shell.width = Math.round(W * dpr);
      shell.height = Math.round(H * dpr);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, W, H);
      const body = sctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, 0, cx, cy, R);
      body.addColorStop(0, "#FFFFFF");
      body.addColorStop(0.55, "#F3F5FE");
      body.addColorStop(0.85, "#E4E8FD");
      body.addColorStop(1, "#CBD2F8");
      sctx.save();
      sctx.shadowColor = "rgba(107, 123, 230, 0.28)";
      sctx.shadowBlur = 70;
      sctx.fillStyle = body;
      sctx.beginPath();
      sctx.arc(cx, cy, R, 0, Math.PI * 2);
      sctx.fill();
      sctx.restore();
      sctx.strokeStyle = "rgba(107, 123, 230, 0.4)";
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.arc(cx, cy, R, 0, Math.PI * 2);
      sctx.stroke();
    };

    const measure = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      if (W < 640) {
        R = Math.min(W * 0.8, 360);
        cx = W / 2;
        cy = H * 0.62;
      } else {
        // A large globe whose curve shows on both sides, India big at its centre.
        R = Math.min(H * 0.98, W * 0.56);
        cx = W * 0.5;
        cy = H * 0.6;
      }
      paintShell();
    };

    const BANDS = 6;
    const drawDots = () => {
      if (!dots) return;
      const layers: [Float32Array, number, string, number][] = [
        [dots.ocean, Math.max(1.1, R / 460), SEA, 0.2],
        [dots.land, Math.max(1.7, R / 270), INK, 0.9],
      ];
      for (const [arr, size, rgb, maxAlpha] of layers) {
        const paths = Array.from({ length: BANDS }, () => new Path2D());
        const half = size / 2;
        for (let i = 0; i < arr.length; i += 3) {
          const v = rotate(arr[i], arr[i + 1], arr[i + 2], phi);
          if (v[2] <= 0.05) continue;
          const sx = cx + v[0] * R;
          const sy = cy - v[1] * R;
          if (sx < -4 || sy < -4 || sx > W + 4 || sy > H + 4) continue;
          paths[Math.min(BANDS - 1, Math.floor(v[2] * v[2] * BANDS))].rect(sx - half, sy - half, size, size);
        }
        for (let b = 0; b < BANDS; b++) {
          ctx.fillStyle = `rgba(${rgb}, ${maxAlpha * (0.18 + 0.82 * ((b + 1) / BANDS) ** 1.5)})`;
          ctx.fill(paths[b]);
        }
      }
    };

    let shown = statusRef.current;
    let list = byStatus(shown);

    const render = (time: number) => {
      if (shown !== statusRef.current) {
        shown = statusRef.current;
        list = byStatus(shown);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      // A collapsed layout (hidden tab, zero-size wrap) leaves the shell empty; drawing it would throw.
      if (shell.width === 0 || shell.height === 0) return;
      ctx.drawImage(shell, 0, 0, W, H);
      drawDots();

      // Markers: a soft pulsing ring and a solid navy dot ringed in white.
      const pulse = reduceMotion ? 0.5 : (time % 2200) / 2200;
      const focus = hoveredRef.current;
      list.forEach((p, i) => {
        if (!p.at) return;
        const v = rotate(...toVec(...p.at), phi);
        if (v[2] <= 0.08) return;
        const mx = cx + v[0] * R;
        const my = cy - v[1] * R;
        const fade = Math.min(1, (v[2] - 0.08) * 5);
        ctx.globalAlpha = fade * (focus !== null && focus !== i ? 0.35 : 1);
        ctx.fillStyle = `rgba(${MARK}, ${0.22 * (1 - pulse)})`;
        ctx.beginPath();
        ctx.arc(mx, my, 6 + pulse * 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgb(${MARK})`;
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mx, my, focus === i ? 6.5 : 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Label the focused campus.
      const focused = focus !== null ? list[focus] : undefined;
      if (focused?.at) {
        const v = rotate(...toVec(...focused.at), phi);
        if (v[2] > 0.1) {
          const mx = cx + v[0] * R;
          const my = cy - v[1] * R;
          const text = focused.city ?? focused.college;
          ctx.font = `500 13px ${font}`;
          const w = ctx.measureText(text).width + 24;
          const h = 28;
          const x = mx - w / 2;
          const y = my - h - 14;
          ctx.globalAlpha = Math.min(1, v[2] * 4);
          ctx.save();
          ctx.shadowColor = "rgba(28, 37, 125, 0.18)";
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 4;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.roundRect(x, y, w, h, 6);
          ctx.fill();
          ctx.restore();
          ctx.strokeStyle = "#E5EDF5";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.moveTo(mx - 5, y + h - 0.5);
          ctx.lineTo(mx + 5, y + h - 0.5);
          ctx.lineTo(mx, y + h + 5);
          ctx.fill();
          ctx.fillStyle = "#061B31";
          ctx.textBaseline = "middle";
          ctx.fillText(text, x + 12, y + h / 2 + 0.5);
          ctx.globalAlpha = 1;
        }
      }

      // Fade the globe in once its dots are ready.
      canvas.style.opacity = readyAt ? String(Math.min(1, (time - readyAt) / 900)) : "0";
    };

    let raf = 0;
    let inView = false;
    let drawnAt = 0;
    const frame = (time: number) => {
      // 30 fps is plenty for a slow globe and halves the drawing work.
      if (time - drawnAt < 31) {
        raf = inView && !reduceMotion ? requestAnimationFrame(frame) : 0;
        return;
      }
      drawnAt = time;
      const dt = Math.min(0.1, (time - last) / 1000);
      last = time;
      const focus = hoveredRef.current;
      const target = focus !== null ? list[focus] : undefined;
      if (target?.at) {
        // Turn the shortest way round until the campus faces the viewer.
        const delta = angleTo(phi, -target.at[1] * DEG);
        phi += reduceMotion ? delta : delta * (1 - Math.exp(-dt * 5));
      } else if (!reduceMotion) {
        // Full speed round the far side, easing right down while India faces the viewer.
        const off = Math.abs(angleTo(phi, INDIA_PHI)) / (70 * DEG);
        const t = Math.min(1, off);
        phi += dt * SPIN * (SLOW + (1 - SLOW) * t * t * (3 - 2 * t));
      }
      render(time);
      raf = inView && !reduceMotion ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) kick();
    });
    io.observe(wrap);
    const ro = new ResizeObserver(() => {
      measure();
      kick();
    });
    ro.observe(wrap);
    measure();

    makeDots().then((d) => {
      if (cancelled) return;
      dots = d;
      readyAt = performance.now();
      kick();
    });

    // Redraw on a tab change or hover when the loop is idle (reduced motion).
    const onSwitch = () => kick();
    wrap.addEventListener("projects:switch", onSwitch);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener("projects:switch", onSwitch);
    };
  }, []);

  useEffect(() => {
    hoveredRef.current = hovered;
    wrapRef.current?.dispatchEvent(new Event("projects:switch"));
  }, [hovered]);

  // Tell the canvas loop which status to draw.
  useEffect(() => {
    statusRef.current = status;
    wrapRef.current?.dispatchEvent(new Event("projects:switch"));
  }, [status]);

  const counts = Object.fromEntries(projectStatuses.map((s) => [s.id, byStatus(s.id).length])) as Record<ProjectStatus, number>;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {statuses.length > 1 && (
        <div
          role="tablist"
          aria-label="Project status"
          className="grid border-y border-line"
          style={{ gridTemplateColumns: `repeat(${statuses.length}, minmax(0, 1fr))` }}
        >
          {projectStatuses
            .filter((s) => statuses.includes(s.id))
            .map((s) => {
              const active = s.id === status;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`projects-tab-${s.id}`}
                  aria-selected={active}
                  aria-controls="projects-panel"
                  onClick={() => {
                    setHovered(null);
                    setExpanded(false);
                    setStatus(s.id);
                    listRef.current?.scrollTo({ top: 0 });
                  }}
                  className="projects-tab group relative px-3 py-5 text-center sm:py-6"
                  data-active={active || undefined}
                >
                  <span
                    className={`block text-[clamp(28px,2.8vw,40px)] leading-none font-normal tracking-[-0.03em] tabular-nums transition-colors duration-300 ${
                      active ? "text-text" : "text-text-muted/70 group-hover:text-text-muted"
                    }`}
                  >
                    {counts[s.id]}
                  </span>
                  <span
                    className={`mt-2.5 inline-flex items-center gap-2 text-[14px] leading-[1.5] font-medium transition-colors duration-300 ${
                      active ? "text-text" : "text-text-muted"
                    }`}
                  >
                    <i className="h-2 w-2 rounded-full" style={{ background: s.color }} aria-hidden="true" />
                    {s.label}
                  </span>
                </button>
              );
            })}
        </div>
      )}

      <div
        id="projects-panel"
        role={statuses.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={statuses.length > 1 ? `projects-tab-${status}` : undefined}
        className={`pg-panel ${statuses.length > 1 ? "" : "border-t border-line"}`}
      >
        {/* The globe: on top on phones, the right-hand column from md. */}
        <div ref={wrapRef} className="pg-globe">
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" style={{ opacity: 0 }} aria-hidden="true" />
        </div>

        {/* The projects of the tab in view, as a ruled list; hovering a row turns the globe to its campus. */}
        <div ref={listRef} className="pg-list" data-expanded={expanded || undefined}>
          <p className="pg-list__head">
            <span>
              {label.label} · {all.length} {all.length === 1 ? "program" : "programs"}
            </span>
            <span className="text-text-muted">Select one to find it</span>
          </p>
          <ul key={status}>
            {visible.map((p, i) => (
              <li
                key={p.title}
                tabIndex={0}
                className="pg-row"
                data-active={hovered === i || undefined}
                style={{ animationDelay: `${(i < LIST_MAX ? i : i - LIST_MAX) * 40}ms` }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
              >
                <Row project={p} />
              </li>
            ))}
          </ul>
          {more > 0 && (
            <button
              type="button"
              className="pg-list__more"
              aria-expanded={expanded}
              aria-controls="projects-panel"
              onClick={() => {
                setHovered(null);
                setExpanded((e) => !e);
                // Collapsing: back to the top of the list.
                if (expanded) listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {expanded ? "Show fewer" : `Show all ${all.length} ${label.label.toLowerCase()} programs`}
              <span className="pg-list__chev" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ project }: { project: Project }) {
  const color = projectStatuses.find((s) => s.id === project.status)!.color;
  const n = project.courses.length;
  return (
    <>
      <i className="pg-row__dot" style={{ background: color }} aria-hidden="true" />
      <span className="min-w-0">
        <span className="pg-row__title">{project.title}</span>
        <span className="pg-row__meta">
          {[project.city ?? project.college, whenOf(project), n > 0 && `${n} ${n === 1 ? "course" : "courses"}`]
            .filter(Boolean)
            .join(" · ")}
        </span>
      </span>
    </>
  );
}
