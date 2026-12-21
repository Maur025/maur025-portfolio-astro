import { getCollection, type CollectionEntry } from "astro:content";

export type Experience = CollectionEntry<"experience">;
export type Certification = CollectionEntry<"certifications">;

/**
 * Experience in the order of `experience.json` (most recent first).
 * The `file()` loader keeps that order, so it is not sorted here.
 */
export async function getExperience(limit?: number): Promise<Experience[]> {
  const experience = await getCollection("experience");
  return experience.slice(0, limit);
}

/**
 * Certificates and awards by `year` descending; the same year keeps the order
 * of `certifications.json`.
 */
export async function getCertifications(
  limit?: number,
): Promise<Certification[]> {
  const certifications = await getCollection("certifications");
  return certifications
    .toSorted((a, b) => b.data.year - a.data.year)
    .slice(0, limit);
}
