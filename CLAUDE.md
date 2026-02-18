# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Teaching workspace for a **Coding 101** web-development workshop (Spanish-language). Each class session has its own folder with standalone HTML/CSS files students work through.

## Repository structure

```
Sessions/           <- all session folders live here
  Session 1/        <- HTML & CSS fundamentals (index.html + styles.css)
  Session N/        <- future sessions follow the same pattern
Compressed/         <- zip output directory (zips are git-ignored)
compress.js         <- Node.js script to zip a session for distribution
package.json        <- only dependency: archiver
```

## Commands

```bash
npm install          # install dependencies (archiver)
npm run compress     # interactive prompt to zip a session into Compressed/
```

There is no build step, linter, or test suite. The session folders contain plain HTML/CSS meant to be opened directly in a browser.

## Key conventions

- Session folders must be inside `Sessions/` and named `Session N` (the compress script matches `/^Session \d+/i`)
- The compress script (`compress.js`) uses Node.js built-in `readline` for interactive prompts and `archiver` for zip creation
- `Compressed/*.zip` and `node_modules/` are git-ignored; `Compressed/.gitkeep` keeps the directory tracked
- Session HTML/CSS is written in **Spanish** with detailed CSS comments explaining concepts to students — preserve this when editing
