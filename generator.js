// generator.js (ESM)
export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function buildBreak(cues, count) {
  const steps = [];
  for (let i = 0; i < count; i++) {
    steps.push(pick(cues));
  }
  return steps;
}