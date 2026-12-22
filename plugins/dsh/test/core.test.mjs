import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import {
  DEFAULT_REMOTE_URL,
  ROUTE_PREFIX,
  buildStatusPayload,
  checkConnection,
  formatStatusReport,
  getCacheControl,
  getMimeType,
  normalizeConfig,
  resolveDistDir,
  resolveEffectiveMode,
  resolveSafeStaticPath,
  sanitizeRemoteUrl,
} from "../lib/core.js";

function withTempDir(fn) {
  const dir = mkdtempSync(path.join(os.tmpdir(), "dsh-pe-test-"));
  try {
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("config normalization & remote URL safety", () => {
  it("defaults to auto source and GitHub Pages URL", () => {
    const cfg = normalizeConfig({});
    assert.equal(cfg.source, "auto");
    assert.equal(cfg.remoteUrl, DEFAULT_REMOTE_URL);
    assert.equal(cfg.distDir, "");
  });

  it("rejects non-http(s) URLs and malformed values", () => {
    assert.equal(sanitizeRemoteUrl("javascript:alert(1)"), DEFAULT_REMOTE_URL);
    assert.equal(sanitizeRemoteUrl("data:text/html,<p>hi</p>"), DEFAULT_REMOTE_URL);
    assert.equal(sanitizeRemoteUrl("not a url"), DEFAULT_REMOTE_URL);
    assert.equal(
      sanitizeRemoteUrl("https://example.com/papers#foo?bar=1"),
      "https://example.com/papers/",
    );
  });

  it("rejects unknown source values", () => {
    const cfg = normalizeConfig({ source: "ftp", distDir: "  /tmp/x  " });
    assert.equal(cfg.source, "auto");
    assert.equal(cfg.distDir, "/tmp/x");
  });
});

describe("dist directory discovery & effective mode", () => {
  it("prefers explicit distDir, then sibling ../../dist, then homeDir/paper-explain/dist", () => {
    withTempDir((tmp) => {
      const explicitDist = path.join(tmp, "explicit");
      const repoRoot = path.join(tmp, "repo");
      const pluginRoot = path.join(repoRoot, "plugins", "dsh");
      const siblingDist = path.join(repoRoot, "dist");
      const homeDir = path.join(tmp, "home");
      const homeDist = path.join(homeDir, "paper-explain", "dist");

      for (const d of [explicitDist, siblingDist, homeDist]) {
        mkdirSync(d, { recursive: true });
        writeFileSync(path.join(d, "index.html"), "<!doctype html><title>ok</title>");
      }
      mkdirSync(pluginRoot, { recursive: true });

      assert.equal(
        resolveDistDir(normalizeConfig({ distDir: explicitDist }), pluginRoot, homeDir)?.path,
        path.resolve(explicitDist),
      );
      assert.equal(
        resolveDistDir(normalizeConfig({}), pluginRoot, homeDir)?.path,
        path.resolve(siblingDist),
      );

      rmSync(siblingDist, { recursive: true, force: true });
      assert.equal(
        resolveDistDir(normalizeConfig({}), pluginRoot, homeDir)?.path,
        path.resolve(homeDist),
      );

      rmSync(homeDist, { recursive: true, force: true });
      assert.equal(resolveDistDir(normalizeConfig({}), pluginRoot, homeDir), null);
    });
  });

  it("resolves effective mode cleanly", () => {
    const fakeDist = { path: "/tmp/dist", realPath: "/tmp/dist", builtAt: "2026-12-22T00:00:00.000Z" };
    assert.equal(resolveEffectiveMode(normalizeConfig({ source: "auto" }), fakeDist), "local");
    assert.equal(resolveEffectiveMode(normalizeConfig({ source: "auto" }), null), "remote");
    assert.equal(resolveEffectiveMode(normalizeConfig({ source: "local" }), null), "remote");
    assert.equal(resolveEffectiveMode(normalizeConfig({ source: "remote" }), fakeDist), "remote");

    const status = buildStatusPayload(normalizeConfig({ source: "auto" }), fakeDist);
    assert.equal(status.ok, true);
    assert.equal(status.localAvailable, true);
    assert.match(formatStatusReport(status), /local dist\/:\s+available/);
  });
});

describe("safe static path resolution", () => {
  it("redirects bare prefix, serves index and nested assets, and blocks traversal/symlinks", () => {
    withTempDir((tmp) => {
      const dist = path.join(tmp, "dist");
      const assets = path.join(dist, "assets");
      const outside = path.join(tmp, "secret.txt");
      mkdirSync(assets, { recursive: true });
      writeFileSync(path.join(dist, "index.html"), "<h1>ok</h1>");
      writeFileSync(path.join(assets, "app.js"), "export default 1;");
      writeFileSync(outside, "top-secret");
      symlinkSync(outside, path.join(dist, "escape.txt"));

      assert.deepEqual(resolveSafeStaticPath(dist, ROUTE_PREFIX), {
        action: "redirect",
        location: "paper-explain/",
      });

      const idx = resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/`);
      assert.equal(idx.action, "file");
      assert.equal(idx.relativePath, "index.html");

      const asset = resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/assets/app.js`);
      assert.equal(asset.action, "file");
      assert.equal(asset.relativePath, "assets/app.js");

      assert.equal(resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/missing.js`).action, "not_found");
      assert.equal(resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/../secret.txt`).action, "forbidden");
      assert.equal(resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/%2e%2e/secret.txt`).action, "forbidden");
      assert.equal(resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/%E0%A4%A`).action, "bad_request");
      assert.equal(resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/app.js%00.png`).action, "forbidden");
      assert.equal(resolveSafeStaticPath(dist, `${ROUTE_PREFIX}/escape.txt`).action, "forbidden");
    });
  });

  it("maps MIME types and cache-control headers accurately", () => {
    assert.equal(getMimeType("index.html"), "text/html; charset=utf-8");
    assert.equal(getMimeType("assets/main.js"), "text/javascript; charset=utf-8");
    assert.equal(getMimeType("assets/katex.woff2"), "font/woff2");
    assert.equal(getMimeType("blob.unknown"), "application/octet-stream");
    assert.equal(getCacheControl("index.html"), "no-cache");
    assert.equal(getCacheControl("assets/main-abc.js"), "public, max-age=31536000, immutable");
    assert.equal(getCacheControl("favicon.svg"), "public, max-age=300");
  });
});

describe("connection authorization compatibility", () => {
  it("handles DSH 0.3 pre-authenticated peer objects", () => {
    assert.equal(checkConnection(null, {}, { principal: { kind: "owner" }, signal: { aborted: false } }), true);
    assert.equal(checkConnection(null, {}, { principal: { kind: "owner" }, signal: { aborted: true } }), false);
    assert.equal(checkConnection(null, {}, { principal: { kind: "guest" }, signal: { aborted: false } }), false);
  });

  it("handles DSH 0.2 connection verifiers and fails closed otherwise", () => {
    const scopeAdmitOk = {
      get: (name) =>
        name === "connection"
          ? { admit: () => ({ rejection: undefined, peer: { principal: { kind: "owner" } } }) }
          : undefined,
    };
    const scopeAdmitReject = {
      get: (name) => (name === "connection" ? { admit: () => ({ rejection: 401 }) } : undefined),
    };
    const scopeReqReject = {
      get: (name) => (name === "connection" ? { requestRejection: () => undefined } : undefined),
    };
    assert.equal(checkConnection(scopeAdmitOk, {}, undefined), true);
    assert.equal(checkConnection(scopeAdmitReject, {}, undefined), false);
    assert.equal(checkConnection(scopeReqReject, {}, undefined), true);
    assert.equal(checkConnection({ get: () => undefined }, {}, undefined), false);
  });
});
