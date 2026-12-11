# Implementation Plan: Workshop Registration and Feedback

**Branch**: `001-workshop-registration-feedback` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-workshop-registration-feedback/spec.md`

## Summary

Deliver an unauthenticated workshop registration and feedback web app. Use a minimal Node.js and
Express server, static HTML/CSS/vanilla JavaScript with no build step, and two independent,
append-only CSV files under `data/`. The server validates submissions, appends rows with
`fs.appendFile`, and confirms success only after the append completes. Registration and feedback
remain independent with no attendee identifier or association.

## Technical Context

**Language/Version**: JavaScript, Node.js 26 LTS

**Primary Dependencies**: Express 5.x; Node.js built-in `node:test` and `node:assert`

**Storage**: `data/registrations.csv` and `data/feedback.csv`; append-only CSV via `fs.appendFile`

**Testing**: `node --test` with integration coverage for HTTP validation and CSV writes

**Target Platform**: Node.js on a local or workshop-host machine; browser clients on the same
network when the host is reachable

**Project Type**: Single-project web application (Express server and static frontend)

**Performance Goals**: Meet the spec's under-2-second submission confirmation target under normal
workshop network conditions

**Constraints**: Listen on port 3000; no frontend framework or build step; no ORM, database,
authentication, record editing/deletion, or attendee-feedback relationship; writes only append

**Scale/Scope**: One workshop and one Node.js server process; no horizontal scaling or high-volume
throughput requirement is specified

## Constitution Check

| Principle or constraint | Plan compliance |
|---|---|
| Specification-driven delivery | This plan traces requirements to the feature spec and defines validation. |
| Test-first and evidence-based verification | Use focused Node test-runner tests for validation, endpoints, and append-only behavior. |
| Minimal, complete, and reversible changes | Use the requested single server file, static assets, two data files, and tests. |
| Traceability and responsible delivery | HTTP contract, data model, and quickstart map to the spec's stories and requirements. |
| Vanilla JavaScript and Node runtime | Serve plain HTML/CSS/JavaScript from `public/`; use Node.js and Express only on the server. |
| CSV-only append persistence | Store registrations and feedback in separate CSV files; append rows only with `fs.appendFile`. |
| No ORM, authentication, or feedback association | No database layer, identity/account flow, or shared attendee/feedback key is planned. |
| camelCase and focused tests | JavaScript identifiers and request fields use camelCase; test with Node's built-in runner. |

**Gate result**: PASS. No constitution violations or exceptions are required.

## Project Structure

### Documentation (this feature)

```text
specs/001-workshop-registration-feedback/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
    └── http-api.md
```

### Source Code (repository root)

```text
package.json
package-lock.json
server.js
public/
├── index.html
├── app.js
└── styles.css
data/
├── registrations.csv       # Created with header on first run; append-only records
└── feedback.csv            # Created with header on first run; append-only records
tests/
└── server.test.js
```

**Structure Decision**: Use the requested single-project layout. `server.js` serves the static
frontend and two JSON submission endpoints. Runtime data files live under `data/`; tests use
temporary data directories to avoid modifying workshop records. `package.json` defines start and
test scripts; the frontend is served as-is without compilation.

## Phase 0: Outline & Research

Research decisions, rationale, and alternatives are recorded in [research.md](./research.md).
The specified runtime, server framework, storage format, layout, and port resolve the technical
choices needed for the plan; no blocking clarification remains.

## Phase 1: Design & Contracts

- [data-model.md](./data-model.md) defines the two independent record shapes, CSV headers, and
  validation rules.
- [contracts/http-api.md](./contracts/http-api.md) specifies the static entry point and submission
  endpoints, request/response shapes, and failure behavior.
- [quickstart.md](./quickstart.md) describes setup, tests, local run, and end-to-end checks.

The design re-checks the constitution: append-only writes, separate CSV files, no identifiers
linking feedback to attendees, no account flow, and focused validation all remain satisfied.

**Post-design gate result**: PASS.
