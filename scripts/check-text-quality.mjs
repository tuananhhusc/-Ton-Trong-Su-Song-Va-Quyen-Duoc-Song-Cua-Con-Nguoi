import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOTS = ["app", "components", "lib", "content"];
const FILE_PATTERN = /\.(ts|tsx|js|jsx|css|md|txt|json)$/i;
const BLOCKED_DASHES = /[–—]/u;
const MOJIBAKE_PATTERNS = [
  /Ã[\u0080-\u00bf]/u,
  /Â[\u0080-\u00bf]/u,
  /â[\u0080-\u00bf]/u,
  /á[\u0080-\u00bf]/u,
  /\uFFFD/u,
];

function walkFiles(rootDir, files = []) {
  for (const entry of readdirSync(rootDir, { withFileTypes: true })) {
    const fullPath = path.join(rootDir, entry.name);

    if (entry.isDirectory()) {
      walkFiles(fullPath, files);
      continue;
    }

    if (entry.isFile() && FILE_PATTERN.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

function checkLine(line) {
  if (BLOCKED_DASHES.test(line)) {
    return "found forbidden dash (`–` or `—`)";
  }

  for (const pattern of MOJIBAKE_PATTERNS) {
    if (pattern.test(line)) {
      return "possible mojibake detected";
    }
  }

  return null;
}

const targetFiles = ROOTS.flatMap((root) => {
  if (!statSync(root, { throwIfNoEntry: false })?.isDirectory()) {
    return [];
  }
  return walkFiles(root);
});

const failures = [];

for (const filePath of targetFiles) {
  const content = readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, index) => {
    const issue = checkLine(line);
    if (!issue) {
      return;
    }

    failures.push({
      filePath,
      lineNumber: index + 1,
      issue,
      line: line.trim(),
    });
  });
}

if (!failures.length) {
  console.log("Text quality check passed.");
  process.exit(0);
}

console.error("Text quality check failed:");
for (const failure of failures) {
  console.error(
    `- ${failure.filePath}:${failure.lineNumber} ${failure.issue}\n  ${failure.line}`,
  );
}
process.exit(1);
