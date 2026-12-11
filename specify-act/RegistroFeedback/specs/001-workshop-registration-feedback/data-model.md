# Data Model: Workshop Registration and Feedback

The app persists two independent record types in separate CSV files. There is no attendee ID,
feedback ID, timestamp, or foreign key. In particular, feedback records MUST NOT contain
registration data or identifiers.

## Attendee Registration

**CSV file**: `data/registrations.csv`  
**Header**: `name,email,role`

| Field | Type | Required | Validation and handling |
|---|---|---:|---|
| `name` | String | Yes | Trim surrounding whitespace; reject if empty after trimming. |
| `email` | String | No | If supplied, trim and validate as an email address; empty is treated as omitted. |
| `role` | String | No | If supplied, trim and require one of `Participant`, `Instructor`, `Organizer`, `Other`; empty is treated as omitted. |

Each accepted registration is appended as one CSV row. Names are not unique; duplicate
registrations are accepted as distinct rows. There is no update or delete lifecycle.

## Workshop Feedback

**CSV file**: `data/feedback.csv`  
**Header**: `rating,comment`

| Field | Type | Required | Validation and handling |
|---|---|---:|---|
| `rating` | Integer | Yes | Require an integer from 1 through 5, inclusive. |
| `comment` | String | No | Empty or omitted is allowed; reject over 1,000 Unicode code points. |

Each accepted feedback submission is appended as one CSV row. Feedback may be submitted without
registration and is not associated with any attendee.

## Persistence Rules

- Create the `data/` directory and initialize a missing or empty CSV by appending its fixed header.
- Validate the header of any non-empty existing file; fail visibly rather than rewriting mismatched
  data.
- Append complete serialized records using `fs.appendFile`; quote and escape CSV fields containing
  commas, double quotes, or line breaks.
- Serialize writes per CSV file within the single server process.
- Do not rewrite, truncate, update, delete, or backfill rows.
- Surface filesystem failures to the request handler; do not confirm a submission unless its append
  completed successfully.
