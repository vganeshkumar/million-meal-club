# Feature: Make Donation Event Start/End Time Optional

## Why
Requested by the user (2026-12-27): the start/end time range added in
[[../023-event-location-time-and-sharing/requirements]] is required on
every donation event, but most donations don't have a meaningful delivery
window to report — the field is friction on the scheduling/edit form for
little payoff.

## Requirements
- Scheduling a donation event (create, and edit while still `scheduled`)
  no longer requires a time range — the exact address and date are still
  required, but start/end time may both be left blank.
- If a donor does provide a time range, the existing validation still
  applies: both start and end must be given together (providing only one
  is rejected the same way as an invalid range), and end must be after
  start.
- Everywhere a time range is already displayed (homepage scheduled-event
  card, the share page, the shareable image) continues to degrade to
  showing just the date/address when no time is set — this display-side
  fallback already exists and is unchanged by this feature.
- The scheduling form and edit modal's Start Time / End Time inputs are
  no longer marked required.

## Out of scope
- Changing the display format of an existing time range.
- Any change to the `date` field, which remains required.
- Backfilling or clearing time on existing events — events that already
  have a time range keep it until a donor/volunteer edits them.
