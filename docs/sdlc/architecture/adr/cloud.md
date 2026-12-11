<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- None (AWS is the only approved option)

## Decision Outcome

Chosen option: AWS, because The approved and only hosting option. It comfortably delivers the static app to any browser (S3 + CloudFront) and runs the tiny Flask server, which is the full extent of hosting needs since there is no server-side data.

## Consequences

Full AWS capability is far larger than this footprint uses; cost stays minimal at this scale.
<!-- sdlc:auto:end adr -->