# HTTP API Contract

The browser app and API are served from the same Express origin. Request and response bodies use
JSON and UTF-8. No authentication, account, edit, delete, lookup, or feedback-to-attendee routes
are provided.

## `GET /`

Returns the static workshop registration and feedback interface.

## `POST /api/registrations`

Accepts an attendee registration.

**Request**

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.test",
  "role": "Participant"
}
```

`email` and `role` are optional. `role`, when present, MUST be one of `Participant`, `Instructor`,
`Organizer`, or `Other`.

**Success**: `201 Created`

```json
{
  "message": "Registration accepted"
}
```

**Invalid input**: `400 Bad Request`

```json
{
  "error": "A clear field-specific validation message"
}
```

**Storage failure**: `500 Internal Server Error`, with a clear non-sensitive error message. The
server MUST NOT return success when the CSV append fails.

## `POST /api/feedback`

Accepts an independent workshop feedback record. This request MUST NOT contain or infer an attendee
identifier.

**Request**

```json
{
  "rating": 5,
  "comment": "Clear and useful workshop"
}
```

`comment` is optional and MUST NOT exceed 1,000 Unicode code points.

**Success**: `201 Created`

```json
{
  "message": "Feedback accepted"
}
```

**Invalid input**: `400 Bad Request`, with a clear field-specific JSON error as for registration.

**Storage failure**: `500 Internal Server Error`; do not return success when the CSV append fails.

## Cross-Cutting Rules

- Malformed JSON is rejected with `400 Bad Request`.
- Invalid or missing required values are rejected before disk writes.
- Successful requests append exactly one row to the corresponding CSV file.
- Unknown methods and paths do not mutate persisted data.
