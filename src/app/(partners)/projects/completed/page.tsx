import type { Metadata } from "next";
import { GlobeSection, ProjectList, ProjectsHero, StatusTiles, byStatus, cityCount } from "@/components/projects-page";
import { figures } from "@/lib/site";

export const metadata: Metadata = {
  title: "Completed projects",
  description: "TechCity programs delivered on campus.",
};

const list = byStatus("completed");

export default function Page() {
  return (
    <main>
      <ProjectsHero
        status="completed"
        lead="Programs we have delivered."
        rest="Every batch finished with work they built and skills to show for it."
        stats={[
          { value: String(list.length), label: "Programs delivered" },
          { value: String(cityCount(list)), label: list.length === 1 ? "City" : "Cities" },
          { value: figures.subjects, label: "Subjects taught" },
        ]}
      />
      <GlobeSection statuses={["completed"]} lead="Where we have delivered." rest="Hover a project to find its campus." />
      <ProjectList list={list} lead="Every completed project." rest="Its college, campus, length and every course it covered." />
      <StatusTiles except="completed" lead="More projects." rest="What runs now, and what starts next." />
      {/* Lines end here: a full-width rule over the last section's bottom line. */}
      <div aria-hidden="true" className="relative -mt-px border-t border-line" />
    </main>
  );
}
