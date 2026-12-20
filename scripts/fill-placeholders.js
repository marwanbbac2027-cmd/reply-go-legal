#!/usr/bin/env node
"use strict";
// Usage: node scripts/fill-placeholders.js CONTACT_EMAIL=you@example.com OPERATOR_NAME="Your name" GOVERNING_LAW="Your country"
// Replaces the highlighted {{PLACEHOLDERS}} in every page. Nothing is invented: unset keys stay highlighted.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const KEYS = ["CONTACT_EMAIL", "OPERATOR_NAME", "GOVERNING_LAW"];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const values = {};
for (const arg of process.argv.slice(2)) {
  const i = arg.indexOf("=");
  if (i < 1) continue;
  const k = arg.slice(0, i), v = arg.slice(i + 1).trim();
  if (!KEYS.includes(k)) { console.error(`Unknown key: ${k} (allowed: ${KEYS.join(", ")})`); process.exit(2); }
  if (v) values[k] = v;
}
if (values.CONTACT_EMAIL && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(values.CONTACT_EMAIL)) {
  console.error("CONTACT_EMAIL does not look like an email address."); process.exit(2);
}

let changed = 0;
for (const f of fs.readdirSync(ROOT).filter((n) => n.endsWith(".html"))) {
  const file = path.join(ROOT, f);
  let html = fs.readFileSync(file, "utf8");
  const before = html;
  for (const [k, v] of Object.entries(values)) {
    const re = new RegExp(`<mark class="todo">\\{\\{${k}\\}\\}</mark>`, "g");
    const out = k === "CONTACT_EMAIL" ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v);
    html = html.replace(re, out);
  }
  if (html !== before) { fs.writeFileSync(file, html); changed++; }
}
console.log(`Updated ${changed} file(s).`);
