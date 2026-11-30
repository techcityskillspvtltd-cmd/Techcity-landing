import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProfileSkeleton, ProfileView } from "@/components/team-page";
import { profileBySlug, profiles, trainerProfiles } from "@/lib/company";

/** Every director and trainer, prerendered; any other slug is a 404. */
export function generateStaticParams() {
  return profiles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const person = profileBySlug(slug);
  if (!person) return {};
  const subjects = person.subjects.length ? ` ${person.director ? "Focus" : "Teaches"}: ${person.subjects.join(", ")}.` : "";
  return {
    title: `${person.name}, ${person.role}`,
    description: `${person.name} is a ${person.role.toLowerCase()} at TechCity Skills.${subjects}`,
    alternates: { canonical: `/company/team/${person.slug}` },
  };
}

/**
 * The shell is shared by every profile, so navigation is instant; the person
 * reads the URL inside Suspense and streams in.
 */
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <Profile params={params} />
    </Suspense>
  );
}

async function Profile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = profileBySlug(slug);
  if (!person) notFound();
  // Four more trainers, starting after this one in the roster and wrapping round.
  const i = Math.max(0, trainerProfiles.findIndex((p) => p.slug === person.slug));
  const more = [1, 2, 3, 4].map((k) => trainerProfiles[(i + k) % trainerProfiles.length]).filter((p) => p.slug !== person.slug);
  return <ProfileView person={person} more={more} />;
}
