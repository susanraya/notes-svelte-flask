# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Approved (v1) architecture: a fully client-side Svelte 5 SPA that stores all notes in browser IndexedDB, with a minimal Flask 3.0 server for static hosting and a PostgreSQL 16 database held in reserve but unused.

A fully client-side personal notes app. The Svelte 5 SPA runs entirely in the browser and keeps every note in the device's IndexedDB, so there is no login, no accounts, no server-side data, and no cross-device sync — matching the 'this device only, no backup' intent. All capabilities (write, edit, delete with confirmation, list ordered by most-recently-edited, optional title with first-line fallback, and free-text search) are implemented as in-browser operations over IndexedDB. The approved Flask 3.0 backend serves the static SPA files over the internet from AWS; the approved PostgreSQL 16 database holds nothing in this first version because the real store is each browser. Layout is responsive for mobile and desktop. This entry covers the architecture as a whole; individual requirement-to-component mapping was not stated explicitly in the input, so this overview is linked to the full known requirement set for traceability only.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-008, US-009, US-010

### ARCH-COMP-SPA · approved · source: architecture:components:spa

Notes SPA (Svelte 5) renders the responsive UI and performs all note CRUD and search entirely against local browser storage.

Component: Notes SPA, technology Svelte 5. Renders the responsive notes UI (list, editor, search, delete-with-confirm), applies most-recently-edited ordering, derives the optional-title/first-line label, and performs all note CRUD and search against local browser storage. No server-side note logic.

### ARCH-COMP-LOCAL-STORE · approved · source: architecture:components:local_store

Browser Local Store (IndexedDB via Dexie.js) persists notes on-device only, surviving browser close/reopen, with no cross-device or cross-browser sharing.

Component: Browser Local Store, technology IndexedDB (via Dexie.js). Holds the note object store that is read, filtered for search, and written by the SPA. Persists notes on this device only; explicitly not shared across devices or browsers, consistent with the 'this device only, no backup' design.

### ARCH-COMP-API · approved · source: architecture:components:api

Static App Server (Flask 3.0) serves the built SPA over the internet and exposes a health check; it holds no note data and performs no note logic.

Component: Static App Server, technology Flask 3.0. Serves the built Svelte SPA files to any browser over the internet and exposes a health check. Holds no note data and performs no note logic in this version.

### ARCH-COMP-DB · approved · source: architecture:components:db

PostgreSQL Database is provisioned as the required platform database layer but stores nothing and does no work in v1.

Component: PostgreSQL Database, technology PostgreSQL 16. Required database layer for the platform. Stores nothing and does no work in this first version because all notes live in the browser's IndexedDB per the 'this device only, no backup' design.

### ARCH-CP-WRITE · approved · source: architecture:critical_paths:write_and_save

Writing/saving a note: empty notes (no title, no body) are discarded; valid notes are written to IndexedDB with timestamps and surface at the top of the list.

Critical path: Write and save a new note. User creates a note, types plain text, and saves. An empty note (no title and no body) is discarded. On save the note is written to IndexedDB with created/updated timestamps and appears at the top of the list.

### ARCH-CP-LIST · approved · source: architecture:critical_paths:list_order

On load, the SPA reads all notes from IndexedDB, orders them by most-recently-edited, derives a label from title or first body line, and shows an empty state if there are none.

Critical path: Show notes list ordered by most-recently-edited. On app load the SPA reads all notes from IndexedDB, orders them by updated_at descending, derives each label from title or first body line, and shows an empty state when there are none.

### ARCH-CP-SEARCH · approved · source: architecture:critical_paths:search

Free-text search filters in-memory notes case-insensitively over title/first line plus body as the user types, with a 'no matching notes' state and full-list restore on clear.

Critical path: Free-text search over note content. As the user types, the SPA filters the in-memory notes by a case-insensitive match over content (title/first line plus body). No matches shows a 'no matching notes' result. Clearing the term restores the full ordered list.

