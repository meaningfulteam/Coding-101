const fs = require("fs");
const path = require("path");
const readline = require("readline");
const archiver = require("archiver");

const ROOT = __dirname;
const SESSIONS_DIR = path.join(ROOT, "Sessions");
const OUT_DIR = path.join(ROOT, "Compressed");

function ask(rl, question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function main() {
  if (!fs.existsSync(SESSIONS_DIR)) {
    console.log('No "Sessions" folder found.');
    process.exit(0);
  }

  const entries = fs.readdirSync(SESSIONS_DIR, { withFileTypes: true });
  const sessions = entries
    .filter((e) => e.isDirectory() && /^Session \d+/i.test(e.name))
    .map((e) => e.name)
    .sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)[0], 10);
      const numB = parseInt(b.match(/\d+/)[0], 10);
      return numA - numB;
    });

  if (sessions.length === 0) {
    console.log("No session folders found.");
    process.exit(0);
  }

  console.log("\nAvailable sessions:\n");
  sessions.forEach((name, i) => {
    console.log(`  ${i + 1}. ${name}`);
  });
  console.log();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const answer = await ask(rl, "Pick a session number: ");
    const index = parseInt(answer, 10) - 1;

    if (isNaN(index) || index < 0 || index >= sessions.length) {
      console.log("Invalid selection.");
      process.exit(1);
    }

    const selected = sessions[index];
    const zipPath = path.join(OUT_DIR, `${selected}.zip`);

    if (fs.existsSync(zipPath)) {
      const confirm = await ask(
        rl,
        `"${selected}.zip" already exists. Overwrite? (y/n): `
      );
      if (confirm.toLowerCase() !== "y") {
        console.log("Cancelled.");
        process.exit(0);
      }
    }

    rl.close();

    fs.mkdirSync(OUT_DIR, { recursive: true });

    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 9 } });

    output.on("close", () => {
      console.log(`\nCreated: ${zipPath} (${archive.pointer()} bytes)`);
    });

    archive.on("error", (err) => {
      throw err;
    });

    archive.pipe(output);
    archive.directory(path.join(SESSIONS_DIR, selected), selected);
    await archive.finalize();
  } catch (err) {
    rl.close();
    throw err;
  }
}

main();
