// index.js

import { pick, buildBreak } from './generator.js';



// Cue libraries
const postureCues = [
  "Sit upright with feet flat on the ground.",
  "Uncross your legs and rest both feet evenly.",
  "Gently draw shoulders back and down.",
  "Adjust screen height so your eyes meet the top third.",
  "Let your jaw unclench and rest naturally."
];

const breathingCues = [
  "Inhale slowly through your nose for 4 seconds.",
  "Exhale gently through pursed lips for 6 seconds.",
  "Notice the air moving at the tip of your nose.",
  "Pause at the top of your breath, then release smoothly.",
  "Keep shoulders relaxed while you breathe."
];

const mobilityCues = [
  "Slowly turn your head left, pause, then right.",
  "Shrug your shoulders up and roll them back.",
  "Open your chest by interlacing fingers behind your back.",
  "Reach arms overhead and stretch gently upward.",
  "Twist gently at the waist, looking over your shoulder."
];

const microRoutineCues = [
  "Stand up from your desk.",
  "Walk slowly for 30 seconds.",
  "Do 5 gentle squats.",
  "Roll down through your spine and return to standing.",
  "Shake out your arms and hands."
];

// Function to build full routine: 3 breaks + 1 micro routine
function buildFullRoutine() {
  const routine = [];

  // 3 short breaks (mix of posture, breathing, mobility)
  for (let i = 1; i <= 3; i++) {
    routine.push(`--- Break ${i} ---`);
    routine.push(...buildBreak([...postureCues, ...breathingCues, ...mobilityCues], 3));
  }

  // Micro routine
  routine.push("--- Micro Routine ---");
  routine.push(...buildBreak(microRoutineCues, 4));

  return routine;
}

// Run program
const routine = buildFullRoutine();
console.log("Back Pain Relief Cues for Programmers\n");
routine.forEach(step => console.log("• " + step));