### ARCH-ENTITY-NOTE · approved · source: architecture:entities:note

Single 'note' entity with id, title, body, created_at, and updated_at fields, stored client-side in IndexedDB.

Entity: note. Fields: id, title, body, created_at, updated_at. This is the only entity defined in the architecture; it lives entirely in the browser's IndexedDB object store, not in the PostgreSQL database.

### ARCH-ENDPOINTS · approved · source: architecture:endpoints

Two server endpoints: one serves the built SPA, one is a liveness probe. No note-related API endpoints exist since all note logic is client-side.

GET / - Serves the built Svelte SPA (index and static assets) to the browser. GET /health - Liveness probe for the static app server. No CRUD/search endpoints are defined; those operations occur entirely in-browser against IndexedDB.

### ARCH-DEPLOYMENT-TOPOLOGY · approved · source: architecture:deployment_nodes

Planned AWS topology: SPA static build on S3 + CloudFront, Flask server on Elastic Beanstalk via gunicorn, and an RDS PostgreSQL 16 instance held in reserve.

Deployment nodes: (1) SPA Static Hosting - Amazon S3 + CloudFront, serving the Svelte 5 static build. (2) Static App Server - AWS Elastic Beanstalk running Flask 3.0 via gunicorn on Python 3.12. (3) PostgreSQL Database - Amazon RDS for PostgreSQL 16, provisioned as the required database layer but unused for note data in this version.

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions:frontend

Svelte 5 approved as frontend over React/Vue alternatives for its small, compiled bundle suited to a lightweight, fully client-side notes app.

Decision: Frontend = Svelte 5. Alternatives considered: React, Vue. Rationale given: Svelte 5's compiled components and small bundle fit a lightweight, fully client-side notes app that runs responsively on mobile and desktop and drives all CRUD/search against IndexedDB.

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions:backend

Flask 3.0 approved as backend over FastAPI/Django alternatives, scoped to only serving static files and a health check since notes never leave the browser.

Decision: Backend = Flask 3.0. Alternatives considered: FastAPI, Django. Rationale given: it does one job well — reliably serving the static SPA files and a health check over the internet from AWS, with no note logic because notes never leave the browser.

### ARCH-TECH-DATABASE · approved · source: architecture:technology_decisions:database

PostgreSQL 16 approved and the only database option considered, named to satisfy a required database layer even though it holds no data in v1.

Decision: Database = PostgreSQL 16. Alternatives considered: None (browser-only storage). Rationale given: named to satisfy the required database layer; in v1 it holds nothing because the store of record is each browser's IndexedDB, matching the 'this device only, no backup' intent.

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:cloud

AWS approved and the only hosting option, used for static delivery (S3 + CloudFront) and the small Flask server, sufficient given there is no server-side data.

Decision: Cloud = AWS. Alternatives considered: None (AWS is the only approved option). Rationale given: it comfortably delivers the static app to any browser (S3 + CloudFront) and runs the tiny Flask server, which is the full extent of hosting needs since there is no server-side data.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Notes SPA | Svelte 5 | Renders the responsive notes UI (list, editor, search, delete-with-confirm), applies most-recently-edited ordering, derives the optional-title/first-line label, and performs all note CRUD and search against local browser storage. | local_store |
| local_store | Browser Local Store (IndexedDB) | IndexedDB (via Dexie.js) | Persists notes on this device only so they survive browser close/reopen. Holds the note object store that is read, filtered for search, and written by the SPA. Not shared across devices or browsers. | — |
| api | Static App Server | Flask 3.0 | Serves the built Svelte SPA files to any browser over the internet and exposes a health check. Holds no note data and performs no note logic in this version. | db |
| db | PostgreSQL Database | PostgreSQL 16 | Required database layer for the platform. Stores nothing and does no work in this first version because all notes live in the browser's IndexedDB per the 'this device only, no backup' design. | — |

