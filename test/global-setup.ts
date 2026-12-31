import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

// The stdio test exercises the packaged CLI, which a fresh checkout lacks.
export default function setup() {
  const root = resolve(__dirname, "..");
  const cli = resolve(root, "dist/cli.js");
  if (existsSync(cli)) return;

  execSync("npm run build", { cwd: root, stdio: "inherit" });
  if (!existsSync(cli)) throw new Error("npm run build did not produce dist/cli.js");
}
