# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK-001 · approved · source: requirements:technology_stack

Product owner approved a fixed technology stack: Flask backend, AWS hosting, PostgreSQL database, Svelte frontend. Design must use exactly these, no substitutions.

- Backend: Flask 3.0
- Cloud: AWS
- Database: PostgreSQL 16
- Frontend: Svelte 5
Requirements version 1, delivery scope: lightweight.

### REQ-SVC-001 · approved · source: requirements:technology_stack

Each approved technology plays a specific, mostly minimal service role, since the app has no server-side data and a single user per device.

- AWS: only hosting option; serves static app files to any browser over the internet — hosting need is tiny, just reliably delivering the static app for it to run locally.
- Flask 3.0: backend service, required layer.
- PostgreSQL 16: only database option available, but holds no data in v1 — named only because a database layer is required; the real 'database' is the browser (IndexedDB) on each device, matching the 'this device only, no backup' intent.
- Svelte 5: frontend framework.

**Related:** REQ-STACK-001

### REQ-SCOPE-001 · approved · source: requirements:scope

Scope covers a single-user, local-only plain-text notes tool; backup/sync and rich content are explicitly excluded.

In scope: write a new plain-text note; open and read a saved note; edit an existing note; delete a note; see all notes in one list; search across note content; notes kept on this device only (no sync/backup); works on mobile and desktop browsers; free to use, no payments/accounts; list ordered by most-recently-edited; optional title with first-line fallback; free-text search shown as a filtered list.
Out of scope: backup / cloud sync across devices; rich text / formatting, attachments, and images in notes.

### REQ-FEAT-001 · approved · source: requirements:functional:Writing & editing

Covers creating and editing plain-text notes, including discarding empty notes and optional titles.

- Write a new note: user creates a plain-text note, types body, saves; note appears in list. Empty note (nothing typed) is discarded, not saved.
- Plain text only: no rich formatting, file attachments or images.
- Edit an existing note: user opens a saved note, changes its plain-text body, saves; updated text is stored and shown on next open.
- Optional title with first-line fallback: title used as list label if given; otherwise the note's first line of body text is used as the label.

### REQ-FEAT-002 · approved · source: requirements:functional:Notes list

Covers viewing all notes in one ordered list and opening a note to read it.

- See all notes in one list: each shown with title or first-line label; empty state invites creating the first note when there are none.
- List ordered by most recent edit: most-recently-edited note first; editing and saving a note moves it to the top.
- Open and read a note: user selects a note from the list and reads its full plain-text content.

### REQ-FEAT-003 · approved · source: requirements:functional:Searching notes

Covers free-text search over note content and clearing the search.

- Search notes by content: as the user types, list filters to notes matching the term as a free-text match; title or first line counts as content. No match shows a 'no matching notes' result.
- Clear the search: clearing the term restores the full list, ordered by most-recently-edited.

### REQ-FEAT-004 · approved · source: requirements:functional:Deleting notes

Covers deleting a note with a confirmation step.

- Delete a note with confirmation: user chooses to delete, is asked to confirm first. On confirmation, note is removed from list and local storage; on cancel, note is kept.

### REQ-FEAT-005 · approved · source: requirements:functional:Storage & access

Covers local-only storage persistence and no-account, no-payment access.

- Notes kept on this device only: stored in local browser storage so they persist between visits; no server-side storage, no sync; notes on one device/browser do not appear on another.
- No accounts or payments: user can create and manage notes immediately without registering, logging in or paying; no billing, subscription or payment step; tool is free to use.

### REQ-NFR-001 · approved · source: requirements:NFR-001

[privacy] Notes stay on this device only.

Notes are stored only in the browser on the device where they were written, visible only to the single person using that device, and never appear on any other device or browser because there is no account, server storage or sync.

### REQ-NFR-002 · approved · source: requirements:NFR-002

[availability] Notes persist between visits on the same device.

Saved notes remain available after the browser is closed and reopened on the same device and browser, loaded back from local browser storage.

### REQ-NFR-003 · approved · source: requirements:NFR-003

[scalability] Handles personal-scale note volumes.

The notes list and free-text search stay usable for a single user holding personal-scale volumes of notes. Target: hundreds to low thousands of notes.

### REQ-NFR-004 · approved · source: requirements:NFR-004

[compatibility] Works on mobile and desktop browsers.

The app runs and is usable on both mobile and desktop web browsers for the single user.

### REQ-NFR-005 · approved · source: requirements:NFR-005

[usability] Comfortable on small screens.

On a mobile-sized screen the notes list, note editor and search are usable without horizontal scrolling; on a desktop screen the same features use a layout suited to the larger screen.

### REQ-NFR-006 · approved · source: requirements:NFR-006

[availability] (Accepted risk) No backup or cross-device recovery.

There is no backup or cross-device sync, so notes exist only in this browser on this device and cannot be recovered if the browser storage is cleared or the device is lost. Accepted risk.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Write a new plain-text note, Open and read a saved note, Edit an existing note, Delete a note, See all notes in one list, Search across note content, Notes kept on this device only (no sync or backup), Works on mobile and desktop browsers, Free to use, no payments and no accounts, Note list ordered by most-recently-edited, Optional title, using the note's first line when none is given, Search as a free-text match shown as a filtered list

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Flask | — |
| cloud | AWS | AWS is the only hosting option available and it comfortably covers what you need: a place to serve the app files to anyone's browser over the internet. Since there's no server-side data and a single user per device, your hosting needs are tiny — effectively just reliably delivering the static app and letting it run locally. |
| database | PostgreSQL | This is the only database option available, and your product deliberately stores everything in the browser (IndexedDB) with no server-side storage — so in the first version PostgreSQL holds nothing and does no work. I'm naming it only because a database layer is required here; the real 'database' for your notes is the browser on each device, exactly matching your 'this device only, no backup' intent. |
| frontend | Svelte | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Create and edit plain-text notes

