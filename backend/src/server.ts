import express from "express";

import apiRouter from "./api/routes/router.js";
import { config } from "./config.js";
import { errorHandler } from "./errors/handler.js";

const HOST = "127.0.0.1";

const app = express();

app.use("/api", apiRouter);
app.use(errorHandler);

const main = () => {
  const server = app.listen(config.port, HOST, () => {
    console.log(`✅ API listening on http://${HOST}:${config.port}`);
  });

  const shutdown = (signal: string) => {
    console.log(`${signal} received, shutting down...`);
    server.close(() => process.exit(0));
  };
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

main();
