import Image from "next/image";
import Link from "next/link";
import { CardLink } from "@/components/site/ui";
import type { CaseStudy } from "@/lib/case-studies";

export default function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <Link
      href={`/studi-kasus/${cs.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl"
    >
      <div className="bg-soft-background flex items-center justify-between border-b border-border px-6 py-4">
        <span className="flex items-center gap-2.5">
          {cs.logo ? (
            <Image
              src={cs.logo}
              alt={cs.client}
              width={28}
              height={28}
              className="h-7 w-7 rounded-md object-contain"
            />
          ) : null}
          <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">{cs.client}</span>
        </span>
        <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          {cs.sector}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-lg font-semibold leading-snug text-foreground">{cs.title}</h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{cs.summary}</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {cs.results.slice(0, 2).map((r) => (
            <div key={r.label}>
              <p className="text-lg font-bold text-primary-700 dark:text-primary-300">{r.value}</p>
              <p className="text-[11px] text-muted-foreground">{r.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <CardLink>Baca studi kasus</CardLink>
        </div>
      </div>
    </Link>
  );
}
