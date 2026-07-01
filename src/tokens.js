// TextMate token colors.
//
// Scopes are grouped by the Kanagawa semantic role they belong to, NOT by
// language. This keeps the "intended use" of each color (defined in roles.js)
// authoritative and identical across all three variants — only the hex behind
// each role changes. Comments name the role so the mapping stays auditable.

/**
 * @param {import("./roles").Variant} v
 * @returns {Array<{name:string, scope:string[], settings:Object}>}
 */
function tokens(v) {
  const s = v.syntax;

  /** @type {Array<{name:string, scope:string[], settings:Object}>} */
  const t = [
    {
      name: "Comment",
      scope: ["comment", "punctuation.definition.comment", "string.comment"],
      settings: { foreground: s.comment, fontStyle: "italic" },
    },
    {
      name: "Comment: TODO / doc keywords",
      scope: ["keyword.codetag.notation", "comment.line.double-slash keyword"],
      settings: { foreground: s.preproc, fontStyle: "italic" },
    },

    // Variables — Kanagawa keeps plain variables at foreground (syntax.variable)
    {
      name: "Variable",
      scope: ["variable", "variable.other", "variable.other.readwrite", "meta.definition.variable.name"],
      settings: { foreground: s.variable },
    },
    {
      name: "Variable: builtin (this, self, super)",
      scope: ["variable.language", "variable.language.this", "variable.other.constant.object"],
      settings: { foreground: s.special2, fontStyle: "italic" },
    },
    {
      name: "Parameter",
      scope: ["variable.parameter", "meta.function.parameters", "meta.parameter"],
      settings: { foreground: s.parameter },
    },
    {
      name: "Field / property / member",
      scope: [
        "variable.other.property",
        "variable.other.object.property",
        "variable.other.member",
        "support.variable.property",
        "meta.object-literal.key",
      ],
      settings: { foreground: s.identifier },
    },

    // Constants
    {
      name: "Constant: language (true/false/null)",
      scope: ["constant.language", "constant.language.boolean", "constant.language.null", "constant.language.undefined"],
      settings: { foreground: s.constant },
    },
    {
      name: "Constant: user / support",
      scope: ["variable.other.constant", "support.constant", "entity.name.constant"],
      settings: { foreground: s.constant },
    },
    {
      name: "Number",
      scope: ["constant.numeric", "constant.numeric.integer", "constant.numeric.float", "keyword.other.unit"],
      settings: { foreground: s.number },
    },
    {
      name: "Character / escape",
      scope: ["constant.character", "constant.character.escape", "constant.other.character-class"],
      settings: { foreground: s.special1 },
    },

    // Strings
    {
      name: "String",
      scope: ["string", "string.quoted", "string.template", "constant.other.symbol", "constant.other.key"],
      settings: { foreground: s.string },
    },
    {
      name: "String: interpolation punctuation",
      scope: ["punctuation.definition.template-expression", "punctuation.section.embedded", "meta.template.expression"],
      settings: { foreground: s.punct },
    },
    {
      name: "Regular expression",
      scope: ["string.regexp", "constant.other.character-class.regexp"],
      settings: { foreground: s.regex },
    },

    // Keywords & operators
    {
      name: "Keyword",
      scope: ["keyword", "keyword.control", "keyword.other", "keyword.operator.new", "keyword.operator.expression"],
      settings: { foreground: s.keyword },
    },
    {
      name: "Keyword: import/export/from",
      scope: ["keyword.control.import", "keyword.control.export", "keyword.control.from", "keyword.control.as"],
      settings: { foreground: s.statement },
    },
    {
      name: "Storage (var/const/function/class kw, modifiers)",
      scope: ["storage", "storage.type", "storage.modifier", "keyword.declaration"],
      settings: { foreground: s.keyword },
    },
    {
      name: "Operator",
      scope: ["keyword.operator", "keyword.operator.assignment", "keyword.operator.arithmetic", "keyword.operator.logical"],
      settings: { foreground: s.operator },
    },
    {
      name: "Punctuation",
      scope: [
        "punctuation",
        "punctuation.separator",
        "punctuation.terminator",
        "punctuation.definition.parameters",
        "meta.brace.round",
        "meta.brace.square",
        "punctuation.section",
      ],
      settings: { foreground: s.punct },
    },

    // Functions
    {
      name: "Function: definition & call",
      scope: [
        "entity.name.function",
        "meta.function-call",
        "meta.function-call entity.name.function",
        "variable.function",
        "support.function",
      ],
      settings: { foreground: s.fun },
    },
    {
      name: "Function: builtin / macro",
      scope: ["support.function.builtin", "entity.name.function.macro", "meta.function.decorator", "meta.decorator"],
      settings: { foreground: s.special1 },
    },
    {
      name: "Decorator identifier",
      scope: ["meta.decorator entity.name.function", "punctuation.decorator", "entity.name.function.decorator"],
      settings: { foreground: s.special1, fontStyle: "italic" },
    },

    // Types & classes
    {
      name: "Type / class / interface / namespace",
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.name.namespace",
        "entity.other.inherited-class",
        "support.type",
        "support.class",
        "storage.type.class",
        "storage.type.interface",
      ],
      settings: { foreground: s.type },
    },
    {
      name: "Type: builtin / primitive",
      scope: ["support.type.primitive", "keyword.type", "storage.type.primitive"],
      settings: { foreground: s.type, fontStyle: "italic" },
    },
    {
      name: "Constructor / enum member",
      scope: ["entity.name.type.enum", "variable.other.enummember", "entity.name.function.constructor"],
      settings: { foreground: s.constant },
    },

    // Preprocessor
    {
      name: "Preprocessor",
      scope: ["meta.preprocessor", "keyword.control.directive", "entity.name.function.preprocessor", "meta.preprocessor.macro"],
      settings: { foreground: s.preproc },
    },

    // Markup: HTML / JSX / XML
    {
      name: "Tag",
      scope: ["entity.name.tag", "meta.tag", "punctuation.definition.tag"],
      settings: { foreground: s.keyword },
    },
    {
      name: "Tag: attribute name",
      scope: ["entity.other.attribute-name", "entity.other.attribute-name.html", "entity.other.attribute-name.class"],
      settings: { foreground: s.identifier },
    },
    {
      name: "Tag: component (uppercase JSX)",
      scope: ["support.class.component", "entity.name.tag.reference"],
      settings: { foreground: s.type },
    },

    // CSS
    {
      name: "CSS: property name",
      scope: ["support.type.property-name.css", "support.type.property-name.scss", "support.type.property-name.less"],
      settings: { foreground: s.identifier },
    },
    {
      name: "CSS: selector",
      scope: ["entity.name.tag.css", "entity.other.attribute-name.class.css", "entity.other.attribute-name.id.css"],
      settings: { foreground: s.fun },
    },
    {
      name: "CSS: value / unit",
      scope: ["support.constant.property-value.css", "constant.numeric.css", "keyword.other.unit.css"],
      settings: { foreground: s.constant },
    },

    // JSON
    {
      name: "JSON: key",
      scope: ["support.type.property-name.json", "meta.structure.dictionary.json support.type.property-name.json"],
      settings: { foreground: s.identifier },
    },

    // Markdown
    {
      name: "Markdown: heading",
      scope: ["markup.heading", "entity.name.section.markdown", "punctuation.definition.heading.markdown"],
      settings: { foreground: s.fun, fontStyle: "bold" },
    },
    {
      name: "Markdown: bold",
      scope: ["markup.bold"],
      settings: { foreground: s.constant, fontStyle: "bold" },
    },
    {
      name: "Markdown: italic",
      scope: ["markup.italic"],
      settings: { foreground: s.keyword, fontStyle: "italic" },
    },
    {
      name: "Markdown: inline code / raw",
      scope: ["markup.inline.raw", "markup.raw.block", "markup.fenced_code.block"],
      settings: { foreground: s.string },
    },
    {
      name: "Markdown: link text",
      scope: ["string.other.link.title.markdown", "constant.other.reference.link.markdown"],
      settings: { foreground: s.fun },
    },
    {
      name: "Markdown: link url",
      scope: ["markup.underline.link", "string.other.link.description.markdown"],
      settings: { foreground: s.special1, fontStyle: "underline" },
    },
    {
      name: "Markdown: list punctuation",
      scope: ["punctuation.definition.list.begin.markdown", "markup.list"],
      settings: { foreground: s.special2 },
    },
    {
      name: "Markdown: quote",
      scope: ["markup.quote"],
      settings: { foreground: s.comment, fontStyle: "italic" },
    },
    {
      name: "Markup: inserted / deleted / changed",
      scope: ["markup.inserted"],
      settings: { foreground: v.vcs.added },
    },
    {
      name: "Markup: deleted",
      scope: ["markup.deleted"],
      settings: { foreground: v.vcs.removed },
    },
    {
      name: "Markup: changed",
      scope: ["markup.changed"],
      settings: { foreground: v.vcs.changed },
    },

    // States
    {
      name: "Invalid / illegal",
      scope: ["invalid", "invalid.illegal"],
      settings: { foreground: v.diag.error },
    },
    {
      name: "Deprecated",
      scope: ["invalid.deprecated", "entity.name.function.deprecated"],
      settings: { foreground: s.deprecated, fontStyle: "strikethrough" },
    },
  ];

  return t;
}

module.exports = { tokens };
