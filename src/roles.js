// Semantic roles per variant.
//
// This is where each palette color is bound to the MEANING Kanagawa gives it.
// The mappings are transcribed from rebelot/kanagawa.nvim (lua/kanagawa/themes.lua):
// theme.syntax / theme.diag / theme.vcs / theme.diff for wave, dragon and lotus.
// Preserving these bindings is the whole point — a Kanagawa string must stay
// springGreen, a keyword must stay oniViolet, and so on across every variant.
//
// The `ui` block is intentionally small: because this is a FLAT theme, the many
// Kanagawa background shades (bg_m3..bg_p2) collapse into a single `bg`. We keep
// only the roles a flat theme still needs: one base, one foreground, functional
// state overlays (visual/search/line), and a signature accent. Region separation
// is delegated to borders (see workbench.js), which is the usability compromise
// that keeps a single-background UI legible.

const { palette: p } = require("./palette");

/**
 * @typedef {Object} Variant
 * @property {"dark"|"light"} appearance  Base uiTheme for VS Code.
 * @property {string} label               Display name in the theme picker.
 * @property {Object} ui                  Workbench-relevant roles (flat).
 * @property {Object} syntax              Token roles (Kanagawa intended use).
 * @property {Object} diag                Diagnostic severities.
 * @property {Object} vcs                 Source-control gutter (foreground).
 * @property {Object} term                16-color ANSI terminal palette.
 */

