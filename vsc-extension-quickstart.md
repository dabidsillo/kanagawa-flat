# Quick start

## What's in the folder

- `package.json` — manifest declaring the three contributed themes.
- `src/` — the source of truth. Theme files are generated from here.
- `themes/` — generated theme JSON files loaded by VS Code (do not hand-edit).

## Run it

- Press `F5` to open a new Extension Development Host window with the themes loaded.
- Open the theme picker: `Preferences: Color Theme` (`Ctrl+K Ctrl+T`) and pick
  **Kanagawa Wave / Dragon / Lotus Flat**.

## Make changes

1. Edit the source in `src/` — colors in `palette.js`, role mappings in
   `roles.js`, scopes in `tokens.js`, workbench in `workbench.js`.
2. Run `npm run build` to regenerate `themes/`.
3. Reload the Extension Development Host (`Ctrl+R`) to see the result.

To inspect which scope a token uses, run `Developer: Inspect Editor Tokens and
Scopes` from the Command Palette.

## Publish

See https://code.visualstudio.com/api/working-with-extensions/publishing-extension
