import { copyFile } from "node:fs/promises";
// The authored vector is authoritative for UI; retain supplied raster as reference.
await copyFile("public/brand/kamadhenu-emblem-small.svg", "src/app/icon.svg");
