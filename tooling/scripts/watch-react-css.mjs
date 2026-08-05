import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const workspaceRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const reactPackage = resolve(workspaceRoot, "packages/react");
const reactSource = resolve(reactPackage, "src");
const buildScript = resolve(
  workspaceRoot,
  "tooling/scripts/build-react-css.mjs",
);
const tokenBuildScript = resolve(
  workspaceRoot,
  "tooling/scripts/build-tokens.ts",
);
const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm";

let cssBuild;
let cssBuildPending = false;
let debounceTimer;
let tokenBuild;
let tokenDebounceTimer;
let stopping = false;

const tsup = spawn(pnpm, ["exec", "tsup", "--watch"], {
  cwd: reactPackage,
  env: process.env,
  stdio: "inherit",
});

const cssWatcher = watch(
  reactSource,
  { recursive: true },
  (_eventType, filename) => {
    if (!filename?.endsWith(".css") || stopping) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(queueCssBuild, 50);
  },
);

const tokenWatcher = watch(reactPackage, (_eventType, filename) => {
  if (filename !== "tokens.json" || stopping) return;
  clearTimeout(tokenDebounceTimer);
  tokenDebounceTimer = setTimeout(queueTokenBuild, 50);
});

cssWatcher.on("error", (error) => {
  console.error("React CSS watcher failed:", error);
  shutdown(1);
});

tokenWatcher.on("error", (error) => {
  console.error("React token watcher failed:", error);
  shutdown(1);
});

tsup.on("error", (error) => {
  console.error("Unable to start tsup in watch mode:", error);
  shutdown(1);
});

tsup.on("exit", (code, signal) => {
  if (stopping) return;
  if (signal) {
    console.error(`tsup watch stopped after signal ${signal}.`);
  }
  shutdown(code ?? 1);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => shutdown(0, signal));
}

function queueCssBuild() {
  if (cssBuild) {
    cssBuildPending = true;
    return;
  }

  cssBuild = spawn(process.execPath, [buildScript], {
    cwd: workspaceRoot,
    env: process.env,
    stdio: "inherit",
  });
  cssBuild.on("error", (error) => {
    console.error("Unable to rebuild React CSS:", error);
  });
  cssBuild.on("exit", (code) => {
    cssBuild = undefined;
    if (code !== 0) {
      console.error(`React CSS rebuild exited with status ${code}.`);
    }
    if (cssBuildPending && !stopping) {
      cssBuildPending = false;
      queueCssBuild();
    }
  });
}

function queueTokenBuild() {
  if (tokenBuild || stopping) return;
  tokenBuild = spawn(pnpm, ["exec", "tsx", tokenBuildScript], {
    cwd: workspaceRoot,
    env: process.env,
    stdio: "inherit",
  });
  tokenBuild.on("error", (error) => {
    console.error("Unable to rebuild React tokens:", error);
  });
  tokenBuild.on("exit", (code) => {
    tokenBuild = undefined;
    if (code !== 0) {
      console.error(`React token rebuild exited with status ${code}.`);
      return;
    }
    if (!stopping) queueCssBuild();
  });
}

function shutdown(exitCode, signal) {
  if (stopping) return;
  stopping = true;
  clearTimeout(debounceTimer);
  clearTimeout(tokenDebounceTimer);
  cssWatcher.close();
  tokenWatcher.close();
  if (cssBuild) cssBuild.kill(signal ?? "SIGTERM");
  if (tokenBuild) tokenBuild.kill(signal ?? "SIGTERM");
  tsup.kill(signal ?? "SIGTERM");
  process.exitCode = exitCode;
}
