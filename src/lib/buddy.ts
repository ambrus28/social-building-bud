import { getHuBlogSlug } from "@/lib/blogSlugMap";

/** Blogposztok, amelyek alján megjelenik a "Társat keresek" ajánló. */
const BUDDY_POSTS = new Set([
  "hobbi-otletek-felnotteknek-kozosseggel-budapesten",
  "turatars-kereses-budapesten",
  "egyedul-elsz-budapesten-tarsasag-minden-heten",
  "kozossegek-50-felett-es-nyugdijasoknak-budapesten",
  "nincs-kivel-elmenni-koncertre-szinhazba-budapesten",
  "uj-ev-uj-kozosseg-budapesten",
  "sporttars-futotars-kereses-budapesten",
  "legjobb-futoklubok-budapesten",
  "szeretsz-sportolni-de-nincs-kivel",
  "hogyan-csatlakozz-ha-felsz-egyedul-elmenni",
  "8-kozosseg-ahova-egyedul-is-mehetsz",
  "szeretnek-ismerkedni-budapesten-melyik-forma-illik-hozzad",
  "30-utan-nehez-barator-talalni-budapesten",
  "hogyan-lesz-az-ismerosbol-barat",
  "baratkozos-appok-es-vacsorak-idegenekkel-budapesten",
  "egyedul-is-latogathato-sportok-budapesten",
  "hogyan-talalj-hobbi-sportcsapatot-budapesten",
  "hogyan-segitenek-sportkozossegek-ha-egyedul-kezdesz",
  "angol-nyelvu-kozossegek-budapesten",
  "egyedul-az-unnepekre-budapesten",
  "turaklubok-budapesten-kezdoknek",
  "tarsasjatek-kozossegek-budapesten",
  "hogyan-mukodik-a-nyelvcsere-budapesten",
  "csendes-kozossegek-introvertaltaknak-budapesten",
]);

/** Kategóriák, amelyek oldalán megjelenik az ajánló. */
export const BUDDY_CATEGORIES = new Set(["Sport", "Túra / Természetjárás", "Társasjáték", "Nyelvcsere / Networking", "Tánc"]);

export function showBuddyOnPost(slug: string, locale: "hu" | "en"): boolean {
  const huSlug = locale === "en" ? getHuBlogSlug(slug) : slug;
  return huSlug ? BUDDY_POSTS.has(huSlug) : false;
}
