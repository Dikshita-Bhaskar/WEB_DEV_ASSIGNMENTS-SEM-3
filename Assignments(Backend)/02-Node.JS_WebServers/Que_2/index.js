const http = require("http");
const server = http.createServer((req, res) => {
  console.log("URL:", req.url);
  console.log("Method:", req.method);

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Welcome to my server");
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});