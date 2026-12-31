import fs from "node:fs";
import path from "node:path";

// `src/test-support/**` is an internal, non-exported test helper that imports
// `node:fs`, `typescript` and repo-local `build/*` contracts. vite-plugin-dts
// emits declarations for it, which would ship dangling relative type imports
// (`../../build/docs-governance-contract`) to npm consumers. Excluding it via
// the plugin's `exclude` option perturbs the declaration emit root (outputs
// land in dist/src/**), so the directory is pruned after the build instead.

const distRoot = path.resolve(import.meta.dirname, "..", "dist");
const internalDirs = ["test-support"];

for (const dir of internalDirs) {
  const target = path.join(distRoot, dir);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
    console.log(`[prune-internal-dist] removed dist/${dir}`);
  }
}
