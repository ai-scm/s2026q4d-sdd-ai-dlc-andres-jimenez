# Quickstart: Workshop Registration and Feedback

## Prerequisites

- Node.js 26 LTS and npm
- A browser for the local web interface

## Install and Test

From the repository root:

```sh
npm install
npm test
```

The tests use temporary CSV files and must not modify workshop data under `data/`.

## Run

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000). The server creates `data/` and initializes
the two CSV files with headers when they are missing or empty. Existing records are never
overwritten.

## End-to-End Validation

1. Submit an attendee name, optionally with an email and one of the listed roles. Expect a success
   confirmation and one new row in `data/registrations.csv`.
2. Submit feedback with a whole-number rating from 1 through 5 and an optional comment of at most
   1,000 Unicode code points. Expect a success confirmation and one new row in `data/feedback.csv`.
3. Submit an empty name, invalid email, unsupported role, missing/out-of-range rating, or a comment
   over 1,000 Unicode code points. Expect a visible validation error and no new CSV row.
4. Submit feedback without registering. Expect success; the feedback record remains independent
   and contains no attendee identifier.

Example requests:

```sh
curl -i -X POST http://localhost:3000/api/registrations \
  -H 'Content-Type: application/json' \
  --data '{"name":"Ada Lovelace","role":"Participant"}'

curl -i -X POST http://localhost:3000/api/feedback \
  -H 'Content-Type: application/json' \
  --data '{"rating":5,"comment":"Clear and useful workshop"}'
```

See [the HTTP contract](./contracts/http-api.md) for request and response details and
[the data model](./data-model.md) for CSV schemas.
