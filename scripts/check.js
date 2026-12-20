#!/usr/bin/env node
"use strict";
// Usage: node scripts/check.js [--strict]
// Verifies that internal links/assets exist and reports unfilled placeholders. --strict fails if any remain.
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const strict = process.argv.includes("--strict");
let problems = 0, todos = 0;

for (const f of fs.readdirSync(ROOT).filter((n) => n.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(ROOT, f), "utf8");
  const left = html.match(/\{\{[A-Z_]+\}\}/g) || [];
  todos += left.length;
  if (left.length) console.log(`${f}: unfilled -> ${[...new Set(left)].join(", ")}`);
  for (const m of html.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
    if (!fs.existsSync(path.join(ROOT, m[1]))) { console.error(`${f}: missing target ${m[1]}`); problems++; }
  }
  if (!/<meta name="viewport"/.test(html)) { console.error(`${f}: no viewport meta`); problems++; }
  if (!/<title>[^<]+<\/title>/.test(html)) { console.error(`${f}: no title`); problems++; }
}
if (strict && todos) { console.error(`${todos} placeholder(s) still unfilled.`); problems++; }
console.log(problems ? "FAILED" : "OK");
process.exit(problems ? 1 : 0);
