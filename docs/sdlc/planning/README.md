# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Lets the single user create new plain-text notes and edit existing ones. Notes are plain text only (no rich text, attachments, or images), with an optional title falling back to the note's first line.

Assumption stated: notes are plain text only and stored per-note with their own body text.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Shows all saved notes in a single list ordered with the most-recently-edited note first, and lets the user open any note to read it in full.

Assumption stated: list ordering is by most-recently-edited; personal-scale volume (hundreds to low thousands of notes) is expected.

**Related:** US-004, US-005

### EPIC-003 · approved · source: planning:EPIC-003

Lets the user remove a note they no longer want from this device.

Deletion affects only local storage on this device; there is no backup or sync to recover a deleted note from elsewhere.

**Related:** US-006

### EPIC-004 · approved · source: planning:EPIC-004

Lets the user find notes by typing text matched as a free-text search over note content, with results shown as a filtered list.

Assumption stated: search is a free-text match over note content, with title/first line included as part of the searched content.

**Related:** US-007

### EPIC-005 · approved · source: planning:EPIC-005

Covers how and where notes are kept and who can use the app: all data stored locally in the browser (e.g. IndexedDB/localStorage), no server-side storage, no accounts/login, no cross-device sync, no backup, and free to use.

Assumptions stated: single user per device; no backup or sync (explicitly out of scope); no payments/billing — the tool is free.

**Related:** US-008, US-009

### EPIC-006 · approved · source: planning:EPIC-006

The app presents a responsive layout usable on both mobile and desktop browsers for the single user.

Assumption stated: responsive web layout for personal-scale use on mobile and desktop browsers.

**Related:** US-010

### PLAN-SPRINT-1 · approved · source: plan:Sprint 1

Sprint 1 (capacity 20) stands up local storage (IndexedDB/Dexie) and static app serving, then delivers note creation and the ordered, readable notes list.

Goal as given: 'Stand up local storage (IndexedDB/Dexie) and static app serving, then deliver note creation and the ordered, readable notes list.' The plan's flat item list (version 1, approved) does not explicitly state which individual stories/epics are assigned to this sprint versus Sprint 2; the goal text suggests overlap with EPIC-001 (note creation), EPIC-002 (ordered list), and the local-storage groundwork under EPIC-005, but this mapping is inferred from the goal wording, not an explicit per-item sprint field in the input.

**Related:** EPIC-001, EPIC-002, EPIC-005

### PLAN-SPRINT-2 · approved · source: plan:Sprint 2

Sprint 2 (capacity 20) completes the note lifecycle (edit, title/first-line, delete), adds search, and performs the responsive layout pass.

Goal as given: 'Complete the note lifecycle (edit, title/first-line, delete) and add search plus the responsive layout pass.' As with Sprint 1, the input's flat plan-item list does not explicitly tag items to this sprint; the goal text suggests overlap with the remaining EPIC-001 stories, EPIC-003 (delete), EPIC-004 (search), and EPIC-006 (responsive), but this mapping is inferred from the goal wording rather than stated explicitly.

**Related:** EPIC-001, EPIC-003, EPIC-004, EPIC-006
<!-- sdlc:auto:end narrative -->
