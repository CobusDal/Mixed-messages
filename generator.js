// generator.js (CommonJS)
// Clinical, gentle, no-fear language. Programmers as audience.

// ---------- RNG (seedable) ----------

function stringHash(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
function makeRng(seed) {
  if (!seed && seed !== 0) return Math.random; // default
  const s = typeof seed === 'string' ? stringHash(seed) : (seed >>> 0);
  return mulberry32(s);
}

// ---------- helpers ----------
function pick(arr, rand) {
  return arr[Math.floor(rand() * arr.length)];
}

// ---------- cue libraries ----------
const postureCues = [
  "Posture reset: stand tall or sit on sit-bones; crown long, ribs quiet.",
  "Seated alignment: feet flat, pelvis neutral; shoulders relaxed.",
  "Screen check: eyes level with upper third; forearms supported.",
  "Jaw/face: unclench, soften tongue; breathe calm.",
  "Weight balance: equal left–right through feet or sit-bones."
];

const breathingCues = [
  "Nasal breathing 4-in / 6-out; shoulders quiet; 6–8 cycles.",
  "360° rib breath: inhale into sides/back, gentle abdominal draw on exhale; 8 cycles.",
  "Box breath 4-4-4-4 (inhale-hold-exhale-hold) for 4 cycles.",
  "Soft exhale through pursed lips; steady cadence for 60–90s."
];

const mobilityCues = [
  "Thoracic rotation: small L/R turns within comfort, 6/side.",
  "Hip shift: slow side-to-side weight shift, pelvis level, 45–60s.",
  "Neck nods/turns: gentle range, smooth tempo, 4–6 reps.",
  "Shoulder rolls: up-back-down, 6 reps; then reverse."
];

const mobilityCuesNoEquip = [
  "Standing march in place, light arm swing, 60–90s.",
  "Ankle pumps: rise onto toes, lower with control, 12 reps.",
  "Pelvic clocks: gentle tilt/untuck while standing, 8–10 reps.",
  "Arm swings: cross/open, small comfortable range, 30–45s."
];

const walkBreaks = [
  "Walk: 60–90s; short steps, arms swing, eyes at horizon."
];
const walkAlternatives = [
  "Movement snack: march in place 60–90s; shoulders easy."
];

const hygieneCues = [
  "Hydration: 200–300 ml water; blink/eye-focus shifts 20s.",
  "Timer: 25–30 min focus block; repeat breaks next cycle."
];

const microRoutineBlocks = (propLabel) => [
  `1) Core: gentle abdominal draw on exhale, relax on inhale — 10–12 breaths.`,
  `2) Hip hinge (${propLabel} optional): small range, spine long — 8–10 reps.`,
  `3) Thoracic opener (${propLabel} optional): hands on ribs or behind head — 6 small extensions.`,
  `4) Finisher: easy walk or standing weight shifts 2 min.`
];

// props options; if no-equipment, we still display neutral language
const props = ['chair', 'wall', 'desk', 'no equipment'];

// ---------- builders ----------
function buildBreak(rand, { noEquipment = false } = {}) {
  const prop = pick(props, rand);
  const items = [];

  // one from each category for variety
  items.push(pick(postureCues, rand));
  items.push(pick(breathingCues, rand));
  items.push(noEquipment ? pick(mobilityCuesNoEquip, rand) : pick(mobilityCues, rand));

  // occasionally add a hygiene cue
  if (rand() < 0.4) items.push(pick(hygieneCues, rand));

  // append prop hint only if helpful and not forcing gear
  const propHint = (prop !== 'no equipment') ? ` (near ${prop})` : '';
  items[0] = items[0] + propHint;

  return items;
}

function buildWalkOrAlt(rand, { walk = true } = {}) {
  return walk ? pick(walkBreaks, rand) : pick(walkAlternatives, rand);
}

function buildMicroRoutine(rand, { noEquipment = false } = {}) {
  const propLabel = noEquipment ? 'bodyweight' : 'support';
  return microRoutineBlocks(propLabel);
}

// Main routine: N breaks + micro routine
function buildFullRoutine({
  breaks = 3,
  walk = true,
  noEquipment = false,
  seed
} = {}) {
  const rand = makeRng(seed);
  const lines = [];

  const header = `Clinical sequence for programmers — gentle, concise.
(Discomfort is your guide; adjust range or stop if not helpful.)`;
  lines.push(header);

  for (let i = 1; i <= breaks; i++) {
    lines.push(`\nBreak ${i}:`);
    const items = buildBreak(rand, { noEquipment });
    for (const it of items) lines.push(`• ${it}`);

    // put a walk/alt cue in Break 3 by default, otherwise 1/3 chance
    if (i === 3 || (i !== 3 && rand() < 0.33)) {
      lines.push(`• ${buildWalkOrAlt(rand, { walk })}`);
    }
  }

  lines.push(`\nMicro routine (2–4 min):`);
  for (const step of buildMicroRoutine(rand, { noEquipment })) {
    lines.push(step);
  }

  return lines.join('\n');
}

module.exports = {
  buildFullRoutine
};