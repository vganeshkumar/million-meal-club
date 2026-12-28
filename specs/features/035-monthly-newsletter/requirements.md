# Feature: Newsletter Section

## Why
Requested by the user (2026-12-27): after putting together a 2026 year-end
recap (founder's letter, year's stats, event photos, new partner
charities, 2027 goal), the founder wants a permanent home for it on the
site itself, not just a one-off shareable document — and plans to publish
a new issue every quarter starting 2027.

## Requirements
- A new "Newsletter" section on the homepage lists every published issue,
  **most recent first**. Each entry in the list shows at minimum a title,
  the issue's date/period (e.g. "2026 Year in Review"), and a short
  teaser, with a way to open the full issue.
- A full issue is a long-form piece: founder's letter, stats, a photo
  recap of donation events from that period, partner charities, and a
  forward-looking goal — structurally similar to the 2026 year-end issue,
  though exact sections may vary issue to issue since this is
  founder-authored prose, not a generated report.
- Issues are **static, founder-authored content** checked into the
  frontend codebase — the same precedent already used for FAQ copy (see
  `README.md`: "FAQ copy is static frontend content, not backend-seeded").
  No backend storage, no admin UI, no new API endpoint: publishing a new
  issue is a code change (add an entry, deploy), consistent with
  `specs/00-constitution.md`'s no-console-click-ops guardrail and this
  being a quarterly, founder-driven action rather than a high-frequency
  user-generated one.
- The 2026 year-end issue (content already drafted) is the first
  published entry.
- Issue photos reuse the site's existing approved donation-event photos
  (served from `/photos/approved/...`, same as everywhere else photos
  appear) rather than duplicating image data into the frontend bundle.

## Out of scope
- An admin UI or backend model for authoring/scheduling issues — revisit
  only if publishing frequency increases enough that editing code becomes
  the bottleneck.
- Email delivery ("newsletter" in the mailing-list sense) — this is a
  website section only.
- RSS/Atom feed generation.
- Editing or unpublishing an issue after the fact through anything other
  than a code change.
