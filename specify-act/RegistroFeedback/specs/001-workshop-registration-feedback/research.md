# Research: Workshop Registration and Feedback

## Node.js and Express

- **Decision**: Use Node.js 26 LTS with Express 5.x and native ES modules. Pin the supported
  runtime in project metadata and lock the Express dependency.
- **Rationale**: This meets the requested Node.js and minimal Express stack. Native modules avoid a
  frontend or server build step. Node.js lists v26 as LTS; Express 5 requires Node.js 18 or newer.
  Express is used only for HTTP routing and static-file serving.
- **Alternatives considered**: A frontend framework or a generated bundle was rejected because the
  project requires vanilla HTML/CSS/JavaScript and no build step. A database or ORM was rejected by
  the constitution.

## Append-Only CSV Persistence

- **Decision**: Maintain `data/registrations.csv` and `data/feedback.csv` as separate append-only
  stores. Create a missing or empty file by appending its fixed header; never truncate, rewrite, or
  migrate an existing file. Reject an existing file whose header does not match the expected schema
  rather than silently changing historical data.
- **Rationale**: Separate files preserve the requirement that feedback has no relationship to an
  attendee. `fs.appendFile` keeps accepted records append-only. A small per-file write queue
  serializes writes within the single server process and routes receive append errors.
- **Alternatives considered**: Updating an existing row, rewriting a whole CSV file, using a
  database, or adding a data-mapping library would violate project constraints. Multiple server
  processes are not in scope; filesystem append alone is not a cross-process transaction.

## CSV Serialization

- **Decision**: Serialize each field by escaping embedded double quotes and quoting fields that
  contain commas, quotes, or line breaks; terminate each record with a newline.
- **Rationale**: RFC 4180 describes quoting fields with commas, quotes, or line breaks and escaping
  an embedded quote by doubling it. Names and comments may contain these characters.
- **Alternatives considered**: Naive comma joining was rejected because it corrupts valid user text.
  A CSV package is unnecessary for this append-only writer and would add a dependency.

## Validation and HTTP Behavior

- **Decision**: Validate request bodies before appending. Return `201` only after a successful
  append; return `400` for invalid input and `500` for storage errors, with a clear error response.
- **Rationale**: The app must not show a success-shaped response when a record was not persisted.
  Same-origin JSON endpoints keep the client/server boundary small and testable.
- **Alternatives considered**: Persisting invalid submissions or reporting success before the write
  completes would contradict the functional requirements.

## Testing

- **Decision**: Use the Node.js built-in `node:test` runner, assertions, and `fetch` against an
  ephemeral local HTTP server. Inject a temporary data directory for tests.
- **Rationale**: Node's test runner is stable and included with the selected runtime. Tests cover
  endpoint validation, CSV escaping, multiple appended records, and
  independent registration and feedback rows without adding test dependencies or touching
  workshop data.
- **Alternatives considered**: A third-party test runner or HTTP test library is unnecessary for
  this small app and would increase dependency count.

## References

- [Node.js release schedule](https://nodejs.org/en/about/previous-releases) — identifies v26 as LTS.
- [Express 5 migration guide](https://expressjs.com/en/guide/migrating-5.html) — states the Node.js
  18+ minimum for Express 5.
- [Node.js filesystem API](https://nodejs.org/api/fs.html) — documents `fs.appendFile` and warns
  that concurrent filesystem modifications are not synchronized.
- [Node.js test runner](https://nodejs.org/api/test.html) — documents the stable built-in test API.
- [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180) — documents CSV quoting and quote escaping.
