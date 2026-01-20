import fastify from "fastify";
import path from "node:path";
import cors from "@fastify/cors";
import autoload from "@fastify/autoload";
import log from "consola";
import ck from "chalk";
import "#settings/env.js";
import { errorHandler } from "#functions/error.js";

const app = fastify();
app.setErrorHandler(errorHandler)

await app.register(cors, { origin: true });

await app.register(autoload, {
  dir: path.join(import.meta.dirname, "routes"),
  routeParams: true,
});

app.addHook("onRoute", ({ method, url }) => {
  if (method === "HEAD" || method === "OPTIONS") return;
  log.success(`${ck.yellow(method)} ${ck.blue(url)}`);
});

const port = process.env.PORT || 3000;

await app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  log.error(err);
  process.exit(1);
});
log.success(ck.green(`🚀 Server running on http://localhost:${port}`));
