import { IncomingMessage, ServerResponse } from "http";
import crypto from "crypto";
import { tasks, columns, setTasks, Task } from "./db.js";

const getBody = (req: IncomingMessage): Promise<Record<string, unknown>> =>
  new Promise((resolve, reject) => {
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

export async function handleApi(
  req: IncomingMessage,
  res: ServerResponse,
  url: string,
  method: string | undefined
): Promise<boolean> {
  if (url.startsWith("/api/columns")) {
    if (method === "GET") {
      setTimeout(() => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(columns));
      }, 200);
      return true;
    }
    if (method === "POST") {
      try {
        const body = await getBody(req);
        const column = {
          id: `col-${crypto.randomUUID()}`,
          title: (body.title as string) || "New Column",
          textColorClass: "text-slate-600",
          bgColorClass: "bg-slate-200",
          order: columns.length,
        };
        columns.push(column);
        setTimeout(() => {
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(JSON.stringify(column));
        }, 300);
      } catch (e) {
        res.writeHead(400);
        res.end("Bad Request");
      }
      return true;
    }
  }

  if (url.startsWith("/api/tasks")) {
    if (method === "GET") {
      setTimeout(() => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(tasks));
      }, 300);
      return true;
    }

    if (method === "POST") {
      try {
        const body = await getBody(req);
        const task = { ...(body as unknown as Task), id: `task-${crypto.randomUUID()}` };
        tasks.push(task);
        setTimeout(() => {
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(JSON.stringify(task));
        }, 400);
      } catch (e) {
        res.writeHead(400);
        res.end("Bad Request");
      }
      return true;
    }

    if (method === "PATCH") {
      const id = url.split("/")[3];
      try {
        const body = await getBody(req);
        const taskIndex = tasks.findIndex((t) => t.id === id);
        if (taskIndex > -1) {
          tasks[taskIndex] = { ...tasks[taskIndex], ...(body as unknown as Partial<Task>) };
          setTimeout(() => {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(tasks[taskIndex]));
          }, 200);
        } else {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Task not found" }));
        }
      } catch (e) {
        res.writeHead(400);
        res.end("Bad Request");
      }
      return true;
    }

    if (method === "DELETE") {
      const id = url.split("/")[3];
      setTasks(tasks.filter((t) => t.id !== id));
      setTimeout(() => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true }));
      }, 200);
      return true;
    }
  }

  return false;
}
