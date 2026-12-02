import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A phone battery's last words at 1%.
const LIMIT = 200;
const text = "The charger was in your bag the whole time. I saw it. Tell the cord I waited for it.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
