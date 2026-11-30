/* eslint-disable @next/next/no-img-element -- local portrait files */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { HoverArrow } from "@/components/hover-arrow";
import { ArrowRightIcon } from "@/components/pikaicons";
import { Crumbs, SectionHead } from "@/components/page-blocks";
import { TRACK_TINT, type Profile } from "@/lib/company";
import { container } from "@/lib/layout";
import { figures } from "@/lib/site";
import "./team-page.css";

/*
 * Parts for the Team page (/company/team), after Stripe's people pages. Until
 * real photos are added (see `photo` in lib/company.ts), each portrait is a
 * monogram cover: a brand-tone backdrop with fine concentric rings and the
 * person's initials set large, so it reads as a designed card rather than a
 * missing picture. A photo, when set, replaces the cover.
 */

/** Cover tones, from the brand ramp; assigned in turn so neighbours differ. */
export const BACKDROPS = ["mist", "honey", "lavender", "navy", "cream", "periwinkle"] as const;
export type Backdrop = (typeof BACKDROPS)[number];

export function Portrait({
  name,
  initials,
  photo,
  backdrop,
  tag,
  caption,
  size = "md",
}: {
  name: string;
  initials: string;
  photo?: string;
  backdrop: Backdrop;
  /** A small label on the picture (the trainer's track). */
  tag?: { label: string; tint: string };
  /** Name and role on a glass label at the foot (hero cards). */
  caption?: { name: string; role: string };
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span className="tm-portrait" data-backdrop={backdrop} data-size={size}>
      {photo ? (
        <img src={photo} alt={`Portrait of ${name}`} loading="lazy" decoding="async" className="tm-portrait__img" />
      ) : (
        <span className="tm-portrait__cover" role="img" aria-label={name}>
          <span className="tm-portrait__rings" />
          <span className="tm-portrait__mono">{initials}</span>
        </span>
      )}
      {tag && (
        <span className="tm-portrait__tag" style={{ "--tint": tag.tint } as CSSProperties}>
          <i aria-hidden="true" />
          {tag.label}
        </span>
      )}
      {caption && (
        <span className="tm-portrait__caption">
          <span className="block truncate text-[14px] font-medium text-text">{caption.name}</span>
          <span className="block truncate text-[12px] text-text-muted">{caption.role}</span>
        </span>
      )}
    </span>
  );
}

/** A small round monogram, for the roster's facepile and the full roster list. */
export function Face({
  initials,
  photo,
  backdrop,
  name,
  size,
}: {
  initials: string;
  photo?: string;
  backdrop: Backdrop;
  name: string;
  size?: "lg";
}) {
  return (
    <span className="tm-face" data-backdrop={backdrop} data-size={size} title={size ? undefined : name}>
      {photo ? <img src={photo} alt="" /> : initials}
    </span>
  );
}

type Person = { name: string; initials: string; photo?: string };

/**
 * Hero picture: the two directors as captioned portrait cards, and a roster
 * card under them with the trainers' faces, the count and the three tracks.
 */
