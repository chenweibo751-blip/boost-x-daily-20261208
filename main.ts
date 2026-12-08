import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR || ".";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const raw = readFileSync(resolve(sourceDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(parsed.posts) || parsed.posts.length !== 4) {
  throw new Error("expected exactly four quote post URLs");
}
for (const url of parsed.posts) {
  if (!url.startsWith("https://x.com/Xiaoci001/status/")) {
    throw new Error(`unexpected post URL: ${url}`);
  }
}
mkdirSync(targetDir, { recursive: true });
writeFileSync(resolve(targetDir, "POSTS.json"), JSON.stringify(parsed, null, 2) + "\n");
const unique = new Set(parsed.posts);
if (unique.size !== parsed.posts.length) throw new Error("duplicate post URL");
console.log(`validated and exported ${unique.size} distinct quote posts`);
