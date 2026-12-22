// DeepSeek Harness (DSH) host plugin entrypoint for Paper Explainer.
// Serves a locally built paper-explain dist/ offline when present and exposes
// /paper-explain/api/status so the client half can switch smoothly between the
// local build and GitHub Pages.

import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_CONFIG,
  PLUGIN_ID,
  ROUTE_PREFIX,
  STATUS_ROUTE,
  buildStatusPayload,
  checkConnection,
  formatStatusReport,
  getCacheControl,
  getMimeType,
  normalizeConfig,
  resolveDistDir,
  resolveSafeStaticPath,
} from "./core.js";

const pluginRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadSchemastery() {
  try {
    const req = createRequire(import.meta.url);
    const mod = req("@deepseek-ai/schemastery");
    return mod?.default ?? mod ?? null;
  } catch {
    return null;
  }
}

const z = loadSchemastery();

export const name = PLUGIN_ID;

export const Config = z
  ? z.object({
      source: z
        .union(["auto", "local", "remote"])
        .default(DEFAULT_CONFIG.source)
        .description("Default content source: 'auto' prefers local dist/ when present and falls back to GitHub Pages."),
      remoteUrl: z
        .string()
        .default(DEFAULT_CONFIG.remoteUrl)
        .description("Remote Paper Explainer URL used when local dist/ is unavailable or when 'remote' is selected."),
      distDir: z
        .string()
        .default(DEFAULT_CONFIG.distDir)
        .description("Optional absolute path to a built paper-explain dist/ directory (defaults to ../../dist or ~/paper-explain/dist)."),
    })
  : undefined;

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(body);
}

function sendText(res, statusCode, text) {
  res.writeHead(statusCode, {
    "content-type": "text/plain; charset=utf-8",
    "content-length": Buffer.byteLength(text),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(text);
}

function registerGuardedRoute(scope, webServer, route, handler) {
  return webServer.register({
    ...route,
    auth: "required",
    handler(req, res, peer) {
      if (!checkConnection(scope, req, peer)) {
        sendText(res, 403, "forbidden");
        return;
      }
      return handler(req, res);
    },
  });
}

function mountWebRoutes(ctx, config) {
  ctx.inject?.(["webServer"], (scope) => {
    const webServer = scope.webServer ?? scope.get?.("webServer");
    if (!webServer?.register) return;

    const handleStatus = (req, res) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405);
        res.end();
        return;
      }
      const distInfo = resolveDistDir(config, pluginRoot);
      const payload = buildStatusPayload(config, distInfo);
      if (req.method === "HEAD") {
        const body = JSON.stringify(payload);
        res.writeHead(200, {
          "content-type": "application/json; charset=utf-8",
          "content-length": Buffer.byteLength(body),
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
        });
        res.end();
        return;
      }
      sendJson(res, 200, payload);
    };

    const handleStatic = async (req, res) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405);
        res.end();
        return;
      }

      const distInfo = resolveDistDir(config, pluginRoot);
      if (!distInfo) {
        sendText(res, 404, "Local paper-explain dist/ build not found. Switch to Online (GitHub Pages) or run npm run build in paper-explain.");
        return;
      }

      let parsedUrl;
      try {
        parsedUrl = new URL(req.url || "/", "http://dsh.internal");
      } catch {
        sendText(res, 400, "bad request");
        return;
      }

      const resolution = resolveSafeStaticPath(distInfo.path, parsedUrl.pathname, ROUTE_PREFIX);
      if (resolution.action === "redirect") {
        res.writeHead(302, {
          location: `${resolution.location}${parsedUrl.search}`,
          "cache-control": "no-store",
        });
        res.end();
        return;
      }
      if (resolution.action === "bad_request") {
        sendText(res, 400, "bad request");
        return;
      }
      if (resolution.action === "forbidden") {
        sendText(res, 403, "forbidden");
        return;
      }
      if (resolution.action === "not_found") {
        res.writeHead(404, { "cache-control": "no-store" });
        res.end();
        return;
      }

      const mimeType = getMimeType(resolution.filePath);
      const headers = {
        "content-type": mimeType,
        "content-length": resolution.size,
        "cache-control": getCacheControl(resolution.relativePath),
        "x-content-type-options": "nosniff",
      };
      if (mimeType.startsWith("text/html")) {
        headers["referrer-policy"] = "no-referrer";
      }

      if (req.method === "HEAD") {
        res.writeHead(200, headers);
        res.end();
        return;
      }

      try {
        const bytes = await readFile(resolution.filePath);
        headers["content-length"] = bytes.byteLength;
        res.writeHead(200, headers);
        res.end(bytes);
      } catch (err) {
        if (err?.code === "ENOENT") {
          res.writeHead(404, { "cache-control": "no-store" });
          res.end();
          return;
        }
        sendText(res, 500, "failed to read static asset");
      }
    };

    const registerRoutes = () => {
      const disposers = [];
      try {
        disposers.push(
          registerGuardedRoute(scope, webServer, { kind: "exact", path: STATUS_ROUTE }, handleStatus),
        );
      } catch (err) {
        scope.get?.("logger")?.warn?.(`${PLUGIN_ID}: failed to register ${STATUS_ROUTE}: ${String(err)}`);
      }
      try {
        disposers.push(
          registerGuardedRoute(scope, webServer, { kind: "prefix", path: ROUTE_PREFIX }, handleStatic),
        );
      } catch (err) {
        scope.get?.("logger")?.warn?.(`${PLUGIN_ID}: failed to register ${ROUTE_PREFIX}: ${String(err)}`);
      }
      return () => {
        for (const off of disposers) {
          try {
            off?.();
          } catch {
            // Ignore cleanup errors during teardown.
          }
        }
      };
    };

    if (typeof scope.effect === "function") {
      scope.effect(registerRoutes, `${PLUGIN_ID}:routes`);
    } else {
      registerRoutes();
    }
  });
}

export function apply(ctx, rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  mountWebRoutes(ctx, config);

  ctx.inject?.(["commands"], (scope) => {
    scope.commands.register({
      definitionId: PLUGIN_ID,
      name: "paper-explain",
      description: "Inspect Paper Explainer DSH plugin status (local dist/ availability and GitHub Pages URL)",
      handler: () => {
        const distInfo = resolveDistDir(config, pluginRoot);
        const status = buildStatusPayload(config, distInfo);
        return {
          kind: "success",
          text: formatStatusReport(status),
        };
      },
    });
  });
}
