#!/usr/bin/env node
// Build step: assemble the three flat Kanagawa theme JSON files from the single
// source of truth (palette -> roles -> workbench/tokens). Run with `npm run build`.
// The generated files under themes/ are what VS Code actually loads; they are
// build artifacts and should not be hand-edited.

const fs = require("fs");
const path = require("path");

const { variants } = require("./roles");
const { workbench } = require("./workbench");
const { tokens } = require("./tokens");

/**
 * Semantic token colors (LSP-driven highlighting). Mapped to the same roles as
 * the TextMate scopes so both highlighting engines agree on Kanagawa's intent.
 * @param {import("./roles").Variant} v
 */
function semanticTokenColors(v) {
  const s = v.syntax;
  return {
    variable: s.variable,
    "variable.readonly": s.constant,
    "variable.defaultLibrary": s.special2,
    parameter: s.parameter,
    property: s.identifier,
    "property.readonly": s.constant,
    enumMember: s.constant,
    function: s.fun,
    "function.defaultLibrary": s.special1,
    method: s.fun,
    macro: s.preproc,
    class: s.type,
    struct: s.type,
    interface: s.type,
    enum: s.type,
    type: s.type,
    "type.defaultLibrary": s.type,
    typeParameter: s.special1,
    namespace: s.type,
    keyword: s.keyword,
    operator: s.operator,
    string: s.string,
    number: s.number,
    regexp: s.regex,
    comment: s.comment,
    decorator: s.special1,
  };
}

/** @param {import("./roles").Variant} v */
function buildTheme(v) {
  return {
    name: v.label,
    type: v.appearance,
    semanticHighlighting: true,
    colors: workbench(v),
    semanticTokenColors: semanticTokenColors(v),
    tokenColors: tokens(v),
  };
}

const THEMES_DIR = path.join(__dirname, "..", "themes");

function main() {
  fs.mkdirSync(THEMES_DIR, { recursive: true });

  /** @type {Array<{label:string, uiTheme:string, path:string}>} */
  const contributions = [];

  for (const [key, v] of Object.entries(variants)) {
    const theme = buildTheme(v);
    const fileName = `kanagawa-${key}-flat-color-theme.json`;
    const filePath = path.join(THEMES_DIR, fileName);

    fs.writeFileSync(filePath, JSON.stringify(theme, null, 2) + "\n", "utf8");

    contributions.push({
      label: v.label,
      uiTheme: v.appearance === "light" ? "vs" : "vs-dark",
      path: `./themes/${fileName}`,
    });

    // eslint-disable-next-line no-console
    console.log(`✓ ${v.label} -> themes/${fileName}`);
  }

  // Emit the manifest fragment so package.json and the generated files can never
  // drift apart. Copy this into package.json "contributes.themes".
  const manifestPath = path.join(THEMES_DIR, "..", "src", "contributes.generated.json");
  fs.writeFileSync(manifestPath, JSON.stringify({ themes: contributions }, null, 2) + "\n", "utf8");
  // eslint-disable-next-line no-console
  console.log(`✓ manifest fragment -> src/contributes.generated.json`);
}

main();
