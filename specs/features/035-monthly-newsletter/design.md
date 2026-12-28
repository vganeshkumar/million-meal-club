# Feature: Newsletter Section — Design

## Data model
- New `frontend/lib/newsletters.ts`, static module (no backend, no
  `ContentResponse` field — same category as `Faq.tsx`'s `FAQS` and
  `HowItWorks`'s copy, which the home view already renders unconditionally
  rather than gating on `GET /api/content`).
- Unlike `FAQS` (a flat array of `{q, a}`), an issue is long and
  structurally varied (founder's letter, stats, photo recaps, charities,
  a forward-looking close), and future quarterly issues won't all have
  the same shape. So the body is a small block model rather than one
  rigid per-issue type:

  ```ts
  type StatTile = { value: string; label: string };
  type PhotoItem = { photo: string; alt: string; caption: string; sub?: string };

  type NewsletterBlock =
    | { kind: "heroStat"; value: string; label: string; note?: string }
    | { kind: "statGrid"; tiles: StatTile[] }
    | { kind: "photoFeature"; date: string; title: string; body: string; photo: string; alt: string }
    | { kind: "photoMosaic"; date: string; heading: string; body: string; items: PhotoItem[] }
    | { kind: "photoGrid"; heading: string; body: string; items: PhotoItem[] }
    | { kind: "cardGrid"; cards: { title: string; meta: string; body: string }[] }
    | { kind: "note"; text: string };

  type NewsletterSection = {
    id: string;
    eyebrow: string;
    heading?: string;
    intro?: string;
    altBackground?: boolean;
    blocks: NewsletterBlock[];
  };

  type NewsletterLetter = {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    signoff: string;
    transition?: string;
  };

  type NewsletterIssue = {
    slug: string;
    title: string;
    period: string;        // e.g. "Year-End 2026" — list/detail eyebrow
    publishedDate: string; // ISO yyyy-mm-dd, drives sort order
    teaser: string;        // homepage card summary
    opening: NewsletterLetter;   // rendered as a dark "panel" hero
    sections: NewsletterSection[];
    closing: NewsletterLetter & { bigStat?: string; bigStatLabel?: string };
  };

  export const NEWSLETTER_ISSUES: NewsletterIssue[] = [ /* 2026 year-end */ ];
  ```
- `opening`/`closing` are named fields (not generic blocks) because every
  issue is expected to open with a founder's letter and close with a
  goal/sign-off — that structure came directly from the user's request,
  not a speculative guess. `sections` stays block-based because the
  middle content (how many stats, how many photo recaps) will genuinely
  vary issue to issue, and a quarterly issue won't need anywhere near 25
  events' worth of photos.
- Photos reference the same root-relative `/photos/approved/...` paths
  the rest of the app already uses for `coverPhotoUrl` (see
  `DonorDetail.tsx`) — same-origin in production via CloudFront, so no
  new image hosting. `NewsletterDetail`'s image renders fall back to a
  placeholder (matching `DonorDetail`'s `placeholder-photo` convention)
  on load error, since local dev has no real approved photos at those
  paths.

## Components
- `frontend/components/Newsletter.tsx` — homepage list section,
  `id="newsletter"`, styled like `CharityPartnersSection`/`Faq`: eyebrow +
  heading + intro, then `NEWSLETTER_ISSUES` **sorted by `publishedDate`
  descending** (sorted in the component, not relied on from authoring
  order) rendered as cards (period badge, title, teaser, "Read the full
  issue" button). Always renders (no `content &&` gate).
- `frontend/components/NewsletterDetail.tsx` — full-page detail view,
  mirroring `DonorDetail`'s container (`mx-auto max-w-[900px] px-[clamp(...)]`)
  and its loading/not-found branch. Renders `opening`/`closing` as
  `bg-ink text-ink-fg` panels (the same tokens `Progress`/`Footer` already
  use for the site's dark register) and `sections` in the default page
  background, alternating `bg-bg-alt` per `altBackground`. Each block
  `kind` maps to a small renderer reusing existing visual patterns:
  `heroStat`/`statGrid` mirror `DonorDetail`'s big-number stat styling;
  `photoFeature`/`photoMosaic`/`photoGrid` mirror its photo-card grid
  (`rounded-[20px] border border-border bg-card`, `aspect-[4/3]` or
  `aspect-square` image, `object-cover`); `cardGrid` mirrors
  `CharityPartnersSection`'s card shell but non-interactive (plain text,
  not a button — these are static blurbs, not live charity records, so
  they don't link into `#charities`).

## Routing (`app/page.tsx`)
Follows the exact existing hash-routing recipe (see the `donorMatch`/
`charityMatch` precedent):
- `const newsletterMatch = /^#newsletter-(.+)$/.exec(hash);`
- `const newsletterSlug = newsletterMatch ? newsletterMatch[1] : null;`
- Add `"newsletter"` to the `view` union; `newsletterSlug ? "newsletter" : donorId ? "donor" : ...`.
- `function openNewsletter(slug: string) { window.location.hash = \`newsletter-${slug}\`; window.scrollTo(0, 0); }`, passed to `<Newsletter onSelectIssue={openNewsletter} />`.
- Render `<Newsletter onSelectIssue={openNewsletter} />` right after the
  existing `{content && (<>...<CharityPartnersSection/></>)}` block and
  before `<Faq />` — outside the `content &&` gate, since it has no
  backend dependency, but positioned where it visually belongs in the
  page flow.
- New branch: `view === "newsletter" && <NewsletterDetail issue={NEWSLETTER_ISSUES.find(i => i.slug === newsletterSlug) ?? null} />` — `NewsletterDetail` renders a "Newsletter not found" message when `issue` is `null`, same shape as `DonorDetail`'s loading/not-found branch (no async fetch needed here since the data is already in memory, so there's no loading state, only found/not-found).

## Content: first issue
`2026-year-end` issue ports the already-drafted year-in-review copy
(founder's letter, 2026 stats, 25 donation events — 6 individually
highlighted + the Nov 9 six-city mosaic + the remaining 13 as a dense
"weekly rhythm" photo grid, 3 partner charities, 2027 goal close), with
one correction from the original draft: the founder watches the news
**first thing every morning**, not after dinner.

## Tests
No existing frontend unit/component test suite covers other static
sections (`Faq`/`HowItWorks` have none either) — consistent with that,
this feature adds no new test file. Verified manually: the homepage list
renders the 2026 issue, "Read the full issue" navigates to
`#newsletter-2026-year-end` and renders the full detail view, the browser
back button returns to the homepage scroll position, and a nonexistent
slug (`#newsletter-nope`) shows the not-found state — checked in both
light and dark.