Lets the single user capture new plain-text notes and edit existing ones. Notes are plain text only — no rich text, formatting, attachments, or images (explicitly out of scope). A title is optional; when no title is given, the note's first line is used as a fallback label. Assumption: notes are plain text only and stored per-note with their own body text.

### US-001: Write a new note

**Priority:** critical

> As a notes app user, I want to create a new plain-text note and save it, so that I can quickly capture a thought on this device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the app with the notes list visible | I choose to create a new note, type plain text into its body and save it | the note is saved and appears in the notes list |
| AC-002 | I am creating a new note | I try to apply rich formatting, attach a file or add an image | no such option is available because notes are plain text only |
| AC-003 | I have started a new note but typed nothing | I save or leave the empty note | the app does not create an empty entry in the list (an empty note is discarded) |

### US-002: Edit an existing note

**Priority:** critical

> As a notes app user, I want to open a saved note and change its text, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | a saved note exists | I open it, change its plain-text body and save | the updated text is stored and shown the next time I open the note |
| AC-005 | I have edited a note and saved it | the note list is shown | the note is treated as most-recently-edited and ordered accordingly at the top of the list |

### US-003: Give a note an optional title with first-line fallback

**Priority:** high

> As a notes app user, I want to optionally title a note, and otherwise have its first line used, so that I can recognise notes in the list without being forced to name them.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am writing or editing a note and provide a title | I save the note | the note is labelled with the title I gave in the list |
| AC-007 | I save a note without giving a title | the note appears in the list | the note's first line of body text is used as its label |

## EPIC-002: View notes as a list ordered by most-recently-edited

Shows all saved notes in one list, ordered with the most-recently-edited note first, and lets the user open any note to read it in full. Assumption: list ordering is by most-recently-edited; personal-scale volume (hundreds to low thousands of notes) is expected.

### US-004: See all notes in one list

**Priority:** critical

> As a notes app user, I want to see all my saved notes in a single list, so that I can find and pick the note I want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I have saved several notes | I open the app | all saved notes are shown in one list with each note's title or first-line label |
| AC-009 | I have no saved notes | I open the app | the list shows an empty state inviting me to create my first note |
| AC-010 | I have saved notes with different last-edited times | the list is displayed | notes are ordered with the most-recently-edited note first |

### US-005: Open and read a saved note

**Priority:** critical

> As a notes app user, I want to open a note from the list and read its full content, so that I can review what I wrote.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | the notes list is shown | I select a note | the note's full plain-text content is displayed for reading |

## EPIC-003: Delete a note

Lets the user remove a note they no longer want from this device. Deletion affects only local storage on this device; there is no backup or sync to recover from elsewhere.

### US-006: Delete a note

**Priority:** high

> As a notes app user, I want to delete a note I no longer need, so that my list stays relevant and uncluttered.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | a saved note exists | I choose to delete it and confirm | the note is removed from the list and from local storage on this device |
| AC-013 | I choose to delete a note | the app asks me to confirm before deleting | the note is only removed if I confirm, and is kept if I cancel |

## EPIC-004: Search across note content

Lets the user find notes by typing text that is matched as a free-text search over note content, with results shown as a filtered list. Assumption: search is a free-text match over note content (title/first line included as part of content).

### US-007: Search notes by their content

**Priority:** high

> As a notes app user, I want to type text and see only the notes that contain it, so that I can quickly find a specific note.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I have several saved notes | I type a search term | the list is filtered to show only notes whose content matches the term as a free-text match |
| AC-015 | I have typed a search term that no note matches | the filtered list is shown | an empty 'no matching notes' result is displayed |
| AC-016 | I have an active search term | I clear the search | the full notes list is shown again, ordered by most-recently-edited |

## EPIC-005: Keep notes on this device with no accounts or payments

Covers how and where notes are kept and who can use the app. All data is stored locally in the browser on the user's device (e.g. IndexedDB/localStorage); there is no server-side storage, no accounts/login, no cross-device sync and no backup. The app is free to use. Assumptions: single user per device; no backup or sync (explicitly out of scope); no payments/billing — the tool is free.

### US-008: Keep notes locally on this device only

**Priority:** critical

> As a notes app user, I want my notes to be stored on this device so they persist between visits, so that I can come back and still have my notes without creating an account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I have saved notes | I close the browser and reopen the app on the same device and browser | my previously saved notes are still present, loaded from local browser storage |
| AC-018 | I am using the app | I use it on a different device or browser | none of my notes appear there, because notes are kept on this device only with no sync or backup |

### US-009: Use the app without an account or payment

**Priority:** high

> As a notes app user, I want to use the app immediately with no sign-up, login or payment, so that the tool stays simple, private and free.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I open the app for the first time | the app loads | I can create and manage notes without being asked to register, log in or pay |
| AC-020 | I am using the app | I look for any billing, subscription or payment step | there is none, because the tool is free to use |

## EPIC-006: Work on mobile and desktop browsers

The app presents a responsive layout that is usable on both mobile and desktop browsers for the single user. Assumption: responsive web layout for personal-scale use on mobile and desktop browsers.

### US-010: Use the app responsively on mobile and desktop

**Priority:** medium

> As a notes app user, I want the app to adapt to my screen size, so that I can read, write and search notes comfortably on phone or computer.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I open the app on a mobile-sized screen | the layout renders | the notes list, note editor and search are usable without horizontal scrolling |
| AC-022 | I open the app on a desktop-sized screen | the layout renders | the same notes list, editor and search are presented in a layout suited to the larger screen |
<!-- sdlc:auto:end epics -->