/** @type {Record<"wave"|"dragon"|"lotus", Variant>} */
const variants = {
  wave: {
    appearance: "dark",
    label: "Kanagawa Wave Flat",
    ui: {
      bg: p.sumiInk3, // ui.bg — the single flat background
      fg: p.fujiWhite, // ui.fg — primary text
      fgDim: p.oldWhite, // ui.fg_dim — secondary/inactive text
      fgFaint: p.fujiGray, // muted labels, line numbers
      // Region separation on a flat surface: one step lighter than bg.
      border: p.sumiInk4,
      borderStrong: p.sumiInk5,
      accent: p.crystalBlue, // focus, active indicators, badges, links
      visual: p.waveBlue1, // ui.bg_visual — selection
      search: p.waveBlue2, // ui.bg_search — find matches
    },
    syntax: {
      string: p.springGreen,
      variable: p.fujiWhite, // syntax.variable = "none" -> inherits fg
      number: p.sakuraPink,
      constant: p.surimiOrange,
      identifier: p.carpYellow, // fields, properties, members
      parameter: p.oniViolet2,
      fun: p.crystalBlue,
      statement: p.oniViolet,
      keyword: p.oniViolet,
      operator: p.boatYellow2,
      preproc: p.waveRed,
      type: p.waveAqua2,
      regex: p.boatYellow2,
      deprecated: p.katanaGray,
      comment: p.fujiGray,
      punct: p.springViolet2,
      special1: p.springBlue, // escapes, builtins, tags
      special2: p.waveRed,
      special3: p.peachRed,
    },
    diag: { error: p.samuraiRed, warning: p.roninYellow, info: p.dragonBlue, hint: p.waveAqua1, ok: p.springGreen },
    vcs: { added: p.autumnGreen, removed: p.autumnRed, changed: p.autumnYellow },
    term: {
      black: p.sumiInk0, brightBlack: p.fujiGray,
      red: p.autumnRed, brightRed: p.samuraiRed,
      green: p.autumnGreen, brightGreen: p.springGreen,
      yellow: p.boatYellow2, brightYellow: p.carpYellow,
      blue: p.crystalBlue, brightBlue: p.springBlue,
      magenta: p.oniViolet, brightMagenta: p.springViolet1,
      cyan: p.waveAqua1, brightCyan: p.waveAqua2,
      white: p.oldWhite, brightWhite: p.fujiWhite,
    },
  },

  dragon: {
    appearance: "dark",
    label: "Kanagawa Dragon Flat",
    ui: {
      bg: p.dragonBlack3,
      fg: p.dragonWhite,
      fgDim: p.oldWhite,
      fgFaint: p.dragonAsh,
      border: p.dragonBlack4,
      borderStrong: p.dragonBlack5,
      accent: p.dragonBlue2,
      visual: p.waveBlue1,
      search: p.waveBlue2,
    },
    syntax: {
      string: p.dragonGreen2,
      variable: p.dragonWhite,
      number: p.dragonPink,
      constant: p.dragonOrange,
      identifier: p.dragonYellow,
      parameter: p.dragonGray,
      fun: p.dragonBlue2,
      statement: p.dragonViolet,
      keyword: p.dragonViolet,
      operator: p.dragonRed,
      preproc: p.dragonRed,
      type: p.dragonAqua,
      regex: p.dragonRed,
      deprecated: p.katanaGray,
      comment: p.dragonAsh,
      punct: p.dragonGray2,
      special1: p.dragonTeal,
      special2: p.dragonRed,
      special3: p.dragonRed,
    },
    diag: { error: p.samuraiRed, warning: p.roninYellow, info: p.dragonBlue, hint: p.waveAqua1, ok: p.springGreen },
    vcs: { added: p.autumnGreen, removed: p.autumnRed, changed: p.autumnYellow },
    term: {
      black: p.dragonBlack0, brightBlack: p.dragonBlack6,
      red: p.dragonRed, brightRed: p.samuraiRed,
      green: p.dragonGreen2, brightGreen: p.dragonGreen,
      yellow: p.dragonYellow, brightYellow: p.carpYellow,
      blue: p.dragonBlue2, brightBlue: p.springBlue,
      magenta: p.dragonPink, brightMagenta: p.oniViolet,
      cyan: p.dragonAqua, brightCyan: p.waveAqua2,
      white: p.oldWhite, brightWhite: p.dragonWhite,
    },
  },

  lotus: {
    appearance: "light",
    label: "Kanagawa Lotus Flat",
    ui: {
      bg: p.lotusWhite3,
      fg: p.lotusInk1,
      fgDim: p.lotusInk2,
      fgFaint: p.lotusGray3,
      // On a light flat surface, separators read better one step darker than bg.
      border: p.lotusWhite5,
      borderStrong: p.lotusGray2,
      accent: p.lotusBlue4,
      visual: p.lotusViolet3,
      search: p.lotusBlue2,
    },
    syntax: {
      string: p.lotusGreen,
      variable: p.lotusInk1,
      number: p.lotusPink,
      constant: p.lotusOrange,
      identifier: p.lotusYellow,
      parameter: p.lotusBlue5,
      fun: p.lotusBlue4,
      statement: p.lotusViolet4,
      keyword: p.lotusViolet4,
      operator: p.lotusYellow2,
      preproc: p.lotusRed,
      type: p.lotusAqua,
      regex: p.lotusYellow2,
      deprecated: p.lotusGray3,
      comment: p.lotusGray3,
      punct: p.lotusTeal1,
      special1: p.lotusTeal2,
      special2: p.lotusRed,
      special3: p.lotusRed,
    },
    diag: { error: p.lotusRed3, warning: p.lotusOrange2, info: p.lotusTeal3, hint: p.lotusAqua2, ok: p.lotusGreen },
    vcs: { added: p.lotusGreen2, removed: p.lotusRed2, changed: p.lotusYellow3 },
    term: {
      black: p.lotusInk1, brightBlack: p.lotusGray3,
      red: p.lotusRed, brightRed: p.lotusRed2,
      green: p.lotusGreen, brightGreen: p.lotusGreen2,
      yellow: p.lotusYellow, brightYellow: p.lotusYellow2,
      blue: p.lotusBlue4, brightBlue: p.lotusBlue5,
      magenta: p.lotusViolet4, brightMagenta: p.lotusViolet2,
      cyan: p.lotusAqua, brightCyan: p.lotusAqua2,
      white: p.lotusGray2, brightWhite: p.lotusInk1,
    },
  },
};

module.exports = { variants };
