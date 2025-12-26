const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.end('Hello, LUbemart is done with Docker!\n');
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
