import { NEWSLETTER_ISSUES } from "@/lib/newsletters";

type NewsletterProps = {
  onSelectIssue: (slug: string) => void;
};

export function Newsletter({ onSelectIssue }: NewsletterProps) {
  const issues = [...NEWSLETTER_ISSUES].sort((a, b) =>
    b.publishedDate.localeCompare(a.publishedDate),
  );

  if (issues.length === 0) return null;

  return (
    <section
      id="newsletter"
      className="bg-bg-alt px-[clamp(20px,5vw,56px)] py-[clamp(56px,8vw,100px)]"
    >
      <div className="mx-auto max-w-[820px]">
        <div className="mb-11 text-center">
          <span className="text-[13px] font-bold tracking-[0.08em] text-[var(--accent-green)] uppercase">
            Newsletter
          </span>
          <h2 className="mt-3 mb-3.5 font-display text-[clamp(28px,4vw,42px)] font-extrabold tracking-[-0.01em]">
            Updates from the founder.
          </h2>
          <p className="m-0 text-base leading-[1.65] text-muted">
            A quarterly letter on what we delivered, who we partnered
            with, and where we&apos;re headed next.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {issues.map((issue) => (
            <button
              key={issue.slug}
              type="button"
              onClick={() => onSelectIssue(issue.slug)}
              className="flex cursor-pointer flex-col gap-2 rounded-2xl border border-border bg-card p-7 text-left transition-transform hover:-translate-y-0.5 hover:shadow-[0_12px_28px_oklch(21%_0.03_155_/_0.1)]"
            >
              <span className="text-[13px] font-bold tracking-[0.04em] text-[var(--accent-green)] uppercase">
                {issue.period}
              </span>
              <h3 className="m-0 font-display text-xl font-bold">
                {issue.title}
              </h3>
              <p className="m-0 text-[14.5px] leading-[1.6] text-muted">
                {issue.teaser}
              </p>
              <span className="mt-1 text-sm font-bold text-ink">
                Read the full issue →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
