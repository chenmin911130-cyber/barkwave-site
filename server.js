const http = require("http");
const path = require("path");
const handler = require("serve-handler");

const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, "editable");

const server = http.createServer((request, response) =>
  handler(request, response, {
    public: publicDir,
    cleanUrls: true,
  })
);

server.listen(port, "0.0.0.0", () => {
  console.log(`Barkwave listening on http://0.0.0.0:${port}`);
});
