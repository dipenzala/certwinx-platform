import http from "node:http";
import fs from "node:fs";
import path from "node:path";
let handler;
try {
  handler = (await import("./api/contact.js")).default;
} catch (e) {
  if (e.code !== "ERR_MODULE_NOT_FOUND") throw e;
}
http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost").pathname;
    if (url === "/api/contact") {
      if (!handler) {
        res.writeHead(503);
        return res.end();
      }
      let data = "";
      for await (let c of req.setEncoding("utf8")) {
        data += c;
        if (data.length > 14000) {
          res.writeHead(413);
          res.end();
          return;
        }
      }
      req.body = data;
      res.status = (c) => {
        res.statusCode = c;
        return res;
      };
      res.json = (v) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(v));
      };
      return handler(req, res);
    }
    let file = path.resolve("dist", "." + url);
    if (
      !file.startsWith(path.resolve("dist") + path.sep) &&
      file !== path.resolve("dist")
    )
      return res.end();
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory())
      file = path.join(file, "index.html");
    if (!fs.existsSync(file)) {
      file = "dist/404.html";
      res.statusCode = 404;
    }
    res.setHeader(
      "Content-Type",
      {
        ".html": "text/html; charset=utf-8",
        ".js": "text/javascript",
        ".css": "text/css",
        ".svg": "image/svg+xml",
        ".xml": "application/xml",
        ".webp": "image/webp",
        ".png": "image/png",
        ".woff2": "font/woff2",
      }[path.extname(file)] || "application/octet-stream",
    );
    fs.createReadStream(file).pipe(res);
  })
  .listen(process.env.PORT || 8126, "127.0.0.1", () =>
    console.log("Open http://127.0.0.1:" + (process.env.PORT || 8126)),
  );
