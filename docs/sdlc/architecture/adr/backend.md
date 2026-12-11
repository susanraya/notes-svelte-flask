<!-- sdlc:auto:start adr -->
# ADR-0002: Use Flask 3.0 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Flask 3.0
- FastAPI
- Django

## Decision Outcome

Chosen option: Flask 3.0, because The approved backend. Here it does one job well — reliably serving the static SPA files and a health check over the internet from AWS, with no note logic because notes never leave the browser.

## Consequences

Flask is more than needed for pure static hosting; the trade-off is accepted to honour the approved stack and keep a single platform convention.
<!-- sdlc:auto:end adr -->