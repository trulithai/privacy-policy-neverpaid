const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT || 3000);
const htmlPath = path.join(__dirname, 'privacy-policy.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function send(res, statusCode, body, contentType = 'text/plain; charset=utf-8') {
  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, 'Method Not Allowed');
  }

  if (pathname === '/' || pathname === '/privacy' || pathname === '/privacy-policy') {
    return send(res, 200, html, 'text/html; charset=utf-8');
  }

  if (pathname === '/healthz') {
    return send(res, 200, 'ok');
  }

  return send(res, 404, 'Not Found');
});

server.listen(port, () => {
  console.log(`EverPaid privacy policy service listening on port ${port}`);
});
