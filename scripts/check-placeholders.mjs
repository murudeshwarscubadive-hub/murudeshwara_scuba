import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const nextDir = path.join(repoRoot, ".next");

if (!fs.existsSync(nextDir)) {
  console.error(`ERROR: Build directory not found at ${nextDir}. Run "npm run build" first.`);
  process.exit(1);
}

const NEEDLES = ["{{CONFIRM", "{{INSTRUCTOR"];
const SCAN_EXTS = new Set([".html", ".rsc", ".js", ".mjs", ".json", ".txt"]);
const SCAN_SUBDIRS = ["server", "static"];

function walk(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (SCAN_EXTS.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

const appDir = path.join(nextDir, "server", "app");
const builtHtmlPages = walk(appDir).filter((file) => file.endsWith(".html"));

if (builtHtmlPages.length === 0) {
  console.error(`ERROR: No built .html pages found under ${appDir}. Build output appears empty.`);
  process.exit(1);
}

const targetFiles = SCAN_SUBDIRS.flatMap((sub) => walk(path.join(nextDir, sub)));
const findings = [];

for (const file of targetFiles) {
  const content = fs.readFileSync(file, "utf8");
  for (const needle of NEEDLES) {
    if (content.includes(needle)) {
      const rx = /\{\{(?:CONFIRM|INSTRUCTOR)[A-Z0-9_]*\}\}/g;
      const matches = [...new Set(content.match(rx) ?? [needle])];
      findings.push({
        file: path.relative(repoRoot, file).replace(/\\/g, "/"),
        matches,
      });
      break;
    }
  }
}

if (findings.length > 0) {
  console.error(
    `ERROR: Found unresolved placeholders (${NEEDLES.join(" / ")}) in ${findings.length} built file(s):`
  );
  for (const item of findings) {
    console.error(`  - ${item.file}: ${item.matches.join(", ")}`);
  }
  process.exit(1);
}

console.log(
  `OK: Scanned ${targetFiles.length} built files (${builtHtmlPages.length} HTML pages) in .next; no ${NEEDLES.join(" or ")} placeholders found.`
);
