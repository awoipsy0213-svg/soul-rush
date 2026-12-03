const fs = require('node:fs');
const path = require('node:path');

const classic = path.join(__dirname, '..', 'classic');
const htmlPath = path.join(classic, 'index.html');
const cssPath = path.join(classic, 'styles', 'regional-atmosphere.css');

function main(args) {
  const check = args[0] === '--check';
  if (args.length > (check ? 1 : 0)) {
    throw new Error('Usage: node scripts/sync-classic-css.cjs [--check]');
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  const markers = [...html.matchAll(/^\/\* (BEGIN|END) regional-atmosphere\.css \*\/\r?\n/gm)];
  if (markers.length !== 2 || markers[0][1] !== 'BEGIN' || markers[1][1] !== 'END') {
    throw new Error('Expected one ordered pair of regional-atmosphere.css markers in classic/index.html.');
  }

  const [start, end] = markers;
  const newline = start[0].endsWith('\r\n') ? '\r\n' : '\n';
  const css = fs.readFileSync(cssPath, 'utf8').replace(/\r?\n/g, newline);
  if (!css.endsWith(newline)) {
    throw new Error('classic/styles/regional-atmosphere.css must end with a newline.');
  }
  const contentStart = start.index + start[0].length;
  const updated = html.slice(0, contentStart) + css + html.slice(end.index);
  if (updated === html) {
    console.log('Classic regional atmosphere CSS is synchronized.');
  } else if (check) {
    throw new Error('Classic regional atmosphere CSS is out of sync. Run node scripts/sync-classic-css.cjs.');
  } else {
    fs.writeFileSync(htmlPath, updated);
    console.log('Updated regional atmosphere CSS in classic/index.html.');
  }
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
