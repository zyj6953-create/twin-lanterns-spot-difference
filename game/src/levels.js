// The campaign: six scenes of rising difficulty, each a painter plus the
// list of differences the twin panel applies.

import { harborLevel } from './scenes/harbor.js';
import { bakeryLevel } from './scenes/bakery.js';
import { campLevel } from './scenes/camp.js';
import { gardenLevel } from './scenes/garden.js';
import { cityLevel } from './scenes/city.js';
import { reefLevel } from './scenes/reef.js';

export const LEVELS = [
  harborLevel,
  bakeryLevel,
  campLevel,
  gardenLevel,
  cityLevel,
  reefLevel,
];

// Screenshot presets: mid-game states that show found markers, several
// differences still hiding, and the remaining counter, per scene.
export const SHOT_PRESETS = {
  1: { level: 0, found: ['flag', 'sail'], score: 1250, combo: 3, timeLeft: 84 },
  2: { level: 1, found: ['cherry', 'lamp', 'bow'], score: 2480, combo: 4, timeLeft: 96 },
  3: { level: 2, found: ['owl', 'moon', 'star'], score: 3710, combo: 2, timeLeft: 71, hintOn: 'mallow' },
  4: { level: 5, found: ['turtle', 'gem', 'jelly', 'starfish'], score: 6840, combo: 5, timeLeft: 118 },
  5: { level: 3, found: ['teapot', 'dogspot', 'parasol'], score: 4620, combo: 3, timeLeft: 102 },
  6: { level: 4, found: ['umbrella', 'duck', 'traffic'], score: 5490, combo: 4, timeLeft: 88 },
};
