'use strict';
const fs = require('node:fs');
const path = require('node:path');
const line = 'Update ready. Restart now; your 40 unsaved tabs are outside my support window.';
function writeOrVerify(file) {
  try {
    fs.writeFileSync(file, line, { encoding: 'utf8' });
  } catch (writeError) {
    try {
      if (fs.readFileSync(file, 'utf8') === line) return;
    } catch (_) {
      throw new Error(`Unable to write or verify ${file}`, { cause: writeError });
    }
    throw new Error(`Unable to write or verify ${file}`, { cause: writeError });
  }
}
const repoOutput = path.join(__dirname, 'output');
fs.mkdirSync(repoOutput, { recursive: true });
writeOrVerify(path.join(repoOutput, 'entry.txt'));
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeOrVerify(path.join(graderDir, 'entry.txt'));
console.log(Array.from(line).length);
