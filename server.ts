import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  // In-memory mock database
  let tasks = [
    {
      id: "t1",
      columnId: "todo",
      title: "Implement Auth0 integration for mobile login flow",
      priority: "HIGH",
      assignees: ["https://ui-avatars.com/api/?name=Alex&background=random"],
      order: 0,
    },
    {
      id: "t2",
      columnId: "todo",
      title: "Design system audit: Neutral color palette consistency",
      priority: "MEDIUM",
      order: 1,
    },
    {
      id: "t3",
      columnId: "in-progress",
      title: "Refactor Analytics dashboard SQL queries",
      priority: "URGENT",
      assignees: [
        "https://ui-avatars.com/api/?name=Sam&background=random",
        "https://ui-avatars.com/api/?name=Jordan&background=random",
      ],
      order: 0,
    },
    {
      id: "t4",
      columnId: "review",
      title: "API Documentation for v2.0 endpoint updates",
      priority: "LOW",
      assignees: ["https://ui-avatars.com/api/?name=Taylor&background=random"],
      order: 0,
    },
    {
      id: "t5",
      columnId: "done",
      title: "Fix responsive layout bugs in footer",
      priority: "COMPLETE",
      assignees: ["https://ui-avatars.com/api/?name=Morgan&background=random"],
      order: 0,
    },
  ];

  const columns = [
    {
      id: "todo",
      title: "To Do",
      textColorClass: "text-slate-600",
      bgColorClass: "bg-slate-200",
      order: 0,
    },
    {
      id: "in-progress",
      title: "In Progress",
      textColorClass: "text-blue-600",
      bgColorClass: "bg-blue-100",
      order: 1,
    },
    {
      id: "review",
      title: "Review",
      textColorClass: "text-purple-600",
      bgColorClass: "bg-purple-100",
      order: 2,
    },
    {
      id: "done",
      title: "Done",
      textColorClass: "text-emerald-600",
      bgColorClass: "bg-emerald-100",
      order: 3,
    },
  ];

  let vite: any;
  if (process.env.NODE_ENV !== "production") {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
  }

  const server = http.createServer((req, res) => {
    const url = req.url || "/";
    const method = req.method;

    const getBody = () =>
      new Promise<any>((resolve, reject) => {
        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });
        req.on("end", () => {
          try {
            resolve(body ? JSON.parse(body) : {});
          } catch (e) {
            reject(e);
          }
        });
      });

    if (url.startsWith("/api/columns")) {
      if (method === "GET") {
        setTimeout(() => {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(columns));
        }, 200);
        return;
      }
      if (method === "POST") {
        getBody().then((body) => {
          const column = {
            id: `col-${crypto.randomUUID()}`,
            title: body.title || "New Column",
            textColorClass: "text-slate-600",
            bgColorClass: "bg-slate-200",
            order: columns.length,
          };
          columns.push(column);
          setTimeout(() => {
            res.writeHead(201, { "Content-Type": "application/json" });
            res.end(JSON.stringify(column));
          }, 300);
        });
        return;
      }
    }

    if (url.startsWith("/api/tasks")) {
      if (method === "GET") {
        setTimeout(() => {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(tasks));
        }, 300);
        return;
      }

      if (method === "POST") {
        getBody().then((body) => {
          const task = { ...body, id: `task-${crypto.randomUUID()}` };
          tasks.push(task);
          setTimeout(() => {
            res.writeHead(201, { "Content-Type": "application/json" });
            res.end(JSON.stringify(task));
          }, 400);
        });
        return;
      }

      if (method === "PATCH") {
        const id = url.split("/")[3];
        getBody().then((body) => {
          const taskIndex = tasks.findIndex((t) => t.id === id);
          if (taskIndex > -1) {
            tasks[taskIndex] = { ...tasks[taskIndex], ...body };
            setTimeout(() => {
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(JSON.stringify(tasks[taskIndex]));
            }, 200);
          } else {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Task not found" }));
          }
        });
        return;
      }

      if (method === "DELETE") {
        const id = url.split("/")[3];
        tasks = tasks.filter((t) => t.id !== id);
        setTimeout(() => {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: true }));
        }, 200);
        return;
      }
    }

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
