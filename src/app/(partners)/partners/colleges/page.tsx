import type { Metadata } from "next";
import { PartnerDirectory, type DirectoryEntry } from "@/components/partner-directory";
import { partnerStories } from "@/lib/partner-stories";
import { colleges, states } from "@/lib/partners";
import { figures } from "@/lib/site";

export const metadata: Metadata = {
  title: "College partners",
  description: `TechCity Skills works inside ${figures.colleges} colleges and universities across India, with their faculty, so every student leaves ready to join a team.`,
  alternates: { canonical: "/partners/colleges" },
};

/** Colleges with a partner story link to it. */
const storyFor = (name: string) => {
  const s = partnerStories.find((p) => p.name === name);
  return s ? `/company/testimonials/${s.slug}` : undefined;
};

const entries: DirectoryEntry[] = colleges.map((c) => ({
  name: c.name,
  logo: c.src,
  short: c.short,
  eyebrow: [c.city ?? "Campus to be confirmed", c.kind.label, c.founded && `Since ${c.founded}`].filter(Boolean).join(" · "),
  fact: c.fact,
  group: c.state ?? "other",
  href: storyFor(c.name),
}));

export default function Page() {
  return (
    <PartnerDirectory
      crumb="Colleges"
      lead={`${figures.colleges} colleges teach with us,`}
      rest="inside their own timetables."
      body={`Universities and institutes in ${states.length} states, from Punjab to Karnataka, with their own faculty in the room.`}
      actions={[
        { label: "Partner with us", href: "#partner" },
        { label: "Read their stories", href: "/company/testimonials#stories" },
      ]}
      section={{ lead: "Every partner college.", rest: "Filter by state; a college with a story links to it." }}
      entries={entries}
      filters={states.map((s) => ({ id: s, label: s }))}
    />
  );
}
