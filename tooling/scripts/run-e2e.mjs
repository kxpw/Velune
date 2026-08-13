import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { join } from "node:path";
import process from "node:process";

const root = process.cwd();
const host = "127.0.0.1";
const port = await resolvePort();
const docsDir = join(root, "apps/docs");
const e2eDir = join(root, "apps/e2e");
const binaryName = (name) =>
  process.platform === "win32" ? `${name}.cmd` : name;

const server = spawn(
  join(docsDir, "node_modules/.bin", binaryName("vite")),
  ["preview", "--host", host, "--port", String(port), "--strictPort"],
  {
    cwd: docsDir,
    detached: process.platform !== "win32",
    env: process.env,
    stdio: "inherit",
  },
);

try {
  await waitForServer(`http://${host}:${port}`);
  const exitCode = await runPlaywright(process.argv.slice(2));
  if (exitCode !== 0) process.exitCode = exitCode;
} finally {
  await stopServer(server);
}

function runPlaywright(args) {
  const child = spawn(
    join(e2eDir, "node_modules/.bin", binaryName("playwright")),
    ["test", ...args],
    {
      cwd: e2eDir,
      env: {
        ...process.env,
        PLAYWRIGHT_BASE_URL: `http://${host}:${port}`,
      },
      stdio: "inherit",
    },
  );

  return new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("exit", (code, signal) => {
      if (signal) {
        reject(new Error(`Playwright exited with signal ${signal}`));
      } else {
        resolve(code ?? 1);
      }
    });
  });
}

async function resolvePort() {
  if (process.env.VELUNE_E2E_PORT) {
    const configuredPort = Number(process.env.VELUNE_E2E_PORT);
    if (!Number.isInteger(configuredPort) || configuredPort < 1) {
      throw new Error("VELUNE_E2E_PORT must be a positive integer");
    }
    return configuredPort;
  }

  for (let candidate = 4173; candidate < 4273; candidate += 1) {
    if (await isPortAvailable(candidate)) return candidate;
  }

  throw new Error("Unable to find an available port for Docs preview");
}

function isPortAvailable(candidate) {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.unref();
    probe.once("error", (error) => {
      if (error.code === "EADDRINUSE") resolve(false);
      else reject(error);
    });
    probe.listen(candidate, host, () => {
      probe.close((error) => {
        if (error) reject(error);
        else resolve(true);
      });
    });
  });
}

async function waitForServer(url) {
  const timeoutAt = Date.now() + 60_000;

  while (Date.now() < timeoutAt) {
    if (server.exitCode !== null) {
      throw new Error(`Docs preview exited with code ${server.exitCode}`);
    }

    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // The preview server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error("Timed out waiting for Docs preview");
}

async function stopServer(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;

  signalServer(child, "SIGTERM");
  if (await waitForExit(child, 5_000)) return;

  signalServer(child, "SIGKILL");
  await waitForExit(child, 5_000);
}

function signalServer(child, signal) {
  try {
    if (process.platform !== "win32" && child.pid) {
      process.kill(-child.pid, signal);
    } else {
      child.kill(signal);
    }
  } catch (error) {
    if (error?.code !== "ESRCH") throw error;
  }
}

function waitForExit(child, timeout) {
  if (child.exitCode !== null || child.signalCode !== null) {
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    const onExit = () => {
      clearTimeout(timer);
      resolve(true);
    };
    const timer = setTimeout(() => {
      child.off("exit", onExit);
      resolve(false);
    }, timeout);
    child.once("exit", onExit);
  });
}
