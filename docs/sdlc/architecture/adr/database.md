<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- None (browser-only storage)

## Decision Outcome

Chosen option: PostgreSQL 16, because The approved and only database option. Named to satisfy the required database layer; in v1 it holds nothing because the store of record is each browser's IndexedDB, matching the 'this device only, no backup' intent.

## Consequences

A provisioned-but-idle database is a small cost with no v1 benefit; it is retained only to keep the approved layer in place for any future server-side need.
<!-- sdlc:auto:end adr -->