import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { tagLabel } from "@/lib/clubTags";
import Image from "next/image";
import Link from "next/link";
import type { Club } from "@/data/clubs";
import { getCategoryDotClass } from "@/lib/categoryColors";
import { getClubLogoUrl } from "@/lib/clubImage";
import { categoryHref } from "@/lib/slug";
import ClubLinkButton from "./ClubLinkButton";


export default function ClubCard({ club }: { club: Club }) {
  const logoUrl = getClubLogoUrl(club);
  const clubHref = `/klub/${club.id}`;

  return (
    <div
      className="pinned relative"
    >
      <span className="pin-dot" aria-hidden="true" />
      <div className="group flex overflow-hidden rounded-2xl bg-paper shadow-sm hover:shadow-lg">
        <Link href={clubHref} className="block w-28 shrink-0 sm:w-32" tabIndex={-1}>
          <div className="tape-corner relative h-full w-full overflow-hidden bg-accent-soft">
            <Image
              src={club.image_url}
              alt={`${club.name} - ${club.category} közösség Budapesten`}
              fill
              sizes="120px"
              className="object-cover"
            />
            {logoUrl && (
              <div className="absolute bottom-1 left-1 h-6 w-6 overflow-hidden rounded-full bg-white shadow-md ring-2 ring-white">
                <Image
                  src={logoUrl}
                  alt={`${club.name} logója`}
                  fill
                  sizes="24px"
                  className="object-contain p-0.5"
                />
              </div>
            )}
          </div>
        </Link>
        <div className="flex flex-1 flex-col gap-1.5 p-3">
          <h3
            style={{ fontFamily: "var(--font-display)" }}
            className="text-lg leading-tight tracking-tight text-ink"
          >
            <Link href={clubHref} className="group-hover:text-pin-blue">
              {club.name}
            </Link>
            {club.verified && (
              <BadgeCheck size={18} className="ml-1 inline-block align-[-3px] text-pin-blue" aria-label="Ellenőrzött" />
            )}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/70">
            <Link
              href={categoryHref(club.category)}
              className="-my-3 inline-flex items-center gap-1 py-3 hover:text-pin-blue"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${getCategoryDotClass()}`} aria-hidden="true" />
              {club.category}
            </Link>
            {club.district && <span className="inline-flex items-center gap-1"><MapPin size={14} className="shrink-0" aria-hidden="true" />{club.district}</span>}
            {club.schedule && <span className="inline-flex items-center gap-1"><Clock size={14} className="shrink-0" aria-hidden="true" />{club.schedule}</span>}
          </div>
          {club.tags && club.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {club.tags.map((t) => (
                <span key={t} className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-pin-blue">
                  {tagLabel(t, "hu")}
                </span>
              ))}
            </div>
          )}
          <p className="line-clamp-2 flex-1 text-sm text-ink/70">{club.description}</p>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {club.instagram_url && (
              <ClubLinkButton href={club.instagram_url} clubName={club.name} linkType="instagram" />
            )}
            {club.website_url && (
              <ClubLinkButton href={club.website_url} clubName={club.name} linkType="website" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
