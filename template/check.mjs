// Checks the prototype against the design-system rules.
//   node check.mjs            (checks output/prototype)
// 1. Every px value is on the 4 pt grid. Allowed off-grid: 1px and 2px (hairlines,
//    focus ring) and font sizes. Line heights must be on the grid.
// 2. No raw hex colours outside css/tokens.css: use the tokens.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("./output/prototype/", import.meta.url).pathname;
const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(css|html|js)$/.test(f)) files.push(p);
  }
};
try { walk(root); } catch { console.log("No output/prototype folder yet."); process.exit(1); }

const problems = [];
for (const file of files) {
  const rel = relative(root, file);
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    const at = `${rel}:${i + 1}`;
    for (const m of line.matchAll(/([a-z-]+)\s*:\s*([^;{}"'`]*)/g)) {
      const [, prop, value] = m;
      if (prop === "font-size") continue;
      let v = value;
      if (prop === "font" || prop.startsWith("--type")) v = (value.match(/\/\s*([\d.]+px)/) || [, ""])[1]; // line height only
      for (const n of v.matchAll(/(-?[\d.]+)px/g)) {
        const x = Math.abs(parseFloat(n[1]));
        if (x === 0 || x === 1 || x === 2) continue;
        if (x % 4 !== 0) problems.push(`${at}  off grid: ${prop}: ${n[0]}`);
      }
    }
    if (!rel.endsWith("tokens.css")) {
      for (const h of line.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
        if (/&#|href=|url\(#|id=/.test(line.slice(Math.max(0, h.index - 6), h.index + 1))) continue;
        problems.push(`${at}  raw colour ${h[0]}: use a token`);
      }
    }
  });
}

if (problems.length) {
  console.log(`${problems.length} problem(s):\n` + problems.join("\n"));
  process.exit(1);
}
console.log(`OK: ${files.length} files, all values on the 4 pt grid, colours from tokens.`);
