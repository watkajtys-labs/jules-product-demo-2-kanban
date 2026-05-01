import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer, ViteDevServer } from "vite";
import { handleApi } from "./server/api.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  let vite: ViteDevServer | undefined;
  if (process.env.NODE_ENV !== "production") {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
  }

  const server = http.createServer(async (req, res) => {
    const url = req.url || "/";
    const method = req.method;

    const handled = await handleApi(req, res, url, method);
    if (handled) return;

    if (process.env.NODE_ENV !== "production" && vite) {
      vite.middlewares(req, res);
    } else {
      const distPath = path.join(process.cwd(), "dist");
      let filePath = path.join(distPath, url === "/" ? "index.html" : url);

      // Directory traversal protection
      const resolvedPath = path.resolve(filePath);
      const resolvedDistPath = path.resolve(distPath);

      if (!resolvedPath.startsWith(resolvedDistPath)) {
        res.writeHead(403, { "Content-Type": "text/plain" });
        res.end("403 Forbidden");
        return;
      }

      fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
          filePath = path.join(distPath, "index.html");
        }

        const extname = path.extname(filePath);
        let contentType = "text/html";
        switch (extname) {
          case ".js":
            contentType = "text/javascript";
            break;
          case ".css":
            contentType = "text/css";
            break;
          case ".json":
            contentType = "application/json";
            break;
          case ".png":
            contentType = "image/png";
            break;
          case ".jpg":
            contentType = "image/jpeg";
            break;
          case ".svg":
            contentType = "image/svg+xml";
            break;
        }

        fs.readFile(filePath, (err, content) => {
          if (err) {
            res.writeHead(500);
            res.end("Server Error");
          } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content, "utf-8");
          }
        });
      });
    }
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
