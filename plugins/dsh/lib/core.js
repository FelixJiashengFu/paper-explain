// Pure, zero-dependency core helpers for dsh-paper-explain.

import { existsSync, realpathSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export const PLUGIN_ID = "dsh-paper-explain";
export const PLUGIN_VERSION = "0.1.0";
export const ROUTE_PREFIX = "/paper-explain";
export const STATUS_ROUTE = "/paper-explain/api/status";
export const DEFAULT_REMOTE_URL = "https://felixjiashengfu.github.io/paper-explain/";

export const DEFAULT_CONFIG = Object.freeze({
  source: "auto",
  remoteUrl: DEFAULT_REMOTE_URL,
  distDir: "",
});

const VALID_SOURCES = new Set(["auto", "local", "remote"]);

const MIME_TYPES = Object.freeze({
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".cjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".wasm": "application/wasm",
  ".map": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
});

export function sanitizeRemoteUrl(value) {
  if (typeof value !== "string") return DEFAULT_REMOTE_URL;
  const trimmed = value.trim();
  if (!trimmed) return DEFAULT_REMOTE_URL;
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return DEFAULT_REMOTE_URL;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return DEFAULT_REMOTE_URL;
  }
  parsed.hash = "";
  parsed.search = "";
  if (!parsed.pathname.endsWith("/")) {
    parsed.pathname += "/";
  }
  return parsed.href;
}

export function normalizeConfig(raw = {}) {
  const obj = raw && typeof raw === "object" ? raw : {};
  const source = typeof obj.source === "string" && VALID_SOURCES.has(obj.source)
    ? obj.source
    : DEFAULT_CONFIG.source;
  const distDir = typeof obj.distDir === "string" ? obj.distDir.trim() : "";
  return {
    source,
    remoteUrl: sanitizeRemoteUrl(obj.remoteUrl),
    distDir,
  };
}

function inspectDistCandidate(candidateDir) {
  if (!candidateDir) return null;
  const resolved = path.resolve(candidateDir);
  const indexPath = path.join(resolved, "index.html");
  try {
    if (!existsSync(indexPath)) return null;
    const stat = statSync(indexPath);
    if (!stat.isFile()) return null;
    return {
      path: resolved,
      realPath: realpathSync(resolved),
      builtAt: stat.mtime.toISOString(),
    };
  } catch {
    return null;
  }
}

export function resolveDistDir(config, pluginRoot, homeDir = os.homedir()) {
  const candidates = [];
  if (config.distDir) {
    candidates.push(config.distDir);
  } else {
    if (pluginRoot) {
      candidates.push(path.join(pluginRoot, "..", "..", "dist"));
    }
    if (homeDir) {
      candidates.push(path.join(homeDir, "paper-explain", "dist"));
    }
  }
  for (const candidate of candidates) {
    const info = inspectDistCandidate(candidate);
    if (info) return info;
  }
  return null;
}

export function resolveEffectiveMode(config, distInfo) {
  if (config.source === "remote") return "remote";
  if (config.source === "local") return distInfo ? "local" : "remote";
  return distInfo ? "local" : "remote";
}

export function buildStatusPayload(config, distInfo) {
  const defaultSource = resolveEffectiveMode(config, distInfo);
  return {
    ok: true,
    version: PLUGIN_VERSION,
    configuredSource: config.source,
    defaultSource,
    localAvailable: Boolean(distInfo),
    localDistDir: distInfo ? distInfo.path : null,
    localBuiltAt: distInfo ? distInfo.builtAt : null,
    remoteUrl: config.remoteUrl,
  };
}

export function getMimeType(filePath) {
  const ext = path.extname(String(filePath || "")).toLowerCase();
  return MIME_TYPES[ext] ?? "application/octet-stream";
}

export function getCacheControl(relativePosixPath) {
  const norm = String(relativePosixPath || "").replace(/^\/+/, "");
  if (!norm || norm === "index.html" || norm.toLowerCase().endsWith(".html")) {
    return "no-cache";
  }
  if (norm.startsWith("assets/")) {
    return "public, max-age=31536000, immutable";
  }
  return "public, max-age=300";
}

function isWithinDir(rootRealPath, targetPath) {
  const rel = path.relative(rootRealPath, targetPath);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

export function resolveSafeStaticPath(distDir, reqPathname, prefix = ROUTE_PREFIX) {
  if (typeof reqPathname !== "string") {
    return { action: "bad_request" };
  }
  if (reqPathname === prefix) {
    return { action: "redirect", location: `${path.posix.basename(prefix)}/` };
  }
  if (!reqPathname.startsWith(`${prefix}/`)) {
    return { action: "not_found" };
  }

  let decoded;
  try {
    decoded = decodeURIComponent(reqPathname.slice(prefix.length + 1));
  } catch {
    return { action: "bad_request" };
  }

  if (decoded.includes("\0") || decoded.includes("\\")) {
    return { action: "forbidden" };
  }

  const relativePath = decoded === "" ? "index.html" : decoded;
  if (relativePath.endsWith("/")) {
    return { action: "not_found" };
  }

  const rootReal = realpathSync(distDir);
  const candidate = path.resolve(rootReal, relativePath);
  if (!isWithinDir(rootReal, candidate)) {
    return { action: "forbidden" };
  }

  let stat;
  try {
    stat = statSync(candidate);
  } catch {
    return { action: "not_found" };
  }
  if (!stat.isFile()) {
    return { action: "not_found" };
  }

  let targetReal;
  try {
    targetReal = realpathSync(candidate);
  } catch {
    return { action: "not_found" };
  }
  if (!isWithinDir(rootReal, targetReal)) {
    return { action: "forbidden" };
  }

  const relPosix = path.relative(rootReal, targetReal).split(path.sep).join("/");
  return {
    action: "file",
    filePath: targetReal,
    relativePath: relPosix,
    size: stat.size,
  };
}

export function isLiveOwner(peer) {
  return peer?.principal?.kind === "owner" && peer.signal?.aborted !== true;
}

export function checkConnection(scope, req, peer) {
  // DSH 0.3 authenticates before dispatch and supplies `peer`. Calling
  // admit() again without injecting `connection.authentication` throws.
  if (peer !== undefined) return isLiveOwner(peer);

  // DSH 0.2 supplies only (req, res). Fail closed if no verifier is present.
  const conn = scope?.get?.("connection");
  if (typeof conn?.admit === "function") {
    const admission = conn.admit(req);
    return admission?.rejection === undefined && isLiveOwner(admission?.peer);
  }
  return typeof conn?.requestRejection === "function" && conn.requestRejection(req) === undefined;
}

export function formatStatusReport(status) {
  const lines = [
    `Paper Explainer DSH Plugin v${status.version}`,
    `- configured source: ${status.configuredSource}`,
    `- active default:    ${status.defaultSource}`,
    `- local dist/:       ${status.localAvailable ? `available (${status.localDistDir})` : "not found (using remote GitHub Pages)"}`,
  ];
  if (status.localBuiltAt) {
    lines.push(`- local built at:    ${status.localBuiltAt}`);
  }
  lines.push(`- remote URL:        ${status.remoteUrl}`);
  return lines.join("\n");
}
