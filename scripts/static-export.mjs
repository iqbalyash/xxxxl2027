import { spawn } from "node:child_process";
import { existsSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const proxyPath = join(root, "src", "proxy.ts");
const parkedProxyPath = join(root, "src", "proxy.ts.static-export");

function parkProxy() {
  if (existsSync(proxyPath)) {
    renameSync(proxyPath, parkedProxyPath);
  }
}

function restoreProxy() {
  if (existsSync(parkedProxyPath)) {
    renameSync(parkedProxyPath, proxyPath);
  }
}

parkProxy();

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    restoreProxy();
    process.exit(1);
  });
}

const child = spawn("npx", ["next", "build"], {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    CF_STATIC_EXPORT: "1",
  },
});

const exitCode = await new Promise((resolve) => {
  child.on("exit", (code, signal) => {
    if (signal) {
      resolve(1);
      return;
    }
    resolve(code ?? 1);
  });
});

restoreProxy();
process.exit(exitCode);
