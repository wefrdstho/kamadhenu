import { constants } from "node:fs";
import { copyFile, readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

// Next.js Windows static-export path mismatch: vercel/next.js#85374.
// Preserve generated payload bytes; add the flat filenames requested by the router.
// This affects out/ only, and is harmless/idempotent on exports already using flat paths.
const root = resolve("out");
let added = 0;
async function visit(directory, segments = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const parts = [...segments, entry.name];
    const source = join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(source, parts);
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      const marker = parts.findIndex((part) => part.startsWith("__next."));
      if (marker === -1 || marker === parts.length - 1) continue;
      const target = join(root, ...parts.slice(0, marker), parts.slice(marker).join("."));
      try {
        await copyFile(source, target, constants.COPYFILE_EXCL);
        added++;
      } catch (error) {
        if (error.code !== "EEXIST") throw error;
        const [original, existing] = await Promise.all([readFile(source), readFile(target)]);
        if (!original.equals(existing)) throw new Error("Conflicting static payload: " + target);
      }
    }
  }
}
await visit(root);
console.log("Static router payload normalization: " + added + " flat payloads added.");
