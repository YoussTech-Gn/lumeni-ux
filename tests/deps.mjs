// The optional packages are installed next to the scripts, not next to the tests.
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(new URL("../skills/lumeni/scripts/package.json", import.meta.url));

export async function load(name) {
  let path;
  try { path = require.resolve(name); }
  catch { throw Object.assign(new Error(`${name} is not installed`), { code: "ERR_MODULE_NOT_FOUND" }); }
  const module = await import(pathToFileURL(path).href);
  return module.default ?? module; // these packages are CommonJS
}
