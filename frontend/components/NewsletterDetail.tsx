import type {
  NewsletterBlock,
  NewsletterIssue,
  NewsletterLetter,
  PhotoItem,
} from "@/lib/newsletters";

type NewsletterDetailProps = {
  issue: NewsletterIssue | null;
};

function Photo({ item, square }: { item: PhotoItem; square?: boolean }) {
  return (
    <figure className="m-0">
      <div
        className={`flex items-center justify-center overflow-hidden rounded-[14px] border border-border ${
          square ? "aspect-square" : "aspect-[4/3]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.photo}
          alt={item.alt}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextElementSibling?.classList.remove("hidden");
          }}
        />
        <span className="placeholder-photo hidden h-full w-full items-center justify-center font-mono text-xs text-muted-3">
          delivery photo
        </span>
      </div>
      <figcaption className="mt-2">
        <span className="block text-[13px] font-bold text-ink">
          {item.caption}
        </span>
        {item.sub && (
          <span className="block text-xs text-muted-2">{item.sub}</span>
        )}
      </figcaption>
    </figure>
  );
}

function Block({ block }: { block: NewsletterBlock }) {
  switch (block.kind) {
    case "heroStat":
      return (
        <div className="mb-10">
          <div className="flex flex-wrap items-baseline gap-4">
            <span
              style={{ color: "var(--accent-green)" }}
              className="font-display text-[clamp(44px,8vw,72px)] leading-none font-extrabold"
            >
              {block.value}
            </span>
            <span className="max-w-[32ch] text-lg font-bold text-ink">
              {block.label}
            </span>
          </div>
          {block.note && (
            <p className="m-0 mt-3 max-w-[58ch] text-sm text-muted-2">
              {block.note}
            </p>
          )}
        </div>
      );
    case "statGrid":
      return (
        <div className="mb-10 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-px overflow-hidden rounded-[14px] border border-border bg-border">
          {block.tiles.map((t) => (
            <div key={t.label} className="flex flex-col gap-1.5 bg-card p-5">
              <span className="font-display text-[26px] font-bold text-ink">
                {t.value}
              </span>
              <span className="text-[13px] text-muted-2">{t.label}</span>
            </div>
          ))}
        </div>
      );
    case "photoFeature":
      return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] items-center gap-7 border-b border-border py-7 last:border-b-0">
          <Photo item={{ photo: block.photo, alt: block.alt, caption: block.date }} />
          <div>
            <p className="m-0 mb-2 text-[13px] font-bold tracking-[0.04em] text-[var(--accent-amber)] uppercase">
              {block.date}
            </p>
            <h3 className="m-0 mb-2.5 font-display text-xl font-bold">
              {block.title}
            </h3>
            <p className="m-0 text-[15px] leading-[1.6] text-muted">
              {block.body}
            </p>
          </div>
        </div>
      );
    case "photoMosaic":
      return (
        <div className="border-b border-border py-7">
          <p className="m-0 mb-2 text-[13px] font-bold tracking-[0.04em] text-[var(--accent-amber)] uppercase">
            {block.date}
          </p>
          <h3 className="m-0 mb-2.5 font-display text-xl font-bold">
            {block.heading}
          </h3>
          <p className="m-0 mb-5 max-w-[62ch] text-[15px] leading-[1.6] text-muted">
            {block.body}
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-3">
            {block.items.map((item) => (
              <Photo key={item.caption} item={item} square />
            ))}
          </div>
        </div>
      );
    case "photoGrid":
      return (
        <div className="pt-7">
          <h3 className="m-0 mb-2.5 font-display text-xl font-bold">
            {block.heading}
          </h3>
          <p className="m-0 mb-5 max-w-[62ch] text-[15px] leading-[1.6] text-muted">
            {block.body}
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-2.5">
            {block.items.map((item) => (
              <Photo key={item.caption} item={item} square />
            ))}
          </div>
        </div>
      );
    case "cardGrid":
      return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
          {block.cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="m-0 mb-1.5 font-display text-[17px] font-bold">
                {c.title}
              </h3>
              <p className="m-0 mb-3 text-[12.5px] font-bold tracking-[0.03em] text-[var(--accent-green)] uppercase">
                {c.meta}
              </p>
              <p className="m-0 text-[14.5px] leading-[1.6] text-muted">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      );
    case "note":
      return (
        <p className="mt-8 text-[14.5px] text-muted-2 italic">{block.text}</p>
      );
  }
}

function Letter({
  letter,
  tone,
}: {
  letter: NewsletterLetter & { bigStat?: string; bigStatLabel?: string };
  tone: "open" | "close";
}) {
  return (
    <div
      className={`bg-ink px-[clamp(20px,5vw,56px)] text-ink-fg ${
        tone === "open"
          ? "pt-[clamp(48px,7vw,80px)] pb-[clamp(56px,8vw,88px)]"
          : "pt-[clamp(56px,8vw,88px)] pb-[clamp(48px,7vw,80px)]"
      }`}
    >
      <div className="mx-auto max-w-[680px]">
        <span className="text-[13px] font-bold tracking-[0.1em] text-[var(--accent-amber)] uppercase">
          {letter.eyebrow}
        </span>
        {letter.headline && (
          <h1 className="mt-4.5 mb-7 max-w-[16ch] font-display text-[clamp(26px,4vw,38px)] leading-[1.2] font-extrabold">
            {letter.headline}
          </h1>
        )}
        {letter.bigStat && (
          <div className="mt-5 mb-1.5">
            <div className="font-display text-[clamp(48px,8vw,80px)] leading-none font-extrabold text-ink-fg">
              {letter.bigStat}
            </div>
            {letter.bigStatLabel && (
              <p className="m-0 mt-2 text-[15px] font-bold text-[var(--accent-amber)]">
                {letter.bigStatLabel}
              </p>
            )}
          </div>
        )}
        <div className="mt-6 flex flex-col gap-4.5">
          {letter.paragraphs.map((p, i) => (
            <p key={i} className="m-0 max-w-[62ch] text-base leading-[1.7] text-ink-muted">
              {p}
            </p>
          ))}
        </div>
        <p className="m-0 mt-7 font-display font-bold text-ink-fg">
          {letter.signoff}
        </p>
        {letter.transition && (
          <p className="m-0 mt-9 border-t border-ink-border pt-6 text-[15px] text-ink-muted italic">
            {letter.transition}
          </p>
        )}
      </div>
    </div>
  );
}

export function NewsletterDetail({ issue }: NewsletterDetailProps) {
  if (!issue) {
    return (
      <div className="mx-auto max-w-[900px] px-[clamp(20px,5vw,56px)] pt-[clamp(40px,6vw,72px)] pb-[100px] text-center text-muted">
        Newsletter issue not found.
      </div>
    );
  }

  return (
    <div className="pb-[clamp(56px,8vw,100px)]">
      <Letter letter={issue.opening} tone="open" />

      {issue.sections.map((section) => (
        <section
          key={section.id}
          className={`px-[clamp(20px,5vw,56px)] py-[clamp(48px,7vw,80px)] ${
            section.altBackground ? "bg-bg-alt" : ""
          }`}
        >
          <div className="mx-auto max-w-[820px]">
            <span className="text-[13px] font-bold tracking-[0.08em] text-[var(--accent-green)] uppercase">
              {section.eyebrow}
            </span>
            {section.heading && (
              <h2 className="mt-3 mb-3.5 font-display text-[clamp(24px,3.4vw,34px)] font-extrabold tracking-[-0.01em]">
                {section.heading}
              </h2>
            )}
            {section.intro && (
              <p className="m-0 mb-9 max-w-[62ch] text-base leading-[1.65] text-muted">
                {section.intro}
              </p>
            )}
            <div className={section.intro ? "" : "mt-8"}>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <Letter letter={issue.closing} tone="close" />
    </div>
  );
}
