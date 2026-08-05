import { spawn } from "node:child_process";

const args = process.argv.slice(2);

const hiddenLinePatterns = [
  /A component changed from controlled to uncontrolled\./,
  /A component changed from uncontrolled to controlled\./,
  /Not implemented: navigation to another Document/,
];

const child = spawn("pnpm", ["exec", "vitest", "run", ...args], {
  cwd: process.cwd(),
  stdio: ["inherit", "pipe", "pipe"],
});

pipe(child.stdout, process.stdout);
pipe(child.stderr, process.stderr);

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});

function pipe(stream, target) {
  let buffer = "";
  stream.setEncoding("utf8");
  stream.on("data", (chunk) => {
    buffer += chunk;
    flushLines(false);
  });
  stream.on("end", () => flushLines(true));

  function flushLines(final) {
    const lines = buffer.split(/\r?\n/);
    buffer = final ? "" : (lines.pop() ?? "");
    for (const line of lines) {
      if (!hiddenLinePatterns.some((pattern) => pattern.test(line))) {
        target.write(`${line}\n`);
      }
    }
    if (final && buffer) {
      if (!hiddenLinePatterns.some((pattern) => pattern.test(buffer))) {
        target.write(buffer);
      }
    }
  }
}
