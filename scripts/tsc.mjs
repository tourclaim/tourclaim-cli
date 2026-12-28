// The path of the TypeScript compiler's command-line entry. TypeScript 7 does
// not export "typescript/bin/tsc", so it is read from the package's own "bin".
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const manifest = require.resolve("typescript/package.json");

export const tsc = join(dirname(manifest), require(manifest).bin.tsc);
