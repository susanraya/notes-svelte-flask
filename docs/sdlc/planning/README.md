# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### PLAN-EPIC-001 · approved · source: planning:EPIC-001

Lets the single user capture new plain-text notes and edit existing ones, with an optional title falling back to the note's first line.

Notes are plain text only — no rich text, formatting, attachments, or images (explicitly out of scope). Assumption: notes are plain text only and stored per-note with their own body text.

**Related:** US-001, US-002, US-003, REQ-FEAT-001

### PLAN-EPIC-002 · approved · source: planning:EPIC-002

Shows all saved notes in one list, ordered with the most-recently-edited note first, and lets the user open any note to read it in full.

Assumption: list ordering is by most-recently-edited; personal-scale volume (hundreds to low thousands of notes) is expected.

**Related:** US-004, US-005, REQ-FEAT-002

### PLAN-EPIC-003 · approved · source: planning:EPIC-003

Lets the user remove a note they no longer want from this device.

Deletion affects only local storage on this device; there is no backup or sync to recover from elsewhere.

**Related:** US-006, REQ-FEAT-004

### PLAN-EPIC-004 · approved · source: planning:EPIC-004

Lets the user find notes by typing text matched as a free-text search over note content, with results shown as a filtered list.

Assumption: search is a free-text match over note content (title/first line included as part of content).

**Related:** US-007, REQ-FEAT-003

### PLAN-EPIC-005 · approved · source: planning:EPIC-005

Covers how and where notes are kept and who can use the app: local-only storage, free to use, no accounts.

All data is stored locally in the browser on the user's device (e.g. IndexedDB/localStorage); there is no server-side storage, no accounts/login, no cross-device sync and no backup. The app is free to use. Assumptions: single user per device; no backup or sync (explicitly out of scope); no payments/billing — the tool is free.

**Related:** US-008, US-009, REQ-FEAT-005

### PLAN-EPIC-006 · approved · source: planning:EPIC-006

The app presents a responsive layout usable on both mobile and desktop browsers for the single user.

Assumption: responsive web layout for personal-scale use on mobile and desktop browsers.

**Related:** US-010, REQ-NFR-004, REQ-NFR-005
<!-- sdlc:auto:end narrative -->
