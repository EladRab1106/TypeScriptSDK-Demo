import express from "express";
import { hookExpress, login } from "@aztm/sdk";
import { demoUsers, libraryPath, meshConfig, meshHttp } from "../shared/config.js";

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw.length > 0 ? JSON.parse(raw) : null;
}

async function main() {
  const auth = await login(
    demoUsers.server.identity,
    demoUsers.server.password,
    {
      ...meshConfig,
      libraryPath,
    },
  );

  await auth.session.subscribe(meshHttp.topic);

  const app = express();

  app.get("/demo/health", (_req, res) => {
    res.status(200).json({
      ok: true,
      source: "server",
      identity: auth.identity,
    });
  });

  app.post("/demo/echo", async (req, res) => {
    const body = await readJsonBody(req);
    res.status(200).json({
      ok: true,
      source: "server",
      identity: auth.identity,
      received: body,
    });
  });

  const meshHandle = hookExpress(app, auth.session, {
    topic: meshHttp.topic,
  });

  console.log("AZTM server demo is ready");
  console.log(`identity: ${auth.identity}`);
  console.log(`topic: ${meshHttp.topic}`);
  console.log("routes:");
  console.log("  GET  /demo/health");
  console.log("  POST /demo/echo");

  const shutdown = async () => {
    meshHandle.dispose();
    await auth.logout();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((error) => {
  console.error("Server demo failed:", error);
  process.exit(1);
});
