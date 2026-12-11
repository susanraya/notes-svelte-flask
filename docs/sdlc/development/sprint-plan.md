# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up local storage (IndexedDB/Dexie) and static app serving, then deliver note creation and the ordered, readable notes list.

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Write a new note | 5 | frontend-agent | US-008 |
| US-004 | Story | See all notes in one list | 5 | frontend-agent | US-008, US-001 |
| US-005 | Story | Open and read a saved note | 2 | frontend-agent | US-004 |
| US-008 | Story | Keep notes locally on this device only | 5 | frontend-agent | — |
| US-009 | Story | Use the app without an account or payment | 3 | devops-agent | — |

## Sprint 2: Sprint 2

Complete the note lifecycle (edit, title/first-line, delete) and add search plus the responsive layout pass.

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-002 | Story | Edit an existing note | 3 | frontend-agent | US-001, US-005 |
| US-003 | Story | Give a note an optional title with first-line fallback | 2 | frontend-agent | US-001, US-002 |
| US-006 | Story | Delete a note | 3 | frontend-agent | US-004, US-008 |
| US-007 | Story | Search notes by their content | 5 | frontend-agent | US-004, US-008 |
| US-010 | Story | Use the app responsively on mobile and desktop | 5 | frontend-agent | US-001, US-004, US-005, US-002, US-006, US-007 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
