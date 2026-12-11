# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Static Hosting | Amazon S3 + CloudFront | Svelte 5 static build | CDN edge delivery (no app scaling needed) | dev |
| Static App Server | AWS Elastic Beanstalk (Flask 3.0 via gunicorn) | Python 3.12 / Flask 3.0 | Single small instance (tiny, stateless, serves files only) | dev |
| PostgreSQL Database | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Smallest instance; idle in v1 (holds no note data) | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://pc56b920eea36.dshared.amplifyapp.local

**Backend URL:** https://c56b920eea36.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_c56b920eea36

**Version:** 3d0c0bed5eac

**Commit:** `3d0c0be`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_Static_Hosting["SPA Static Hosting<br/>Amazon S3 + CloudFront"]
  n_Static_App_Server["Static App Server<br/>AWS Elastic Beanstalk (Flask 3.0 via gunicorn)"]
  n_PostgreSQL_Database["PostgreSQL Database<br/>Amazon RDS for PostgreSQL 16"]
  n_SPA_Static_Hosting -->|"HTTPS"| n_Static_App_Server
  n_Static_App_Server -->|"PostgreSQL/TLS"| n_PostgreSQL_Database
```
<!-- sdlc:auto:end topology -->
