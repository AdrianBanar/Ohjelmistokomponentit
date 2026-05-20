const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 3000);


const VARASTOT = {
  autovarasto: path.join(__dirname, "tietovarasto.json"),
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

function sendText(res, status, text) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(text);
}

function sendFile(res, filePath, contentType) {
  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, {
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
    });
    res.end(content);
  } catch (e) {
    sendText(res, 404, "File not found");
  }
}

const server = http.createServer((req, res) => {
  if (!req.url) return sendText(res, 400, "Bad request");
  if (req.method === "OPTIONS") return sendText(res, 200, "OK");
  if (req.method !== "GET") return sendText(res, 405, "Method not allowed");

  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean);


  if (parts.length === 1 && VARASTOT[parts[0]]) {
    const file = VARASTOT[parts[0]];
    try {
      const raw = fs.readFileSync(file, "utf8");
      const json = JSON.parse(raw);
      return sendJson(res, 200, json);
    } catch (e) {
      return sendJson(res, 500, {
        error: "Varaston lukeminen epäonnistui",
        detail: e instanceof Error ? e.message : String(e),
      });
    }
  }

  // Serve static files
  const filePath = path.join(__dirname, url.pathname);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    let contentType = "text/plain";
    switch (ext) {
      case ".html":
        contentType = "text/html; charset=utf-8";
        break;
      case ".css":
        contentType = "text/css; charset=utf-8";
        break;
      case ".js":
        contentType = "application/javascript; charset=utf-8";
        break;
      case ".json":
        contentType = "application/json; charset=utf-8";
        break;
    }
    return sendFile(res, filePath, contentType);
  }

  if (url.pathname === "/") {
    return sendJson(res, 200, {
      palvelin: "datapalvelin",
      varastot: Object.keys(VARASTOT),
      esimerkki: `http://localhost:${PORT}/autovarasto`,
    });
  }

  return sendJson(res, 404, { error: "Not found" });
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Datapalvelin käynnissä: http://localhost:${PORT}`);
  // eslint-disable-next-line no-console
  console.log(`Tietovarasto: http://localhost:${PORT}/autovarasto`);
});