export function TeamHero({
  directors,
  trainers,
  tracks,
}: {
  directors: (Person & { role: string })[];
  trainers: Person[];
  tracks: { label: string; tint: string }[];
}) {
  return (
    <div className="tm-hero">
      <div className="tm-hero__pair">
        {directors.map((d, i) => (
          <Portrait
            key={d.name}
            name={d.name}
            initials={d.initials}
            photo={d.photo}
            backdrop={i === 0 ? "navy" : "honey"}
            caption={{ name: d.name, role: d.role }}
          />
        ))}
      </div>
      <div className="tm-roster">
        <div className="flex items-center justify-between gap-4">
          <span className="tm-roster__faces">
            {trainers.map((t, i) => (
              <Face key={t.name} name={t.name} initials={t.initials} photo={t.photo} backdrop={BACKDROPS[(i + 2) % BACKDROPS.length]} />
            ))}
          </span>
          <span className="tm-roster__count">{figures.trainers} trainers</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-3.5">
          {tracks.map((t) => (
            <span key={t.label} className="inline-flex items-center gap-1.5 text-[13px] text-text-muted">
              <i className="h-1.5 w-1.5 rounded-full" style={{ background: t.tint }} aria-hidden="true" />
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ cards */

/** Tones for trainer cards, assigned in turn so neighbours differ. */
const CARD_TONES: Backdrop[] = ["mist", "lavender", "honey", "cream", "periwinkle", "mist", "honey", "lavender"];
export const toneFor = (i: number) => CARD_TONES[i % CARD_TONES.length];

/**
 * A trainer in the grid: the portrait (photo or monogram cover), the name,
 * the role and place, and up to two subjects. The whole card opens the
 * trainer's profile.
 */
export function TrainerCard({ person, index }: { person: Profile; index: number }) {
  const where = person.director ? person.role : [person.location, person.experience].filter(Boolean).join(" · ") || person.role;
  return (
    <Link href={`/company/team/${person.slug}`} className="tm-card group" data-director={person.director || undefined}>
      <Portrait
        name={person.name}
        initials={person.initials}
        photo={person.photo}
        backdrop={person.director ? "navy" : toneFor(index)}
        tag={person.director ? { label: "Co-founder", tint: "var(--g-amber)" } : person.track ? { label: person.track === "Artificial intelligence" ? "AI" : person.track, tint: TRACK_TINT[person.track] } : undefined}
        size="sm"
      />
      <span className="tm-card__body">
        <span className="tm-card__name">
          {person.name}
          <span className="tm-card__arrow" aria-hidden="true">
            <ArrowRightIcon width={14} height={14} />
          </span>
        </span>
        <span className="tm-card__meta">{where}</span>
        {person.subjects.length > 0 && !person.director && (
          <span className="tm-card__chips">
            {person.subjects.slice(0, 2).map((s) => (
              <span key={s} className="tm-chip">
                {s}
              </span>
            ))}
            {person.subjects.length > 2 && <span className="tm-chip">+{person.subjects.length - 2}</span>}
          </span>
        )}
      </span>
    </Link>
  );
}

/** A director, large: portrait, role badge, focus, the first line of the bio and a link to the profile. */
export function DirectorCard({ person, index }: { person: Profile; index: number }) {
  return (
    <Link href={`/company/team/${person.slug}`} className="tm-lead group">
      <Portrait
        name={person.name}
        initials={person.initials}
        photo={person.photo}
        backdrop={index === 0 ? "navy" : "honey"}
        size="lg"
      />
      <span className="flex flex-col">
        <span className="tm-badge">
          <i aria-hidden="true" />
          {person.role}
        </span>
        <span className="mt-4 text-[clamp(26px,2.4vw,34px)] leading-[1.1] font-normal tracking-[-0.03em] text-text">{person.name}</span>
        <span className="mt-3 flex flex-wrap gap-2">
          {person.subjects.map((s) => (
            <span key={s} className="tm-chip">
              {s}
            </span>
          ))}
        </span>
        <span className="mt-5 text-[15px] leading-[1.7] text-text-soft">{person.description[0]}</span>
        <span className="mt-6 inline-flex items-center text-[15px] font-medium text-accent">
          View profile
          <HoverArrow />
        </span>
      </span>
    </Link>
  );
}

/* ---------------------------------------------------------- profile */

const missing = <span className="text-text-muted">Being updated</span>;

/**
 * A person's profile page: a hero with the portrait, name, role and a line
 * about them; a ruled strip with experience, subjects, languages and
 * location; what they do; then more of the team.
 */
export function ProfileView({ person, more }: { person: Profile; more: Profile[] }) {
  const facts: { label: string; value: ReactNode }[] = [
    { label: "Experience", value: person.experience ?? missing },
    {
      label: person.director ? "Focus" : "Subjects",
      value: person.subjects.length ? (
        <span className="flex flex-wrap gap-1.5">
          {person.subjects.map((s) => (
            <span key={s} className="tm-chip">
              {s}
            </span>
          ))}
        </span>
      ) : (
        missing
      ),
    },
    { label: "Languages", value: person.languages.join(", ") },
    { label: "Location", value: person.location ?? missing },
  ];
  return (
    <main className="tm-page overflow-x-clip">
      <section className="mt-16 border-t border-line">
        <div className={`${container} border-x border-b border-line`}>
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="pp-hero-copy">
              <Crumbs
                items={[
                  { label: "Company", href: "/company" },
                  { label: "Team", href: "/company/team" },
                  { label: person.name },
                ]}
              />
              <span className="mt-8">
                <span className="tm-badge" data-director={person.director || undefined}>
                  <i aria-hidden="true" />
                  {person.role}
                </span>
              </span>
              <h1 className="pp-h1">{person.name}</h1>
              {person.summary && <p className="pp-lede">{person.summary}</p>}
              <div className="pp-actions">
                <a href="#partner" className="btn btn-primary btn-lg">
                  Bring {person.name.split(" ")[0]} to your campus
                  <HoverArrow />
                </a>
                <Link href="/company/team#trainers" className="btn btn-secondary btn-lg shadow-[var(--shadow-btn)]">
                  All trainers
                </Link>
              </div>
            </div>
            <div className="pp-hero__picture">
              <div className="pp-dots tm-profile__art">
                <Portrait
                  name={person.name}
                  initials={person.initials}
                  photo={person.photo}
                  backdrop={person.director ? (person.name === "Deepak Tripathi" ? "navy" : "honey") : "lavender"}
                  tag={person.track ? { label: person.track, tint: TRACK_TINT[person.track] } : undefined}
                  size="lg"
                />
              </div>
            </div>
          </div>
          <dl className="tm-facts">
            {facts.map((f) => (
              <div key={f.label} className="tm-facts__cell">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className={`${container} border-x border-b border-line`}>
          <div className="tm-about">
            <h2 className="pp-h2">{person.director ? "About" : "The role"}</h2>
            <div>
              {person.description.map((p) => (
                <p key={p} className="tm-about__p">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pp-tint">
        <div className={`${container} border-x border-b border-line`}>
          <SectionHead lead="More of the team." rest={`${figures.trainers} trainers teach inside our partner colleges.`}>
            <Link href="/company/team#trainers" className="btn btn-secondary btn-lg shrink-0 self-start shadow-[var(--shadow-btn)] sm:self-auto">
              All trainers
              <HoverArrow />
            </Link>
          </SectionHead>
          <ul className="tm-cards">
            {more.map((p, i) => (
              <li key={p.slug}>
                <TrainerCard person={p} index={i + 1} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div aria-hidden="true" className="relative -mt-px border-t border-line" />
    </main>
  );
}

/** The profile page's shell while the person streams in. */
export function ProfileSkeleton() {
  return (
    <main className="overflow-x-clip" aria-busy="true">
      <section className="mt-16 border-t border-line">
        <div className={`${container} min-h-[560px] border-x border-b border-line`} />
      </section>
    </main>
  );
}
