import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { tagLabel } from "@/lib/clubTags";
import Image from "next/image";
import Link from "next/link";
import type { Club } from "@/data/clubs";
import { getCategoryEn, categoryHrefEn } from "@/lib/categoriesEn";
import { getClubLogoUrl } from "@/lib/clubImage";
import { getScheduleEn } from "@/lib/scheduleEn";
import ClubLinkButtonEn from "./ClubLinkButtonEn";
import { getDistrictEn } from "@/lib/districtEn";


export default function ClubCardEn({ club }: { club: Club }) {
  const logoUrl = getClubLogoUrl(club);
  const clubHref = `/en/club/${club.id}`;
  const categoryEn = getCategoryEn(club.category);
  const scheduleEn = getScheduleEn(club.schedule);

  return (
    <div className="h-full">
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_1px_2px_rgba(19,23,32,0.04)] ring-1 ring-ink/5 transition-shadow hover:shadow-lg">
        <Link href={clubHref} className="block" tabIndex={-1}>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-accent-soft">
            <Image
              src={club.image_url}
              alt={`${club.name} - ${categoryEn.name} community in Budapest`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            {logoUrl && (
              <div className="absolute bottom-2 left-2 h-8 w-8 overflow-hidden rounded-full bg-white shadow-md ring-2 ring-white">
                <Image
                  src={logoUrl}
                  alt={`${club.name} logo`}
                  fill
                  sizes="32px"
                  className="object-contain p-0.5"
                />
              </div>
            )}
          </div>
        </Link>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <Link
            href={categoryHrefEn(club.category)}
            className="-my-2 inline-flex items-center gap-1.5 self-start py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-cta hover:text-cta-hover"
          >
            {categoryEn.name}
          </Link>
          <h3
            style={{ fontFamily: "var(--font-display)" }}
            className="text-xl leading-snug text-ink"
          >
            <Link href={clubHref} className="group-hover:text-pin-blue">
              {club.name}
            </Link>
            {club.verified && (
              <BadgeCheck size={18} className="ml-1 inline-block align-[-3px] text-pin-blue" aria-label="Verified" />
            )}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/70">
            {club.district && <span className="inline-flex items-center gap-1"><MapPin size={14} className="shrink-0" aria-hidden="true" />{getDistrictEn(club.district)}</span>}
            {scheduleEn && <span className="inline-flex items-center gap-1"><Clock size={14} className="shrink-0" aria-hidden="true" />{scheduleEn}</span>}
          </div>
          {club.tags && club.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {club.tags.map((t) => (
                <span key={t} className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-pin-blue">
                  {tagLabel(t, "en")}
                </span>
              ))}
            </div>
          )}
          <p className="line-clamp-2 flex-1 text-sm text-ink/70">{club.description_en}</p>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {club.instagram_url && (
              <ClubLinkButtonEn href={club.instagram_url} clubName={club.name} linkType="instagram" />
            )}
            {club.website_url && (
              <ClubLinkButtonEn href={club.website_url} clubName={club.name} linkType="website" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
