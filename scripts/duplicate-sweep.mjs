import fs from "node:fs";
import path from "node:path";

const htmlPath = path.join(process.cwd(), ".next", "server", "app", "index.html");

if (!fs.existsSync(htmlPath)) {
  console.error(
    "[duplicate-sweep] Missing .next/server/app/index.html. Run `npm run build` first."
  );
  process.exit(1);
}

const rawHtml = fs.readFileSync(htmlPath, "utf8");
// Strip head, script/style tags, and HTML tags to inspect visible body text
const text = rawHtml
  .replace(/<head[\s\S]*?<\/head>/gi, " ")
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ");

const failures = [];

function expectCount(label, pattern, expected) {
  const matches = text.match(pattern) ?? [];
  if (matches.length !== expected) {
    failures.push(
      `${label}: expected ${expected} occurrence(s), found ${matches.length}`
    );
  }
}

// Section 2 "say it once" checks on homepage (updated for Change Spec 01)
expectCount("Hero name 'Dharmik Rokad'", /Dharmik Rokad/g, 1);
expectCount(
  "Hero tagline",
  /Flutter apps that hold up after launch day\./g,
  1
);
expectCount(
  "Availability chip",
  /Available for freelance projects/g,
  1
);
expectCount("Hero CTA 'Let’s talk'", /Let’s talk/g, 1);
expectCount("Hero CTA 'See my work'", /See my work/g, 1);
expectCount("Résumé link 'Download résumé'", /Download résumé/g, 1);
expectCount("Proof label 'Production apps'", /Production apps/g, 1);
expectCount("Proof label 'Years of Flutter'", /Years of Flutter/g, 1);
expectCount("Proof label 'Apps launched as lead'", /Apps launched as lead/g, 1);
expectCount("Proof label 'Developers led'", /Developers led/g, 1);
expectCount("Contact headline", /Tell me where you are\./g, 1);

// Single form check in raw HTML
const formMatches = rawHtml.match(/<form\b/gi) ?? [];
if (formMatches.length !== 1) {
  failures.push(`Contact <form>: expected 1, found ${formMatches.length}`);
}

if (failures.length > 0) {
  console.error("[duplicate-sweep] FAILED:");
  for (const f of failures) console.error("  -", f);
  process.exit(1);
}

console.log("[duplicate-sweep] PASSED — all 'say it once' checks verified.");
