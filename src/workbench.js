// Flat workbench mapping.
//
// FLAT CONTRACT: every structural region of the app — editor, side bar, activity
// bar, panel, status bar, title bar, tabs, terminal — shares one background
// (`ui.bg`). No panel is darker or lighter than another.
//
// USABILITY CONTRACT (everything flatness does NOT forbid): a single-background UI
// erases the depth cues users rely on, so we restore legibility with the only
// signifiers left to us:
//   - borders mark where one region ends and the next begins;
//   - foreground weight (fg vs fgDim) distinguishes active from inactive;
//   - translucent overlays make selection, hover and the current line perceptible
//     without introducing a second opaque background.
// This is the deliberate line we walk: flat surfaces, but never flat feedback.

/**
 * Append an 8-bit alpha channel to a #RRGGBB color.
 * @param {string} hex  A #RRGGBB color.
 * @param {number} a    Alpha 0..255.
 * @returns {string} #RRGGBBAA
 */
function alpha(hex, a) {
  return hex + a.toString(16).padStart(2, "0").toUpperCase();
}

/**
 * Build the VS Code `colors` object for a variant.
 * @param {import("./roles").Variant} v
 * @returns {Record<string, string>}
 */
function workbench(v) {
  const { ui, diag, vcs } = v;
  const bg = ui.bg;
  const light = v.appearance === "light";

  // Overlays derived from the accent/border so state feedback stays subtle and
  // on-palette rather than introducing new opaque surfaces.
  const overlayHover = alpha(ui.borderStrong, light ? 0x66 : 0x59);
  const overlayLine = alpha(ui.border, light ? 0x80 : 0x99);
  const overlayAccentSoft = alpha(ui.accent, 0x26);
  const overlaySearchSoft = alpha(ui.search, 0x66);

  return {
    // Base
    "focusBorder": ui.accent,
    "foreground": ui.fg,
    "disabledForeground": ui.fgFaint,
    "descriptionForeground": ui.fgDim,
    "errorForeground": diag.error,
    "widget.border": ui.border,
    "selection.background": alpha(ui.visual, 0x99),
    "icon.foreground": ui.fgDim,
    "sash.hoverBorder": ui.accent,

    // Window / title bar — flat
    "titleBar.activeBackground": bg,
    "titleBar.inactiveBackground": bg,
    "titleBar.activeForeground": ui.fg,
    "titleBar.inactiveForeground": ui.fgFaint,
    "titleBar.border": ui.border,

    // Editor — the reference surface every other region matches
    "editor.background": bg,
    "editor.foreground": ui.fg,
    "editorLineNumber.foreground": ui.fgFaint,
    "editorLineNumber.activeForeground": ui.fg,
    "editorCursor.foreground": ui.accent,
    "editor.selectionBackground": ui.visual,
    "editor.selectionHighlightBackground": alpha(ui.visual, 0x66),
    "editor.inactiveSelectionBackground": alpha(ui.visual, 0x66),
    "editor.wordHighlightBackground": overlayAccentSoft,
    "editor.wordHighlightStrongBackground": alpha(ui.accent, 0x33),
    "editor.findMatchBackground": ui.search,
    "editor.findMatchHighlightBackground": overlaySearchSoft,
    "editor.lineHighlightBackground": overlayLine,
    "editor.rangeHighlightBackground": overlayAccentSoft,
    "editorWhitespace.foreground": alpha(ui.fgFaint, 0x66),
    "editorIndentGuide.background1": ui.border,
    "editorIndentGuide.activeBackground1": ui.borderStrong,
    "editorRuler.foreground": ui.border,
    "editorBracketMatch.background": overlayAccentSoft,
    "editorBracketMatch.border": ui.accent,
    "editorGutter.background": bg,
    "editorGutter.modifiedBackground": vcs.changed,
    "editorGutter.addedBackground": vcs.added,
    "editorGutter.deletedBackground": vcs.removed,
    "editorError.foreground": diag.error,
    "editorWarning.foreground": diag.warning,
    "editorInfo.foreground": diag.info,
    "editorHint.foreground": diag.hint,
    "editorLink.activeForeground": ui.accent,

    // Editor groups & tabs — flat, differentiated by foreground + accent border
    "editorGroup.border": ui.border,
    "editorGroupHeader.tabsBackground": bg,
    "editorGroupHeader.tabsBorder": ui.border,
    "editorGroupHeader.noTabsBackground": bg,
    "tab.activeBackground": bg,
    "tab.inactiveBackground": bg,
    "tab.unfocusedActiveBackground": bg,
    "tab.unfocusedInactiveBackground": bg,
    "tab.activeForeground": ui.fg,
    "tab.inactiveForeground": ui.fgFaint,
    "tab.unfocusedActiveForeground": ui.fgDim,
    "tab.border": bg,
    "tab.activeBorder": bg,
    "tab.activeBorderTop": ui.accent, // the active tab's only signifier
    "tab.unfocusedActiveBorderTop": alpha(ui.accent, 0x80),
    "tab.hoverBackground": overlayHover,
    "tab.activeModifiedBorder": vcs.changed,
    "tab.inactiveModifiedBorder": alpha(vcs.changed, 0x99),

    // Breadcrumbs
    "breadcrumb.background": bg,
    "breadcrumb.foreground": ui.fgDim,
    "breadcrumb.focusForeground": ui.fg,
    "breadcrumb.activeSelectionForeground": ui.accent,
    "breadcrumbPicker.background": bg,

    // Activity bar — flat, active item marked by accent
    "activityBar.background": bg,
    "activityBar.foreground": ui.fg,
    "activityBar.inactiveForeground": ui.fgFaint,
    "activityBar.border": ui.border,
    "activityBar.activeBorder": ui.accent,
    "activityBar.activeBackground": overlayAccentSoft,
    "activityBarBadge.background": ui.accent,
    "activityBarBadge.foreground": bg,

    // Side bar — flat
    "sideBar.background": bg,
    "sideBar.foreground": ui.fgDim,
    "sideBar.border": ui.border,
    "sideBarTitle.foreground": ui.fg,
    "sideBarSectionHeader.background": bg,
    "sideBarSectionHeader.foreground": ui.fg,
    "sideBarSectionHeader.border": ui.border,

    // Lists & trees — selection/hover are functional states, not extra surfaces
    "list.activeSelectionBackground": alpha(ui.accent, 0x33),
    "list.activeSelectionForeground": ui.fg,
    "list.inactiveSelectionBackground": overlayHover,
    "list.inactiveSelectionForeground": ui.fg,
    "list.hoverBackground": overlayHover,
    "list.hoverForeground": ui.fg,
    "list.focusBackground": alpha(ui.accent, 0x33),
    "list.focusOutline": ui.accent,
    "list.highlightForeground": ui.accent,
    "list.errorForeground": diag.error,
    "list.warningForeground": diag.warning,
    "tree.indentGuidesStroke": ui.border,
    "listFilterWidget.background": bg,
    "listFilterWidget.outline": ui.accent,

    // Status bar — flat
    "statusBar.background": bg,
    "statusBar.foreground": ui.fgDim,
    "statusBar.border": ui.border,
    "statusBar.debuggingBackground": bg,
    "statusBar.debuggingForeground": diag.warning,
    "statusBar.noFolderBackground": bg,
    "statusBar.noFolderForeground": ui.fgDim,
    "statusBarItem.hoverBackground": overlayHover,
    "statusBarItem.remoteBackground": bg,
    "statusBarItem.remoteForeground": ui.accent,
    "statusBarItem.errorBackground": bg,
    "statusBarItem.errorForeground": diag.error,
    "statusBarItem.warningBackground": bg,
    "statusBarItem.warningForeground": diag.warning,
    "statusBarItem.prominentBackground": overlayHover,
    "statusBarItem.prominentForeground": ui.fg,

    // Panel (terminal, output, problems) — flat
    "panel.background": bg,
    "panel.border": ui.border,
    "panelTitle.activeForeground": ui.fg,
    "panelTitle.inactiveForeground": ui.fgFaint,
    "panelTitle.activeBorder": ui.accent,
    "panelSectionHeader.background": bg,
    "panelSection.border": ui.border,

    // Inputs — flat background made legible by a border (the signifier)
    "input.background": bg,
    "input.foreground": ui.fg,
    "input.border": ui.border,
    "input.placeholderForeground": ui.fgFaint,
    "inputOption.activeBorder": ui.accent,
    "inputOption.activeBackground": overlayAccentSoft,
    "inputOption.activeForeground": ui.fg,
    "inputValidation.errorBackground": bg,
    "inputValidation.errorBorder": diag.error,
    "inputValidation.warningBackground": bg,
    "inputValidation.warningBorder": diag.warning,
    "inputValidation.infoBackground": bg,
    "inputValidation.infoBorder": diag.info,

    // Dropdowns
    "dropdown.background": bg,
    "dropdown.listBackground": bg,
    "dropdown.foreground": ui.fg,
    "dropdown.border": ui.border,

    // Buttons
    "button.background": ui.accent,
    "button.foreground": bg,
    "button.hoverBackground": alpha(ui.accent, 0xDD),
    "button.secondaryBackground": ui.borderStrong,
    "button.secondaryForeground": ui.fg,
    "button.secondaryHoverBackground": ui.border,
    "checkbox.background": bg,
    "checkbox.foreground": ui.fg,
    "checkbox.border": ui.border,

    // Badges
    "badge.background": ui.accent,
    "badge.foreground": bg,

    // Scrollbar & minimap — subtle, translucent so the flat surface shows through
    "scrollbar.shadow": alpha(bg, 0x00),
    "scrollbarSlider.background": alpha(ui.borderStrong, 0x99),
    "scrollbarSlider.hoverBackground": alpha(ui.borderStrong, 0xCC),
    "scrollbarSlider.activeBackground": alpha(ui.accent, 0xAA),
    "minimap.background": bg,
    "minimap.selectionHighlight": ui.visual,
    "minimap.findMatchHighlight": ui.search,
    "minimapSlider.background": alpha(ui.borderStrong, 0x66),
    "minimapSlider.hoverBackground": alpha(ui.borderStrong, 0x99),
    "minimapSlider.activeBackground": alpha(ui.accent, 0x99),

    // Widgets (find, suggest, hover) — flat + border
    "editorWidget.background": bg,
    "editorWidget.foreground": ui.fg,
    "editorWidget.border": ui.border,
    "editorSuggestWidget.background": bg,
    "editorSuggestWidget.border": ui.border,
    "editorSuggestWidget.foreground": ui.fg,
    "editorSuggestWidget.highlightForeground": ui.accent,
    "editorSuggestWidget.selectedBackground": alpha(ui.accent, 0x33),
    "editorSuggestWidget.selectedForeground": ui.fg,
    "editorHoverWidget.background": bg,
    "editorHoverWidget.border": ui.border,
    "editorHoverWidget.foreground": ui.fg,
    "debugExceptionWidget.background": bg,
    "debugExceptionWidget.border": ui.border,

    // Peek view
    "peekView.border": ui.accent,
    "peekViewEditor.background": bg,
    "peekViewEditor.matchHighlightBackground": overlaySearchSoft,
    "peekViewResult.background": bg,
    "peekViewResult.foreground": ui.fgDim,
    "peekViewResult.selectionBackground": alpha(ui.accent, 0x33),
    "peekViewResult.matchHighlightBackground": overlaySearchSoft,
    "peekViewTitle.background": bg,
    "peekViewTitleLabel.foreground": ui.fg,
    "peekViewTitleDescription.foreground": ui.fgDim,

    // Menus
    "menu.background": bg,
    "menu.foreground": ui.fg,
    "menu.border": ui.border,
    "menu.separatorBackground": ui.border,
    "menu.selectionBackground": alpha(ui.accent, 0x33),
    "menu.selectionForeground": ui.fg,
    "menubar.selectionBackground": overlayHover,
    "menubar.selectionForeground": ui.fg,

    // Command palette / quick input
    "quickInput.background": bg,
    "quickInput.foreground": ui.fg,
    "quickInputTitle.background": bg,
    "pickerGroup.border": ui.border,
    "pickerGroup.foreground": ui.accent,
    "quickInputList.focusBackground": alpha(ui.accent, 0x33),
    "quickInputList.focusForeground": ui.fg,

    // Notifications
    "notificationCenter.border": ui.border,
    "notificationCenterHeader.background": bg,
    "notificationCenterHeader.foreground": ui.fg,
    "notifications.background": bg,
    "notifications.foreground": ui.fg,
    "notifications.border": ui.border,
    "notificationLink.foreground": ui.accent,
    "notificationsErrorIcon.foreground": diag.error,
    "notificationsWarningIcon.foreground": diag.warning,
    "notificationsInfoIcon.foreground": diag.info,

    // Git decorations
    "gitDecoration.modifiedResourceForeground": vcs.changed,
    "gitDecoration.deletedResourceForeground": vcs.removed,
    "gitDecoration.addedResourceForeground": vcs.added,
    "gitDecoration.untrackedResourceForeground": diag.ok,
    "gitDecoration.ignoredResourceForeground": ui.fgFaint,
    "gitDecoration.conflictingResourceForeground": diag.warning,
    "gitDecoration.stageModifiedResourceForeground": vcs.changed,
    "gitDecoration.stageDeletedResourceForeground": vcs.removed,

    // Diff editor
    "diffEditor.insertedTextBackground": alpha(vcs.added, 0x26),
    "diffEditor.removedTextBackground": alpha(vcs.removed, 0x26),
    "diffEditor.insertedLineBackground": alpha(vcs.added, 0x1A),
    "diffEditor.removedLineBackground": alpha(vcs.removed, 0x1A),
    "diffEditor.diagonalFill": ui.border,

    // Merge conflicts
    "merge.currentHeaderBackground": alpha(diag.info, 0x40),
    "merge.currentContentBackground": alpha(diag.info, 0x26),
    "merge.incomingHeaderBackground": alpha(ui.accent, 0x40),
    "merge.incomingContentBackground": alpha(ui.accent, 0x26),

    // Terminal — flat, ANSI palette from roles
    "terminal.background": bg,
    "terminal.foreground": ui.fg,
    "terminal.border": ui.border,
    "terminalCursor.foreground": ui.accent,
    "terminal.selectionBackground": alpha(ui.visual, 0x99),
    "terminal.ansiBlack": v.term.black,
    "terminal.ansiBrightBlack": v.term.brightBlack,
    "terminal.ansiRed": v.term.red,
    "terminal.ansiBrightRed": v.term.brightRed,
    "terminal.ansiGreen": v.term.green,
    "terminal.ansiBrightGreen": v.term.brightGreen,
    "terminal.ansiYellow": v.term.yellow,
    "terminal.ansiBrightYellow": v.term.brightYellow,
    "terminal.ansiBlue": v.term.blue,
    "terminal.ansiBrightBlue": v.term.brightBlue,
    "terminal.ansiMagenta": v.term.magenta,
    "terminal.ansiBrightMagenta": v.term.brightMagenta,
    "terminal.ansiCyan": v.term.cyan,
    "terminal.ansiBrightCyan": v.term.brightCyan,
    "terminal.ansiWhite": v.term.white,
    "terminal.ansiBrightWhite": v.term.brightWhite,

    // Misc
    "editorInlayHint.foreground": ui.fgFaint,
    "editorInlayHint.background": alpha(ui.border, 0x00),
    "editorCodeLens.foreground": ui.fgFaint,
    "editorBracketHighlight.foreground1": v.syntax.special1,
    "editorBracketHighlight.foreground2": v.syntax.identifier,
    "editorBracketHighlight.foreground3": v.syntax.fun,
    "editorBracketHighlight.unexpectedBracket.foreground": diag.error,
    "problemsErrorIcon.foreground": diag.error,
    "problemsWarningIcon.foreground": diag.warning,
    "problemsInfoIcon.foreground": diag.info,
    "textLink.foreground": ui.accent,
    "textLink.activeForeground": alpha(ui.accent, 0xDD),
    "textPreformat.foreground": v.syntax.identifier,
    "textBlockQuote.background": overlayHover,
    "textBlockQuote.border": ui.accent,
    "textCodeBlock.background": overlayHover,
    "walkThrough.embeddedEditorBackground": bg,
  };
}

module.exports = { workbench, alpha };
