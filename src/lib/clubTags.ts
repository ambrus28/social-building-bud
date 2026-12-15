import type { ClubTag } from "@/data/clubs";

export const CLUB_TAGS: ClubTag[] = ["beginner", "english", "women"];

const LABELS: Record<ClubTag, { hu: string; en: string }> = {
  beginner: { hu: "Kezdőbarát", en: "Beginner-friendly" },
  english: { hu: "Angol nyelvű", en: "In English" },
  women: { hu: "Nőknek", en: "For women" },
};

export function tagLabel(tag: ClubTag, lang: "hu" | "en"): string {
  return LABELS[tag][lang];
}

const MONTHS_HU = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];

/** "2026-10-26" → "2026. október 26." / "26 October 2026" */
export function formatUpdated(date: string, lang: "hu" | "en"): string {
  const [y, m, d] = date.split("-").map(Number);
  if (lang === "hu") return `${y}. ${MONTHS_HU[m - 1]} ${d}.`;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
