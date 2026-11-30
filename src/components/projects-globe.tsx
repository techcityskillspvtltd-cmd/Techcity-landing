"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, projectStatuses, whenOf, type Project, type ProjectStatus } from "@/lib/projects";

/**
 * Projects globe, zoomed in on India: a close dotted view of the subcontinent
 * on the curve of the globe, swaying very slightly, with a marker on each
 * campus. Three status tabs switch which projects are listed on the left and
 * marked on the map. Hovering (or focusing) a project labels its campus.
 *
 * Land dots are sampled from public/globe-land.png (equirectangular land mask,
 * from the cobe package, MIT), only over the window around India, finely
 * enough to read as a map at this zoom. The soft glow is drawn once per size;
 * dots and markers are drawn each frame.
 */

type Vec3 = [number, number, number];

const DEG = Math.PI / 180;
/** Centre of the view: central India (lat 22, lon 80) faces the viewer. */
const BASE_PHI = -80 * DEG;
const THETA = -22 * DEG;
/** The sway: ±1.5° of longitude, about 25 s each way. */
const SWAY = 1.5 * DEG;
/** The map window sampled for dots (lat, lon), a little wider than India. */
const WINDOW = { lat: [-10, 52], lon: [46, 114] } as const;
/** Dots fade out in a circle of this radius (in units of the globe's radius), so the window's edges never show. */
const LENS = 0.38;

const rgbOf = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};
const STATUS_RGB = Object.fromEntries(projectStatuses.map((s) => [s.id, rgbOf(s.color)])) as Record<ProjectStatus, string>;

function toVec(lat: number, lon: number): Vec3 {
  const r = (lat * Math.PI) / 180;
  const a = (lon * Math.PI) / 180;
  const c = Math.cos(r);
  return [c * Math.sin(a), Math.sin(r), c * Math.cos(a)];
}

/** Spin around the y axis by phi, then tilt around the x axis. */
function rotate([x, y, z]: Vec3, phi: number): Vec3 {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const x1 = x * cp + z * sp;
  const z1 = -x * sp + z * cp;
  const ct = Math.cos(THETA);
  const st = Math.sin(THETA);
  return [x1, y * ct + z1 * st, -y * st + z1 * ct];
}

/** Evenly spaced dots over the map window, split into land and (sparser) ocean. Flat xyz arrays. */
async function makeDots(step: number) {
  const img = new Image();
  img.src = "/globe-land.png";
  await img.decode();
  // Only the window is needed; scale it up with smoothing so the coastline is
  // interpolated rather than stepped when it is thresholded at this zoom.
  const SCALE = 4;
  const sx = ((WINDOW.lon[0] + 180) / 360) * img.width;
  const sy = ((90 - WINDOW.lat[1]) / 180) * img.height;
  const sw = ((WINDOW.lon[1] - WINDOW.lon[0]) / 360) * img.width;
  const sh = ((WINDOW.lat[1] - WINDOW.lat[0]) / 180) * img.height;
  const c = document.createElement("canvas");
  c.width = Math.round(sw * SCALE);
  c.height = Math.round(sh * SCALE);
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = "high";
  x.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  const { data, width, height } = x.getImageData(0, 0, c.width, c.height);
  const isLand = (lat: number, lon: number) => {
    const u = Math.min(width - 1, Math.max(0, Math.floor(((lon - WINDOW.lon[0]) / (WINDOW.lon[1] - WINDOW.lon[0])) * width)));
    const v = Math.min(height - 1, Math.max(0, Math.floor(((WINDOW.lat[1] - lat) / (WINDOW.lat[1] - WINDOW.lat[0])) * height)));
    return data[(v * width + u) * 4] > 127;
  };
  const land: number[] = [];
  const ocean: number[] = [];
  let row = 0;
  for (let lat = WINDOW.lat[0] + step / 2; lat < WINDOW.lat[1]; lat += step, row++) {
    // Wider steps in longitude away from the equator keep the spacing even on the sphere.
    const lonStep = step / Math.cos(lat * DEG);
    let i = 0;
    for (let lon = WINDOW.lon[0] + lonStep / 2; lon < WINDOW.lon[1]; lon += lonStep, i++) {
      if (isLand(lat, lon)) land.push(...toVec(lat, lon));
      else if (row % 2 === 0 && i % 2 === 0) ocean.push(...toVec(lat, lon));
    }
  }
  return { land: new Float32Array(land), ocean: new Float32Array(ocean) };
}

