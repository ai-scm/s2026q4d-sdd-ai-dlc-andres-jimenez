# Tasks: Workshop Registration and Feedback

**Input**: Design documents from `specs/001-workshop-registration-feedback/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, and `contracts/http-api.md`

**Tests**: Included because the constitution requires test-first implementation and focused
verification.

**Organization**: Tasks are grouped by user story so each journey can be tested independently.

## Phase 1: Setup

**Purpose**: Initialize the Node.js project and keep workshop data out of source control.

- [X] T001 [P] Create `package.json` with Node.js 26 engine, ES module mode, Express 5.x dependency, and `start`/`test` scripts; generate the dependency lockfile in `package-lock.json`.
- [X] T002 [P] Add `.gitignore` entries for `node_modules/` and `data/*.csv`, and add `data/.gitkeep` so the requested runtime data directory exists without tracking attendee records.

---

## Phase 2: Foundational

**Purpose**: Implement the common server and append-only storage foundation required by both stories.

- [X] T003 Create the Express application factory and executable server entry point in `server.js`; serve static files from `public/`, parse JSON request bodies, return malformed-JSON errors as JSON `400` responses, export an app factory accepting a data directory for tests, and listen on port 3000 when run directly.
- [X] T004 Implement CSV initialization and append helpers in `server.js` for `data/registrations.csv` and `data/feedback.csv`; append headers only when files are missing or empty, reject mismatched existing headers without rewriting, correctly escape CSV fields, serialize writes per file in-process, and propagate write errors to route handlers.

**Checkpoint**: Server and append-only CSV foundation are ready. Each accepted submission must wait for its append to complete before returning success.

---

## Phase 3: User Story 1 - Register Workshop Attendees (Priority: P1) 🎯 MVP

**Goal**: Accept and confirm an attendee registration with a required name and optional email and role.

**Independent Test**: Start the app with temporary CSV files, submit a name with and without optional fields, and verify one appended registration row per accepted request. Invalid name, email, or role values must return a visible error and append no row.

### Tests for User Story 1

> Write these tests first and verify they fail before implementing the registration endpoint.

- [X] T005 [P] [US1] Add registration integration tests in `tests/server.test.js` for valid required/optional fields, duplicate names, invalid or whitespace-only name, malformed email, unsupported role, and no CSV write on invalid input; derive field rules from `data-model.md`.

### Implementation for User Story 1

- [X] T006 [P] [US1] Create the accessible attendee registration form and link its client script and stylesheet in `public/index.html`, including optional email and role controls with the four allowed role labels.
- [X] T007 [P] [US1] Implement `POST /api/registrations` in `server.js` using the canonical field rules cited from `data-model.md`: `AttendeeRegistration.name`, `AttendeeRegistration.email`, and `AttendeeRegistration.role`; return field-specific `400` errors, append one row, and return `201` only after a successful write or a clear `500` on storage failure.
- [X] T008 [US1] Implement registration submission and visible success/validation/error messages in `public/app.js`, sending the form values to `POST /api/registrations` and preserving the participant's entered values when submission fails.
- [X] T009 [P] [US1] Add responsive, accessible styling for the registration form and its status messages in `public/styles.css`, using the class names defined in `public/index.html`.
- [X] T010 [US1] Run the registration integration tests in `tests/server.test.js` and verify valid requests append exactly one row to `data/registrations.csv` while invalid requests append none.

**Checkpoint**: Registration is independently usable and verified without implementing feedback.

---

## Phase 4: User Story 2 - Submit Workshop Feedback (Priority: P2)

**Goal**: Accept and confirm an independent rating from 1 through 5 with an optional comment.

**Independent Test**: Submit each valid rating with and without a comment, then verify one new feedback row per accepted submission. Missing/out-of-range ratings and comments longer than 1,000 Unicode code points must return a visible error and append no row. Feedback must work without a registration.

### Tests for User Story 2

> Write these tests first and verify they fail before implementing the feedback endpoint.

- [X] T011 [P] [US2] Add feedback integration tests in `tests/server.test.js` for ratings 1 through 5, omitted comments, missing/non-integer/out-of-range ratings, comments over 1,000 Unicode code points, CSV escaping, and feedback accepted without registration; derive field rules from `data-model.md`.

### Implementation for User Story 2

- [X] T012 [P] [US2] Add the accessible feedback form to `public/index.html` with a required rating control, optional comment control, and visible status-message target.
- [X] T013 [P] [US2] Implement `POST /api/feedback` in `server.js` using the canonical field rules cited from `data-model.md`: `WorkshopFeedback.rating` and `WorkshopFeedback.comment`; return field-specific `400` errors, do not accept or persist attendee identifiers, append one row, and return `201` only after a successful write or a clear `500` on storage failure.
- [X] T014 [US2] Implement feedback submission and visible success/validation/error messages in `public/app.js`, sending only rating and comment to `POST /api/feedback`.
- [X] T015 [P] [US2] Add responsive, accessible feedback-form styling in `public/styles.css`, reusing the existing form and status-message styles where possible.
- [X] T016 [US2] Run the feedback integration tests in `tests/server.test.js` and verify accepted submissions append exactly one row to `data/feedback.csv`, invalid submissions append none, and feedback creates no registration data or relationship.

**Checkpoint**: Feedback works independently of attendee registration and leaves registration data unchanged.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Verify the two journeys together against the design contract and runnable guide.

- [X] T017 Run `npm test`, follow the end-to-end scenarios in `specs/001-workshop-registration-feedback/quickstart.md`, and correct any mismatch in `server.js`, `public/`, `tests/server.test.js`, or the guide.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No prerequisites; T001 and T002 can run in parallel.
- **Foundational (Phase 2)**: Starts after Setup; T004 depends on T003 because both modify `server.js`.
- **User Story 1 (Phase 3)**: Starts after the foundation; T005/T006 can run in parallel, T007 follows the tests and foundation, and T008 follows the form and endpoint.
- **User Story 2 (Phase 4)**: Starts after User Story 1 to avoid concurrent edits to shared `server.js`, `public/index.html`, `public/app.js`, `public/styles.css`, and `tests/server.test.js`. It has no functional data dependency on registration.
- **Polish (Phase 5)**: Starts after both stories.

### User Story Dependencies

- **US1 (P1)**: Depends on Setup and Foundational tasks; no dependency on another user story.
- **US2 (P2)**: Depends on Setup and Foundational tasks for behavior; scheduled after US1 only because the selected single-file app and test layout share files between stories.

### Within Each User Story

- Write and observe failing tests before implementing the story endpoint.
- The endpoint depends on the shared CSV initialization and append helper.
- Frontend behavior depends on its form markup and endpoint contract.
- Styling can proceed in parallel with endpoint work after the corresponding markup exists.
- Run that story's test suite and CSV checks before its checkpoint.

### Parallel Opportunities

- **Setup**: T001 and T002.
- **US1**: T005 and T006; after both are complete, T007 and T009 can proceed in parallel.
- **US2**: T011 and T012; after both are complete, T013 and T015 can proceed in parallel.
- **US2 is not parallelized with US1 implementation** because both stories intentionally share the same server, page, client script, stylesheet, and test file.

## Parallel Examples

### User Story 1

```text
After Phase 2:
- T005: Add failing registration tests in tests/server.test.js
- T006: Create registration form markup in public/index.html

After T005 and T006:
- T007: Implement registration endpoint in server.js
- T009: Style registration form in public/styles.css
```

### User Story 2

```text
After Phase 3:
- T011: Add failing feedback tests in tests/server.test.js
- T012: Add feedback form markup in public/index.html

After T011 and T012:
- T013: Implement feedback endpoint in server.js
- T015: Style feedback form in public/styles.css
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and Foundational phases.
2. Complete User Story 1, writing tests before the endpoint.
3. Verify required/optional registration fields, invalid-input behavior, and append-only CSV output.
4. Stop at the US1 checkpoint; the registration flow is the MVP.

### Incremental Delivery

1. Add User Story 1 and verify it independently.
2. Add User Story 2 and verify feedback without requiring registration.
3. Run the combined quickstart validation and confirm the two CSV files remain independent.
