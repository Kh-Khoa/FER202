import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { transformSync } from '@babel/core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function compileSrcFile(filePath) {
  const src = fs.readFileSync(filePath, 'utf-8');
  const ext = path.extname(filePath).toLowerCase();

  // Transpile .js and .jsx files using Babel (JSX support)
  if (ext === '.js' || ext === '.jsx') {
    const result = transformSync(src, {
      presets: [['@babel/preset-react', { runtime: 'automatic' }]],
      filename: filePath,
      sourceType: 'module',
    });
    return result.code;
  }

  // Convert CSS imports into style-injector JS modules
  if (ext === '.css') {
    const escaped = JSON.stringify(src);
    return `
const __style = document.createElement('style');
__style.textContent = ${escaped};
document.head.appendChild(__style);
export default ${escaped};
`.trim();
  }

  return src;
}

const server = http.createServer((req, res) => {
  const decodedUrl = decodeURIComponent(req.url).split('?')[0];
  let filePath = path.join(__dirname, decodedUrl === '/' ? 'index.html' : decodedUrl);

  const tryExtensions = [filePath, filePath + '.js', filePath + '.jsx'];

  let resolvedPath = null;
  for (const candidate of tryExtensions) {
    try {
      const stat = fs.statSync(candidate);
      if (stat.isFile()) {
        resolvedPath = candidate;
        break;
      }
      if (stat.isDirectory()) {
        const indexPath = path.join(candidate, 'index.html');
        if (fs.existsSync(indexPath)) {
          resolvedPath = indexPath;
          break;
        }
      }
    } catch (_) {}
  }

  if (!resolvedPath) {
    console.log(`404: ${req.url}`);
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
    return;
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const isSrcFile = resolvedPath.includes(path.sep + 'src' + path.sep);

  try {
    // Compile src JS/JSX/CSS files; serve everything else as-is
    if (isSrcFile && (ext === '.js' || ext === '.jsx' || ext === '.css')) {
      const compiled = compileSrcFile(resolvedPath);
      console.log(`200 (compiled): ${req.url}`);
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(compiled);
    } else {
      const content = fs.readFileSync(resolvedPath);
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      console.log(`200: ${req.url}`);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  } catch (err) {
    console.error(`500: ${req.url}`, err.message);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end(`500 Error: ${err.message}`);
  }
});

server.listen(PORT, () => {
  console.log(`\nServer running at http://localhost:${PORT}\n`);
});
