import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const source = join(folder, "entry.png");
const bytes = readFileSync(source);
const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isPng && !isJpeg) {
  throw new Error("entry.png is neither a PNG nor a JPEG");
}
if (statSync(source).size > 1048576) {
  throw new Error("entry.png is larger than 1 MiB");
}
mkdirSync(target, { recursive: true });
copyFileSync(source, join(target, "entry.png"));
