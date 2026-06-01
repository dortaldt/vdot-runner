'use strict';
const assert = require('assert');
const v = require('../index.js');

// 20:00 5K -> VDOT ~49.8
const vdot = v.vdotFromRace(5000, 20 * 60);
assert.ok(vdot > 49 && vdot < 51, `VDOT out of range: ${vdot}`);

// Daniels predicts a slower marathon than 8x the 5K time
const mar = v.predictTimeDaniels(42195, vdot);
assert.ok(mar > 3 * 3600 && mar < 3.5 * 3600, `marathon prediction off: ${v.formatTime(mar)}`);

// Riegel 5K -> 10K is a bit more than double
const tenk = v.predictTimeRiegel(5000, 20 * 60, 10000);
assert.ok(tenk > 2400 && tenk < 2600, `10K prediction off: ${v.formatTime(tenk)}`);

// training paces ordered easy slowest -> repetition fastest
const p = v.trainingPaces(vdot);
assert.ok(p.easy > p.marathon && p.marathon > p.threshold && p.threshold > p.interval && p.interval > p.repetition,
  'training paces not ordered correctly');

console.log('All tests passed.');
console.log('VDOT(20:00 5K) =', vdot.toFixed(1));
console.log('Predicted marathon =', v.formatTime(mar));
console.log('Easy pace =', v.formatPace(p.easy) + '/km');
