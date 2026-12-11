<!--
Sync Impact Report:
- Version change: unversioned template -> 1.0.0
- Modified principles: none (initial constitution)
- Added sections: Core Principles, Technical Constraints, Development Workflow, Governance
- Removed sections: none
- Follow-up TODOs: RATIFICATION_DATE remains TODO until project ownership confirms it
-->
# RegistroFeedback Constitution

## Core Principles

### I. Workshop Registration and Feedback
The application MUST provide repository-backed functionality for registering workshop
participation and collecting feedback. Implementations MUST preserve the distinction between
registrations and feedback and MUST make the relationship between them traceable. This keeps
workshop records complete and useful.

### II. Vanilla JavaScript and Node Runtime
Frontend implementation MUST use vanilla JavaScript, HTML, and CSS only. Node.js MUST provide the
server or supporting runtime. Frontend frameworks, UI component frameworks, and framework-specific
frontend abstractions MUST NOT be used. This maintains a minimal, directly understandable stack.

### III. CSV as the Sole Persistence Mechanism
CSV files MUST be the only persistence mechanism. Each write MUST append a complete row to the
existing dataset and MUST NOT overwrite, truncate, replace, or rewrite persisted CSV content.
Application code MUST use explicit, consistent CSV parsing and serialization behavior. This
preserves an append-only audit trail.

### IV. Direct Data Access and Naming
Database abstraction libraries, object-relational mappers (ORMs), and database migrations MUST NOT
be used. Persistent data MUST be accessed through direct filesystem and CSV operations. JavaScript
identifiers, properties, variables, functions, and configuration keys MUST use camelCase. This
provides predictable implementation and avoids hidden persistence behavior.

### V. Public Access and Testable Behavior
The application MUST NOT require authentication or authorization. Behavioral changes MUST have
focused tests that fail before the implementation and pass afterward. Feature work MUST include
measurable acceptance criteria and MUST preserve append-only CSV behavior. This keeps the workshop
tool accessible and verifiable.

## Technical Constraints

- Supported frontend code MUST use HTML, CSS, and vanilla JavaScript; no frontend framework may
  be introduced.
- Node.js MUST be used for server-side and build-time behavior.
- CSV MUST be the sole persistence format and storage mechanism.
- Persistence writes MUST append rows only; in-place updates and destructive rewrites are forbidden.
- ORMs and other database abstraction layers MUST NOT be used.
- Authentication, login, accounts, and protected-role models MUST NOT be implemented.
- JavaScript source MUST use camelCase for identifiers and object properties.
- CSV headers and row schemas MUST remain consistent, traceable, and documented for every dataset.
- Secrets and credentials MUST NOT be written to source control or CSV data.

## Development Workflow

- Feature work MUST begin with a specification defining workshop registration and feedback
  outcomes, scope, constraints, and acceptance criteria.
- Plans MUST identify affected files, CSV schemas, append behavior, interfaces, and validation
  strategy before implementation.
- Tasks MUST be independently verifiable and ordered around their dependencies.
- Tests MUST cover registration, feedback, CSV append semantics, and the absence of overwrite
  behavior for the relevant feature.
- Reviews MUST verify compliance with the vanilla JavaScript, Node, CSV-only, no-ORM,
  no-authentication, and camelCase requirements.
- Validation MUST use the smallest relevant test or command set that proves the change, then
  broaden only when the change warrants it.

## Governance

This constitution governs RegistroFeedback and supersedes conflicting informal practices.
Amendments require a documented proposal, review and approval, an updated Sync Impact Report,
and a migration plan for any incompatible practice or principle.

Version changes follow semantic versioning:

- **MAJOR** removes or redefines existing principles or governance in a backward-incompatible way.
- **MINOR** adds a principle or section or materially expands governance requirements.
- **PATCH** clarifies wording, fixes defects, or makes non-semantic refinements.

Every review MUST verify compliance and record justified exceptions. Compliance reviews SHOULD
occur after feature completion and at constitution amendments. The constitution MUST remain free
of unexplained placeholders; deferred information MUST use an explicit
`TODO(FIELD_NAME): explanation` entry.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm the original project adoption date | **Last Amended**: 2026-12-10