```mermaid
graph TD
  c_spa["Notes SPA"]
  c_local_store["Browser Local Store (IndexedDB)"]
  c_api["Static App Server"]
  c_db["PostgreSQL Database"]
  c_spa --> c_local_store
  c_api --> c_db
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Write and save a new note

User creates a note, types plain text, and saves. An empty note (no title and no body) is discarded. On save the note is written to IndexedDB with created/updated timestamps and appears at the top of the list.

- **Components:** spa, local_store
- **Modules:** NoteEditor.svelte, notesStore.ts, db/notesRepo.ts
- **Key functions:** isEmptyNote(draft), saveNote(draft), deriveLabel(note), putNote(note)

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant S as notesStore
  participant D as IndexedDB
  U->>E: Type plain text and press Save
  E->>S: saveNote(draft)
  S->>S: isEmptyNote(draft) check
  alt empty
    S-->>E: discard - no entry created
  else has content
    S->>D: putNote(note with updated_at)
    D-->>S: ok
    S-->>E: note saved, list refreshed top-first
  end
```

### Show notes list ordered by most-recently-edited

On app load the SPA reads all notes from IndexedDB, orders them by updated_at descending, derives each label from title or first body line, and shows an empty state when there are none.

- **Components:** spa, local_store
- **Modules:** NotesList.svelte, notesStore.ts, db/notesRepo.ts
- **Key functions:** loadNotes(), orderByUpdatedDesc(notes), deriveLabel(note), renderEmptyState()

```mermaid
sequenceDiagram
  participant U as User
  participant L as NotesList
  participant S as notesStore
  participant D as IndexedDB
  U->>L: Open app
  L->>S: loadNotes()
  S->>D: getAll()
  D-->>S: notes
  S->>S: orderByUpdatedDesc and deriveLabel
  alt no notes
    S-->>L: empty state inviting first note
  else has notes
    S-->>L: ordered labelled list
  end
```

### Free-text search over note content

As the user types, the SPA filters the in-memory notes by a case-insensitive match over content (title/first line plus body). No matches shows a 'no matching notes' result. Clearing the term restores the full ordered list.

- **Components:** spa, local_store
- **Modules:** SearchBar.svelte, NotesList.svelte, notesStore.ts
- **Key functions:** filterNotes(notes, term), matchesContent(note, term), clearSearch()

```mermaid
sequenceDiagram
  participant U as User
  participant B as SearchBar
  participant S as notesStore
  U->>B: Type search term
  B->>S: filterNotes(notes, term)
  S->>S: matchesContent over title and body
  alt matches found
    S-->>B: filtered list
  else no matches
    S-->>B: no matching notes result
  end
  U->>B: Clear term
  B->>S: clearSearch()
  S-->>B: full list ordered by most-recently-edited
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Static Hosting | Amazon S3 + CloudFront | Svelte 5 static build | CDN edge delivery (no app scaling needed) | dev |
| Static App Server | AWS Elastic Beanstalk (Flask 3.0 via gunicorn) | Python 3.12 / Flask 3.0 | Single small instance (tiny, stateless, serves files only) | dev |
| PostgreSQL Database | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Smallest instance; idle in v1 (holds no note data) | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA Static Hosting | Static App Server | HTTPS |
| Static App Server | PostgreSQL Database | PostgreSQL/TLS |

```mermaid
graph LR
  n_SPA_Static_Hosting["SPA Static Hosting<br/>Amazon S3 + CloudFront"]
  n_Static_App_Server["Static App Server<br/>AWS Elastic Beanstalk (Flask 3.0 via gunicorn)"]
  n_PostgreSQL_Database["PostgreSQL Database<br/>Amazon RDS for PostgreSQL 16"]
  n_SPA_Static_Hosting -->|"HTTPS"| n_Static_App_Server
  n_Static_App_Server -->|"PostgreSQL/TLS"| n_PostgreSQL_Database
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Svelte 5 | [ADR-0001](adr/frontend.md) |
| Backend | Flask 3.0 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
