import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import test from 'node:test';
import { createApp } from '../server.js';

async function startTestServer(t, prepareData) {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'workshop-feedback-'));
  if (prepareData) {
    await prepareData(dataDirectory);
  }

  const app = createApp(dataDirectory);
  await app.locals.storageReady;
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    await rm(dataDirectory, { recursive: true, force: true });
  });

  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    readCsv: (fileName) => readFile(path.join(dataDirectory, fileName), 'utf8'),
  };
}

async function postJson(baseUrl, route, payload) {
  return fetch(`${baseUrl}${route}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

test('registration accepts required and optional fields, including duplicate names', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);

  const requiredOnly = await postJson(baseUrl, '/api/registrations', { name: 'Ada Lovelace' });
  const withOptionalFields = await postJson(baseUrl, '/api/registrations', {
    name: 'Grace Hopper',
    email: 'grace@example.test',
    role: 'Instructor',
  });
  const duplicate = await postJson(baseUrl, '/api/registrations', { name: 'Ada Lovelace' });

  assert.equal(requiredOnly.status, 201);
  assert.equal(withOptionalFields.status, 201);
  assert.equal(duplicate.status, 201);
  assert.equal(
    await readCsv('registrations.csv'),
    'name,email,role\nAda Lovelace,,\nGrace Hopper,grace@example.test,Instructor\nAda Lovelace,,\n',
  );
});

test('invalid registration input returns field errors without appending rows', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);
  const invalidRegistrations = [
    { name: '' },
    { name: '   ' },
    { name: 'Ada', email: 'not-an-email' },
    { name: 'Ada', role: 'Guest' },
  ];

  for (const payload of invalidRegistrations) {
    const response = await postJson(baseUrl, '/api/registrations', payload);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, 'string');
  }

  const malformedJson = await fetch(`${baseUrl}/api/registrations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"name":',
  });
  assert.equal(malformedJson.status, 400);
  assert.equal(typeof (await malformedJson.json()).error, 'string');
  assert.equal(await readCsv('registrations.csv'), 'name,email,role\n');
});

test('registration appends to existing CSV data without changing prior rows', async (t) => {
  const initialRegistrationCsv = 'name,email,role\nExisting attendee,,Participant\n';
  const initialFeedbackCsv = 'rating,comment\n5,Already submitted\n';
  const { baseUrl, readCsv } = await startTestServer(t, async (dataDirectory) => {
    await writeFile(path.join(dataDirectory, 'registrations.csv'), initialRegistrationCsv);
    await writeFile(path.join(dataDirectory, 'feedback.csv'), initialFeedbackCsv);
  });

  const response = await postJson(baseUrl, '/api/registrations', { name: 'New attendee' });

  assert.equal(response.status, 201);
  assert.equal(
    await readCsv('registrations.csv'),
    `${initialRegistrationCsv}New attendee,,\n`,
  );
  assert.equal(await readCsv('feedback.csv'), initialFeedbackCsv);
});

test('a mismatched CSV header returns a storage error without rewriting the file', async (t) => {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'workshop-feedback-'));
  const initialCsv = 'fullName,email,role\nExisting attendee,,Participant\n';
  const registrationsPath = path.join(dataDirectory, 'registrations.csv');
  await writeFile(registrationsPath, initialCsv);

  const app = createApp(dataDirectory);
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    await rm(dataDirectory, { recursive: true, force: true });
  });

  const response = await postJson(`http://127.0.0.1:${address.port}`, '/api/registrations', {
    name: 'New attendee',
  });

  assert.equal(response.status, 500);
  assert.equal((await response.json()).error, 'Unable to save registration');
  assert.equal(await readFile(registrationsPath, 'utf8'), initialCsv);
});

