import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type JobCardProps = {
  title: string;
  href: string;
};

export function JobCard({ title, href }: JobCardProps) {
  return (
    <article className="rounded-[4px] border border-[rgba(200,169,110,0.35)] bg-[var(--color-bg-secondary)] p-6">
      <h3 className="mb-4 text-xl font-semibold text-[var(--color-accent)]">{title}</h3>
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text-primary)]"
      >
        Voir l&apos;offre <ArrowUpRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