/** Every project of a status; those with a known campus get a marker. */
const byStatus = (s: ProjectStatus) => projects.filter((p) => p.status === s);

/** The list beside the map stays short, so the section keeps its height; the rest are a link away. */
const LIST_MAX = 5;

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

  const all = byStatus(status);
  const visible = all.slice(0, LIST_MAX);
  const more = all.length - visible.length;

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
    let phi = BASE_PHI;
    let dots: { land: Float32Array; ocean: Float32Array } | null = null;
    let readyAt = 0;
    const font = getComputedStyle(document.body).fontFamily;
    const shell = document.createElement("canvas");
    const sctx = shell.getContext("2d")!;

    const toScreen = (v: Vec3, rad = 1) => ({ x: cx + v[0] * R * rad, y: cy - v[1] * R * rad });

    /** A soft glow behind the map and the faint curve of the globe; it doesn't change as the map sways. */
    const paintShell = () => {
      shell.width = Math.round(W * dpr);
      shell.height = Math.round(H * dpr);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, W, H);
      const glow = sctx.createRadialGradient(cx, cy, 0, cx, cy, R * (LENS + 0.08));
      glow.addColorStop(0, "rgba(228, 232, 253, 0.95)");
      glow.addColorStop(0.55, "rgba(238, 241, 254, 0.6)");
      glow.addColorStop(0.85, "rgba(255, 241, 214, 0.35)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      sctx.fillStyle = glow;
      sctx.fillRect(0, 0, W, H);
    };

    const measure = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      if (W < 768) {
        // Under the list, in the space kept for it at the bottom of the panel.
        R = Math.min(W * 1.25, 500);
        cx = W / 2;
        cy = H - 170;
      } else {
        // India fills the right of the panel; the list sits on the left.
        R = Math.min(H * 1.22, W * 0.75);
        cx = W * 0.7;
        cy = H * 0.5;
      }
      paintShell();
    };

    const BUCKETS = 5;
    const drawDots = () => {
      if (!dots) return;
      const layers: [Float32Array, number, string, number][] = [
        [dots.ocean, 1.2, "107, 123, 230", 0.16],
        [dots.land, 2, "59, 71, 196", 0.8],
      ];
      for (const [arr, s, rgb, maxAlpha] of layers) {
        const paths = Array.from({ length: BUCKETS }, () => new Path2D());
        const fade = R * LENS;
        for (let i = 0; i < arr.length; i += 3) {
          const v = rotate([arr[i], arr[i + 1], arr[i + 2]], phi);
          if (v[2] <= 0.04) continue;
          const q = toScreen(v);
          if (q.y > H + 4 || q.x > W + 4 || q.y < -4 || q.x < -4) continue;
          // A lens vignette: dots fade out towards the edge of the view.
          const d = Math.hypot(q.x - cx, q.y - cy) / fade;
          if (d >= 1) continue;
          const b = Math.min(BUCKETS - 1, Math.floor((1 - d * d) * BUCKETS));
          paths[b].rect(q.x - s / 2, q.y - s / 2, s, s);
        }
        for (let b = 0; b < BUCKETS; b++) {
          ctx.fillStyle = `rgba(${rgb}, ${maxAlpha * ((b + 1) / BUCKETS) ** 1.4})`;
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
      const rgb = STATUS_RGB[shown];

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      // A collapsed layout (hidden tab, zero-size wrap) leaves the shell empty; drawing it would throw.
      if (shell.width === 0 || shell.height === 0) return;
      ctx.drawImage(shell, 0, 0, W, H);
      drawDots();

      // Markers: a soft pulsing ring and a solid dot ringed in white.
      const pulse = reduceMotion ? 0.5 : (time % 2000) / 2000;
      const focus = hoveredRef.current;
      list.forEach((p, i) => {
        if (!p.at) return;
        const v = rotate(toVec(...p.at), phi);
        if (v[2] <= 0) return;
        const m = toScreen(v);
        const dim = focus !== null && focus !== i;
        ctx.globalAlpha = dim ? 0.35 : 1;
        ctx.fillStyle = `rgba(${rgb}, ${0.28 * (1 - pulse)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 5 + pulse * 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgb(${rgb})`;
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(m.x, m.y, focus === i ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Label the focused campus on its marker.
      const focused = focus !== null ? list[focus] : undefined;
      if (focused?.at) {
        const v = rotate(toVec(...focused.at), phi);
        if (v[2] > 0.05) {
          const m = toScreen(v);
          const text = focused.city ?? focused.college;
          ctx.font = `500 13px ${font}`;
          const tw = ctx.measureText(text).width;
          const w = tw + 24;
          const h = 28;
          const x = m.x - w / 2;
          const y = m.y - h - 14;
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
          ctx.moveTo(m.x - 5, y + h - 0.5);
          ctx.lineTo(m.x + 5, y + h - 0.5);
          ctx.lineTo(m.x, y + h + 5);
          ctx.fill();
          ctx.fillStyle = "#061B31";
          ctx.textBaseline = "middle";
          ctx.fillText(text, x + 12, y + h / 2 + 0.5);
          ctx.globalAlpha = 1;
        }
      }

      // Fade the globe in once its dots are ready (inline, so no stylesheet is needed).
      canvas.style.opacity = readyAt ? String(Math.min(1, (time - readyAt) / 900)) : "0";
    };

    let raf = 0;
    let inView = false;
    const frame = (time: number) => {
      // A slow sway around India; every campus stays in view, so hovering only labels it.
      if (!reduceMotion) phi = BASE_PHI + Math.sin(time / 4000) * SWAY;
      render(time);
      raf = inView && !reduceMotion ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) {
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

    makeDots(0.34).then((d) => {
      if (cancelled) return;
      dots = d;
      readyAt = performance.now();
      kick();
    });

    // Redraw on a tab change when the loop is idle (reduced motion).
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
    <div className="flex flex-1 flex-col">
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
                    setStatus(s.id);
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
        ref={wrapRef}
        id="projects-panel"
        role={statuses.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={statuses.length > 1 ? `projects-tab-${status}` : undefined}
        className={`relative flex min-h-[460px] flex-1 flex-col overflow-hidden md:min-h-0 ${statuses.length > 1 ? "" : "border-t border-line"}`}
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" style={{ opacity: 0 }} aria-hidden="true" />
        {/* Projects list: above the globe below md, a column on the left from md (it sets the panel's height). */}
        <ul
          key={status}
          className="projects-list relative z-[1] flex flex-col gap-3 px-5 pt-6 sm:px-10 md:absolute md:inset-y-0 md:left-0 md:w-[min(44%,440px)] md:overflow-y-auto md:py-8 md:[mask-image:linear-gradient(to_bottom,transparent,black_24px,black_calc(100%-48px),transparent)] md:[scrollbar-width:none]"
        >
          {visible.map((p, i) => (
            <li
              key={p.title}
              tabIndex={0}
              className="projects-card"
              data-active={hovered === i || undefined}
              style={{ animationDelay: `${i * 60}ms` }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
            >
              <ProjectCardBody project={p} />
            </li>
          ))}
          {more > 0 && (
            <li className="pl-1">
              <Link href={`/projects/${status}`} className="text-[14px] font-medium text-accent hover:underline">
                And {more} more {projectStatuses.find((s) => s.id === status)!.label.toLowerCase()} projects
              </Link>
            </li>
          )}
        </ul>
        <div aria-hidden="true" className="h-[340px] md:hidden" />
      </div>
    </div>
  );
}

function ProjectCardBody({ project }: { project: Project }) {
  const color = projectStatuses.find((s) => s.id === project.status)!.color;
  const n = project.courses.length;
  return (
    <>
      <p className="flex items-start gap-2 text-[15px] leading-[1.4] font-medium text-text">
        <i className="mt-[6px] h-2 w-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden="true" />
        <span className="line-clamp-1">{project.title}</span>
      </p>
      <p className="mt-1 truncate pl-4 text-[13px] leading-[1.5] text-text-muted">
        {[project.city ?? project.college, whenOf(project), n > 0 && `${n} ${n === 1 ? "course" : "courses"}`]
          .filter(Boolean)
          .join(" · ")}
      </p>
    </>
  );
}
