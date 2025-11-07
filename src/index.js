const http = require('http');
const { URL } = require('url');
const readUsers = require('./modules/users');

const HOST = '127.0.0.1';
const PORT = process.env.PORT || 3003;

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${HOST}:${PORT}`);
  const params = urlObj.searchParams;

  if ([...params.keys()].length === 0) {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Hello, World!');
    return;
  }

  if (params.has('hello')) {
    const name = params.get('hello');
    if (name) {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Hello, ${name}.`);
    } else {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Enter a name');
    }
    return;
  }

  if (params.has('users')) {
    readUsers((err, users) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Error reading users file');
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(users));
      }
    });
    return;
  }

  res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('');
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}/`);
});
