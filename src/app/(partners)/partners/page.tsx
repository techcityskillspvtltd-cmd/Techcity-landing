/* eslint-disable @next/next/no-img-element -- local, pre-trimmed logo files */
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HoverArrow } from "@/components/hover-arrow";
import { PageHero, SectionHead } from "@/components/page-blocks";
import { LogoField } from "@/components/partner-directory";
import { PartnersCloud } from "@/components/partners-cloud";
import { StoryTile } from "@/components/testimonials-page";
import { container } from "@/lib/layout";
import { partnerStories } from "@/lib/partner-stories";
import { colleges, industry, states } from "@/lib/partners";
import { figures } from "@/lib/site";
import "@/components/partner-directory.css";
import "@/components/partners-overview.css";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "The colleges that bring TechCity Skills into their timetables, and the companies that shape what we teach.",
  alternates: { canonical: "/partners" },
};

/*
 * Partners, the section's front door:
 *   hero      headline, the figures, and the moving board of partner logos
 *   doors     the two directories as large tiles, each with a row of logos
 *   states    where the partner colleges are, as a ruled list with bars
 *   stories   three partner stories
 *   wall      every partner's logo, colleges and companies behind tabs
 * Every number and name here comes from lib/partners and lib/site.
 */

const withLogo = <T extends { src?: string }>(list: T[]) => list.filter((p): p is T & { src: string } => !!p.src);

const doors = [
  {
    href: "/partners/colleges",
    value: figures.colleges,
    label: "Partner colleges",
    body: `Universities and institutes in ${states.length} states, from Punjab to Karnataka, teaching inside their own timetables.`,
    cta: "Browse the colleges",
    logos: withLogo(colleges).slice(0, 8),
  },
  {
    href: "/partners/industries",
    value: figures.industry,
    label: "Industry partners",
    body: "Technology and training companies that help shape what we teach and how students prepare for hiring.",
    cta: "Browse industry partners",
    logos: withLogo(industry).slice(0, 8),
  },
];

const byState = states.map((s) => ({
  state: s,
  list: colleges.filter((c) => c.state === s),
}));
const most = Math.max(...byState.map((s) => s.list.length));

export default function Page() {
  return (
    <main className="overflow-x-clip">
      <PageHero
        crumb={{ label: "Home", href: "/" }}
        eyebrow="Partners"
        lead="Colleges and companies, on one path."
        rest="From the first lecture to the first offer."
        stats={[
          { value: figures.colleges, label: "Partner colleges" },
          { value: figures.industry, label: "Industry partners" },
          { value: String(states.length), label: "States" },
          { value: String(partnerStories.length), label: "Partner stories" },
        ]}
        picture={
          <div className="pd-hero__picture h-full">
            <LogoField logos={[...withLogo(colleges), ...withLogo(industry)].map((p) => ({ src: p.src, name: p.name }))} />
          </div>
        }
        actions={
          <>
            <a href="#partner" className="btn btn-primary btn-lg">
              Partner with us
              <HoverArrow />
            </a>
            <Link href="/company/testimonials#stories" className="btn btn-secondary btn-lg shadow-[var(--shadow-btn)]">
              Read their stories
            </Link>
          </>
        }
      />

      <section>
        <div className={`${container} border-x border-b border-line`}>
          <SectionHead lead="Two sides of one program." rest="The colleges where we teach, and the companies that shape it." />
          <div className="pt-doors">
            {doors.map((d) => (
              <Link key={d.href} href={d.href} className="pt-door group">
                <span className="pt-door__head">
                  <span className="pt-door__num">{d.value}</span>
                  <span className="pt-door__label">{d.label}</span>
                </span>
                <span className="pt-door__body">{d.body}</span>
                <span className="pt-door__logos" aria-hidden="true">
                  {d.logos.map((l, i) => (
                    <span key={l.name} className="pt-door__logo" style={{ "--i": i } as CSSProperties}>
                      <img src={l.src} alt="" loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="pt-door__cta">
                  {d.cta}
                  <HoverArrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pp-tint">
        <div className={`${container} border-x border-b border-line`}>
          <SectionHead
            lead={`${states.length} states, one standard.`}
            rest="Where our partner colleges are, from the largest group of campuses down."
          >
            <Link href="/partners/colleges" className="btn btn-secondary btn-lg shrink-0 self-start shadow-[var(--shadow-btn)] sm:self-auto">
              All colleges
              <HoverArrow />
            </Link>
          </SectionHead>
          <ul className="pt-states">
            {byState.map(({ state, list }) => (
              <li key={state} className="pt-state">
                <span className="pt-state__name">{state}</span>
                <span className="pt-state__bar" aria-hidden="true">
                  <i style={{ width: `${(list.length / most) * 100}%` }} />
                </span>
                <span className="pt-state__count">
                  {list.length} {list.length === 1 ? "college" : "colleges"}
                </span>
                <span className="pt-state__list">{list.map((c) => c.short ?? c.name).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className={`${container} border-x border-b border-line`}>
          <SectionHead lead="Partner stories." rest="What we ran on each campus, and the companies beside us.">
            <Link href="/company/testimonials#stories" className="btn btn-secondary btn-lg shrink-0 self-start shadow-[var(--shadow-btn)] sm:self-auto">
              All stories
              <HoverArrow />
            </Link>
          </SectionHead>
          <div className="pt-stories">
            {partnerStories.slice(0, 3).map((s) => (
              <StoryTile key={s.slug} story={s} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className={`${container} border-x border-line`}>
          <SectionHead lead="Every partner." rest="Colleges and companies, by logo. The directories have the details." />
          <PartnersCloud />
        </div>
      </section>
      <div aria-hidden="true" className="relative -mt-px border-t border-line" />
    </main>
  );
}
