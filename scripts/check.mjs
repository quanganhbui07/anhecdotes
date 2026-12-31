import { existsSync, readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const pages = readdirSync("dist").filter((x) => x.endsWith(".html"));
for (const page of pages) {
  const html = readFileSync("dist/" + page, "utf8");
  for (const [, path, id] of html.matchAll(
    /(?:src|href|poster|data-full|data-thumb)="(\/[^"#]*|)(?:#([^"]+))?"/g,
  )) {
    const file =
      "dist/" + (path === "/" ? "index.html" : path.slice(1) || page);
    assert(existsSync(file), file);
    if (id)
      assert(
        readFileSync(file, "utf8").includes('id="' + id + '"'),
        file + "#" + id,
      );
  }
  assert(html.includes("srcset="), page);
}
console.log("Checked", pages.length, "pages");
