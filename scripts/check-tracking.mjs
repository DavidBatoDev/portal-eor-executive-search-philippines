// Conversion tracking guard (docs/tracking.md). Dependency-free: run with
// `npm run check:tracking`. Fails if any *Form.tsx under components/, or the
// chat widget, has no track() call from lib/analytics.ts.

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function findForms(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findForms(path));
    else if (entry.name.endsWith("Form.tsx")) found.push(path);
  }
  return found;
}

const required = [
  ...findForms(join(root, "components")),
  join(root, "components", "chat", "ChatWidget.tsx"),
];

const failures = [];
for (const file of required) {
  const name = relative(root, file).replaceAll("\\", "/");
  if (!existsSync(file)) failures.push(`${name} is missing`);
  else if (!readFileSync(file, "utf8").includes("track(")) failures.push(`${name} has no track() call`);
}

if (failures.length > 0) {
  console.error("Tracking check failed (see docs/tracking.md):");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Tracking check passed: ${required.length} files call track().`);
