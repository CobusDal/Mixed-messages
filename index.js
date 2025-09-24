// index.js (CommonJS)
const fs = require('fs');
const path = require('path');
const { buildFullRoutine } = require('./generator');

// -------- CLI args --------
const args = process.argv.slice(2);
const hasFlag = f => args.includes(f);
const getFlag = key => {
  const i = args.indexOf(key);
  return i !== -1 ? args[i + 1] : undefined;
};

const noEquipment = hasFlag('--no-equipment');
const walkFlag = (getFlag('--walk') || 'yes').toLowerCase();
const walk = walkFlag !== 'no';
const breaks = Number(getFlag('--breaks')) || 3;
const seedVal = getFlag('--seed'); // string or number ok
const outPath = getFlag('--out');

// -------- Build --------
const output = buildFullRoutine({
  breaks,
  walk,
  noEquipment,
  seed: seedVal
});

// -------- Print --------
console.log(output);

// -------- Optional save to file --------
if (outPath) {
  const outAbs = path.resolve(process.cwd(), outPath);
  fs.writeFileSync(outAbs, output + '\n', 'utf8');
  console.log(`\nSaved to: ${outAbs}`);
}