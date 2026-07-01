# Change Log

All notable changes to the "kanagawa-flat" extension are documented here.
Format based on [Keep a Changelog](http://keepachangelog.com/).

## [0.1.0]

### Added

- Three flat flavors: **Kanagawa Wave Flat**, **Kanagawa Dragon Flat** and
  **Kanagawa Lotus Flat**.
- Single-background ("flat") workbench: every region shares one background,
  with borders, foreground weight and translucent overlays restoring legibility.
- Syntax and semantic token colors transcribed from `rebelot/kanagawa.nvim`,
  preserving each color's original role per variant.
- Build pipeline (`src/`) generating the theme files from a single source of
  truth (`npm run build`).
