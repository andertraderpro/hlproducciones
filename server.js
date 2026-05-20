const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const port = process.env.PORT || 3000;
const bookingsFile = path.join(root, "data", "bookings.json");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function ensureDataFile() {
  const dir = path.dirname(bookingsFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(bookingsFile)) fs.writeFileSync(bookingsFile, "[]");
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) request.destroy();
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

function sendJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function serveFile(response, urlPath) {
  const cleanPath = urlPath === "/" ? "/index.html" : decodeURIComponent(urlPath.split("?")[0]);
  const filePath = path.normalize(path.join(root, cleanPath));

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      fs.readFile(path.join(root, "404.html"), (notFoundError, notFound) => {
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        response.end(notFoundError ? "404" : notFound);
      });
      return;
    }

    const ext = path.extname(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=86400"
    });
    response.end(content);
  });
}

const server = http.createServer(async (request, response) => {
  ensureDataFile();

  if (request.url === "/api/bookings" && request.method === "GET") {
    const bookings = JSON.parse(fs.readFileSync(bookingsFile, "utf8"));
    sendJson(response, 200, { bookings });
    return;
  }

  if (request.url === "/api/bookings" && request.method === "POST") {
    try {
      const data = JSON.parse(await readBody(request));
      const required = ["clientName", "email", "phone", "service", "theme", "eventDate", "city", "attendees", "eventType", "budget"];
      const missing = required.filter((field) => !String(data[field] || "").trim());

      if (missing.length) {
        sendJson(response, 400, { message: "Faltan campos requeridos.", missing });
        return;
      }

      const bookings = JSON.parse(fs.readFileSync(bookingsFile, "utf8"));
      const booking = {
        id: `HL-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
        createdAt: new Date().toISOString(),
        status: "pending",
        ...data
      };
      bookings.unshift(booking);
      fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
      sendJson(response, 201, { booking });
    } catch {
      sendJson(response, 400, { message: "Solicitud invalida." });
    }
    return;
  }

  serveFile(response, request.url);
});

server.listen(port, () => {
  console.log(`HL PRODUCCIONES listo en http://localhost:${port}`);
});