test('feedback accepts ratings one through five with and without comments', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);

  for (let rating = 1; rating <= 5; rating += 1) {
    const payload = rating === 3 ? { rating } : { rating, comment: `Rating ${rating}` };
    const response = await postJson(baseUrl, '/api/feedback', payload);
    assert.equal(response.status, 201);
  }

  assert.equal(
    await readCsv('feedback.csv'),
    'rating,comment\n1,Rating 1\n2,Rating 2\n3,\n4,Rating 4\n5,Rating 5\n',
  );
});

test('invalid feedback does not append rows', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);
  const invalidFeedback = [
    {},
    { rating: 2.5 },
    { rating: '3' },
    { rating: 0 },
    { rating: 6 },
    { rating: 4, comment: 'x'.repeat(1001) },
    { rating: 4, comment: null },
    { rating: 4, attendeeId: 'registration-1' },
  ];

  for (const payload of invalidFeedback) {
    const response = await postJson(baseUrl, '/api/feedback', payload);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, 'string');
  }

  assert.equal(await readCsv('feedback.csv'), 'rating,comment\n');
  assert.equal(await readCsv('registrations.csv'), 'name,email,role\n');
});

test('feedback counts Unicode code points when enforcing the comment limit', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);
  const accepted = await postJson(baseUrl, '/api/feedback', {
    rating: 5,
    comment: '😀'.repeat(1000),
  });
  const rejected = await postJson(baseUrl, '/api/feedback', {
    rating: 5,
    comment: '😀'.repeat(1001),
  });

  assert.equal(accepted.status, 201);
  assert.equal(rejected.status, 400);
  const rows = (await readCsv('feedback.csv')).trimEnd().split('\n');
  assert.equal(rows.length, 2);
  assert.equal(rows[1], `5,${'😀'.repeat(1000)}`);
});

test('feedback CSV escaping preserves commas, quotes, and newlines without registration', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);
  const comment = 'Useful, "clear" workshop\nSecond line';
  const response = await postJson(baseUrl, '/api/feedback', { rating: 5, comment });

  assert.equal(response.status, 201);
  assert.equal(
    await readCsv('feedback.csv'),
    'rating,comment\n5,"Useful, ""clear"" workshop\nSecond line"\n',
  );
  assert.equal(await readCsv('registrations.csv'), 'name,email,role\n');
});

test('serves both forms and does not expose authentication or record mutation routes', async (t) => {
  const { baseUrl, readCsv } = await startTestServer(t);
  const page = await fetch(baseUrl);
  const html = await page.text();

  assert.equal(page.status, 200);
  assert.match(html, /id="registrationForm"/);
  assert.match(html, /id="feedbackForm"/);

  const [script, stylesheet] = await Promise.all([
    fetch(`${baseUrl}/app.js`),
    fetch(`${baseUrl}/styles.css`),
  ]);
  assert.equal(script.status, 200);
  assert.equal(stylesheet.status, 200);

  const outOfScopeRequests = [
    fetch(`${baseUrl}/api/login`, { method: 'POST' }),
    fetch(`${baseUrl}/api/registrations`, { method: 'DELETE' }),
    fetch(`${baseUrl}/api/feedback`, { method: 'PUT' }),
  ];
  const outOfScopeResponses = await Promise.all(outOfScopeRequests);
  assert.ok(outOfScopeResponses.every((response) => response.status >= 400));
  assert.equal(await readCsv('registrations.csv'), 'name,email,role\n');
  assert.equal(await readCsv('feedback.csv'), 'rating,comment\n');
});

test('confirms an accepted submission within the two-second target', async (t) => {
  const { baseUrl } = await startTestServer(t);
  const startedAt = performance.now();
  const response = await postJson(baseUrl, '/api/registrations', { name: 'Ada Lovelace' });
  const elapsedMilliseconds = performance.now() - startedAt;

  assert.equal(response.status, 201);
  assert.ok(
    elapsedMilliseconds < 2000,
    `Expected confirmation under 2,000 ms; got ${elapsedMilliseconds.toFixed(1)} ms`,
  );
});
