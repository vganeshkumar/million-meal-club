# Feature: Make Donation Event Start/End Time Optional — Design

## Backend
- `CreateDonationEventRequest` / `UpdateDonationEventRequest`
  (`domain.py`): `start_time`/`end_time` change from required `str` to
  `str | None = None`. `DonationEvent` (the response model) is already
  `str | None` — unchanged.
- `donation_events.py`'s `_validate_time_range(start_time, end_time)`
  takes `str | None` for both and now covers three cases: both
  present → unchanged `end > start` check; both absent → no-op (valid);
  exactly one present → reject with the same 400 status, under a new
  `PARTIAL_TIME_RANGE_DETAIL` message ("Start and end time must be
  provided together, or both left blank."), since a half-set range isn't
  meaningful to store or display. Call sites in `create_donation_event`
  and `update_donation_event` are unchanged — they already pass
  `body.start_time`/`body.end_time` through as-is.
- `Store` protocol / `LocalStore` / `DynamoStore`: `create_donation_event`
  and `update_donation_event` signatures change `start_time: str,
  end_time: str` → `start_time: str | None, end_time: str | None`.
  - `LocalStore`: no further change needed — it already writes whatever
    value it's given straight into the in-memory row dict, and
    `_donation_event_from_row` already reads both back via `.get(...)`.
  - `DynamoStore.create_donation_event`: `start_time`/`end_time` move out
    of the always-written base `item` dict and into the same
    "only write if not None" pattern already used for `kind`/`quantity`/
    etc. (`if start_time is not None: item["start_time"] = start_time`,
    same for `end_time`) — DynamoDB items for timeless events simply omit
    the attributes, matching how every other optional field is handled.
  - `DynamoStore.update_donation_event`: `start_time`/`end_time` move out
    of the unconditionally-set `set_names`/`set_values`/`set_parts` and
    into the existing `optional_fields` dict (alongside `kind`,
    `quantity`, `delivery_role`, `partner_charity`, `notes`, `latitude`,
    `longitude`), so editing a time range down to blank issues a `REMOVE`
    for those attributes — consistent with the method's existing
    documented "full replace, omitted optional fields are cleared"
    semantics.
- No change to `_format_time_range` (already null-safe), the share page,
  or the shareable-image generator — both already fall back to date/
  address-only when either time is missing.

## Frontend
- `lib/api.ts`: `createDonationEvent`/`updateDonationEvent` payload types
  change `start_time: string; end_time: string;` → `start_time?: string;
  end_time?: string;`.
- `DonorDashboard.tsx` (create form) and `EditDonationEventModal.tsx`
  (edit form): drop `required` from both the Start Time and End Time
  `<input type="time">` elements. In each form's submit handler, send
  `start_time`/`end_time` as `undefined` (omitted from the JSON body)
  rather than `""` when the input is left blank — mirrors how `kind`/
  `notes`/etc. are already handled in the same handlers, and avoids
  sending an empty string that Pydantic would otherwise accept as a
  non-null (but blank) value.
- Both handlers previously hardcoded "End time must be after start
  time." for any 400 response — now there are two distinct 400 reasons
  (invalid range vs. partial range), so `lib/api.ts` gains a small
  `errorDetail(err: ApiError, fallback: string)` helper that JSON-parses
  `err.message` (the raw response body `request()` already stashes
  there) and returns its `detail` field, falling back to the given
  string if parsing fails. Both handlers call
  `errorDetail(err, "End time must be after start time.")` instead of
  hardcoding the message, so whichever of the two backend messages comes
  back is shown verbatim.
- No change to `lib/types.ts` (`DonationEvent.startTime`/`endTime` are
  already optional) or any display component (`Events.tsx`,
  `staticMap.ts`'s `formatTimeRange`, `shareCard.ts`) — all already
  degrade gracefully when either time is absent.

## Tests
- **Backend** (`backend/tests/test_event_location_time_and_sharing.py`):
  - New test: creating an event with neither `start_time` nor `end_time`
    in the request body succeeds, and the response has `startTime`/
    `endTime` both `None`.
  - New test: creating an event with only `start_time` set (no
    `end_time`) is rejected with 400 and the partial-range message; same
    for only `end_time` set.
  - New test: editing an existing timed event to omit both times
    succeeds and clears them (covers the Dynamo `REMOVE` path via the
    local store's equivalent behavior — local/dynamo parity is covered
    elsewhere by the existing store-agnostic test design).
  - Existing tests that already assert the `end > start` rejection and
    the happy-path `startTime`/`endTime` round-trip are unchanged.
- **Frontend**: no new automated test — the existing e2e specs that fill
  in Start Time/End Time while scheduling continue to pass unchanged
  (filling an optional field is still valid); manual verification only
  for "leave both blank and submit succeeds."
