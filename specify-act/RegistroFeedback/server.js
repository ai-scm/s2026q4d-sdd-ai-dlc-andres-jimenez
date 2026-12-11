import express from 'express';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const writeQueues = new Map();
const csvFiles = [
  { name: 'registrations.csv', header: 'name,email,role' },
  { name: 'feedback.csv', header: 'rating,comment' },
];

function enqueueFileOperation(filePath, operation) {
  const previous = writeQueues.get(filePath) ?? Promise.resolve();
  const current = previous.then(operation);
  writeQueues.set(filePath, current.then(() => undefined, () => undefined));
  return current;
}

function serializeCsvField(value) {
  const field = String(value ?? '');
  return /[",\r\n]/.test(field) ? `"${field.replaceAll('"', '""')}"` : field;
}

function createCsvStore(dataDirectory) {
  const files = Object.fromEntries(
    csvFiles.map(({ name, header }) => [
      name,
      { path: path.join(dataDirectory, name), header },
    ]),
  );

  const initialize = Promise.all(
    Object.values(files).map(async ({ path: filePath, header }) => {
      await mkdir(path.dirname(filePath), { recursive: true });

      return enqueueFileOperation(filePath, async () => {
        let content;
        try {
          content = await readFile(filePath, 'utf8');
        } catch (error) {
          if (error.code !== 'ENOENT') {
            throw error;
          }

          await appendFile(filePath, `${header}\n`, 'utf8');
          return;
        }

        if (content.length === 0) {
          await appendFile(filePath, `${header}\n`, 'utf8');
          return;
        }

        const firstLine = content.split(/\r?\n/, 1)[0];
        if (firstLine !== header) {
          throw new Error(`Unexpected CSV header in ${path.basename(filePath)}`);
        }
      });
    }),
  );
  initialize.catch((error) => {
    console.error('CSV storage initialization failed:', error);
  });

  async function append(file, values) {
    await initialize;
    const row = values.map(serializeCsvField).join(',');
    return enqueueFileOperation(file.path, () => appendFile(file.path, `${row}\n`, 'utf8'));
  }

  return {
    ready: initialize,
    appendRegistration: (registration) =>
      append(files['registrations.csv'], [
        registration.name,
        registration.email,
        registration.role,
      ]),
    appendFeedback: (feedback) =>
      append(files['feedback.csv'], [feedback.rating, feedback.comment]),
  };
}

export function createApp(dataDirectory = path.join(currentDirectory, 'data')) {
  const app = express();
  const csvStore = createCsvStore(dataDirectory);

  app.use(express.json());
  app.use(express.static(path.join(currentDirectory, 'public')));

  app.locals.csvStore = csvStore;
  app.locals.storageReady = csvStore.ready;

  app.post('/api/registrations', async (request, response) => {
    const body = request.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return response.status(400).json({ error: 'Registration must be a JSON object' });
    }

    if (typeof body.name !== 'string' || body.name.trim().length === 0) {
      return response.status(400).json({ error: 'Name is required' });
    }

    const name = body.name.trim();
    const email = body.email === undefined ? '' : body.email;
    if (typeof email !== 'string') {
      return response.status(400).json({ error: 'Email must be a string' });
    }
    const normalizedEmail = email.trim();
    if (normalizedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(normalizedEmail)) {
      return response.status(400).json({ error: 'Email must be a valid email address' });
    }

    const role = body.role === undefined ? '' : body.role;
    if (typeof role !== 'string') {
      return response.status(400).json({ error: 'Role must be a string' });
    }
    const normalizedRole = role.trim();
    if (
      normalizedRole &&
      !['Participant', 'Instructor', 'Organizer', 'Other'].includes(normalizedRole)
    ) {
      return response.status(400).json({ error: 'Role must be a supported option' });
    }

    try {
      await csvStore.appendRegistration({ name, email: normalizedEmail, role: normalizedRole });
      return response.status(201).json({ message: 'Registration accepted' });
    } catch (error) {
      console.error('Unable to append registration CSV row:', error);
      return response.status(500).json({ error: 'Unable to save registration' });
    }
  });

  app.post('/api/feedback', async (request, response) => {
    const body = request.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return response.status(400).json({ error: 'Feedback must be a JSON object' });
    }

    if (Object.keys(body).some((key) => !['rating', 'comment'].includes(key))) {
      return response.status(400).json({ error: 'Feedback accepts only rating and comment' });
    }

    if (!Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) {
      return response.status(400).json({ error: 'Rating must be a whole number from 1 to 5' });
    }

    const comment = body.comment === undefined ? '' : body.comment;
    if (typeof comment !== 'string') {
      return response.status(400).json({ error: 'Comment must be a string' });
    }
    if ([...comment].length > 1000) {
      return response.status(400).json({ error: 'Comment must not exceed 1,000 characters' });
    }

    try {
      await csvStore.appendFeedback({ rating: body.rating, comment });
      return response.status(201).json({ message: 'Feedback accepted' });
    } catch (error) {
      console.error('Unable to append feedback CSV row:', error);
      return response.status(500).json({ error: 'Unable to save feedback' });
    }
  });

  app.use((error, request, response, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
      return response.status(400).json({ error: 'Request body must contain valid JSON' });
    }

    console.error('Unhandled request error:', error);
    return response.status(500).json({ error: 'Unable to process request' });
  });

  return app;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const app = createApp();
  app.listen(3000, () => {
    console.log('Workshop registration app listening on http://localhost:3000');
  });
}
