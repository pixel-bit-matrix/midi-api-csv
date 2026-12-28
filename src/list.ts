import { readFileSync } from "node:fs";
const lines = readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
const rows: string[] = [];
for (const line of lines) {
  try {
    const r = JSON.parse(line) as { method: string; path: string };
    rows.push(`${r.method.toUpperCase()},${r.path}`);
  } catch { process.exit(2); }
}
console.log(["method,path", ...rows.sort()].join("\n"));