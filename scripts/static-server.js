// Minimal, dependency-free static file + demo JSON API server used only to give the example
// tests something real to run against (see playwright.config.ts `webServer`). Not part of the
// framework's production/CI target - when adopting this framework, point BASE_URL/API_BASE_URL
// at the real application and API instead, and delete this file.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', 'public');
const PORT = Number(process.env.STATIC_SERVER_PORT) || 4321;

const CONTENT_TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

// In-memory store standing in for a real backend's database, used by utils/seeded-item-api.helper.ts
// to demonstrate API-seeded setup/teardown. Cleared whenever the server restarts.
const seedItems = new Map();

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function handleApi(req, res, pathname) {
  // POST /api/seed-items { name } -> { id, name }
  if (pathname === '/api/seed-items' && req.method === 'POST') {
    const { name } = await readJsonBody(req);
    const id = crypto.randomUUID();
    const item = { id, name: name ?? 'Untitled' };
    seedItems.set(id, item);
    sendJson(res, 201, item);
    return;
  }

  // GET/DELETE /api/seed-items/:id
  const match = pathname.match(/^\/api\/seed-items\/([^/]+)$/);
  if (match) {
    const id = match[1];
    if (req.method === 'GET') {
      const item = seedItems.get(id);
      if (!item) {
        sendJson(res, 404, { error: 'Not found' });
        return;
      }
      sendJson(res, 200, item);
      return;
    }
    if (req.method === 'DELETE') {
      seedItems.delete(id);
      res.writeHead(204);
      res.end();
      return;
    }
  }

  sendJson(res, 404, { error: 'Not found' });
}

function handleStatic(req, res, pathname) {
  let filePath = path.join(ROOT, decodeURIComponent(pathname));
  if (filePath.endsWith(path.sep) || fs.existsSync(filePath) === false) {
    filePath = path.join(filePath, 'index.html');
  } else if (fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': CONTENT_TYPES[ext] || 'text/plain' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const pathname = req.url.split('?')[0];
  if (pathname.startsWith('/api/')) {
    handleApi(req, res, pathname).catch(() => sendJson(res, 400, { error: 'Bad request' }));
    return;
  }
  handleStatic(req, res, pathname);
});

server.listen(PORT, () => {
  console.log(`Static server listening on http://localhost:${PORT}`);
});
