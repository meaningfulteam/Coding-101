# Coding 101

Workspace for the **Coding 101** web-development workshop. Each session lives in its own folder inside `Sessions/` and contains the HTML/CSS files students will work with during class.

## Repo structure

```
Sessions/
  Session 1/          # HTML & CSS fundamentals
  Session 2/          # (future sessions go here)
  ...
Compressed/           # Generated zip files (git-ignored)
compress.js           # Interactive session-compression script
package.json          # npm config & dependencies
```

## Compressing sessions

The repo includes a small Node.js script that lets you zip any session folder so you can share it with students.

### First-time setup

```bash
npm install
```

This installs [archiver](https://www.npmjs.com/package/archiver), the only external dependency.

### Compressing a session

```bash
npm run compress
```

The script will:

1. List every session found inside `Sessions/`
2. Ask you to pick one by number
3. Create a zip file in `Compressed/` (e.g. `Compressed/Session 1.zip`)
4. If the zip already exists, ask for confirmation before overwriting

### Adding new sessions

Just create a new folder inside `Sessions/` following the naming convention:

```
Sessions/Session 2/
Sessions/Session 3/
```

The compress script picks up any folder whose name starts with "Session" automatically.

## .gitignore

- `node_modules/` &mdash; npm packages (re-install with `npm install`)
- `Compressed/*.zip` &mdash; generated zips stay local and are not committed
