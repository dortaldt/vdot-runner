# vdot-runner

Running performance math in plain JavaScript, with zero dependencies.

Turn one race result into a **VDOT fitness score**, **predicted times** at any distance, and **Daniels training paces**. It implements two published models:

- **Daniels & Gilbert (1979)** oxygen-cost / VDOT model
- **Riegel (1981)** endurance power law

All distances are in metres, times in seconds, and paces in seconds per kilometre, so the library stays unit-agnostic and you format at the edges.

## Install

```bash
npm install vdot-runner
```

Or just copy `index.js`. It has no dependencies.

## Usage

```js
const vdot = require('vdot-runner');

// Fitness score from a 20:00 5K
const score = vdot.vdotFromRace(5000, 20 * 60);
console.log(score.toFixed(1)); // 49.8

// Predicted marathon (Daniels model)
const marathon = vdot.predictTimeDaniels(42195, score);
console.log(vdot.formatTime(marathon)); // 3:11:17

// Predicted 10K from the 5K (Riegel)
const tenK = vdot.predictTimeRiegel(5000, 20 * 60, 10000);
console.log(vdot.formatTime(tenK)); // 41:37

// Training paces (seconds per km)
const p = vdot.trainingPaces(score);
console.log(vdot.formatPace(p.easy) + '/km');       // 5:08/km
console.log(vdot.formatPace(p.threshold) + '/km');  // 4:18/km
```

## API

| Function | Returns |
|---|---|
| `vdotFromRace(distanceMeters, timeSeconds)` | VDOT score |
| `predictTimeDaniels(distanceMeters, vdot)` | finish time, seconds |
| `predictTimeRiegel(fromD, fromT, toD, exponent = 1.06)` | finish time, seconds |
| `trainingPaces(vdot)` | `{ easy, marathon, threshold, interval, repetition }` in sec/km |
| `velocityAtPct(vdot, pct)` | velocity, m/min |
| `perKmToPerMile(secPerKm)` | sec/mile |
| `formatTime(sec)` / `formatPace(sec)` | display strings |

## How the models work

The Daniels model goes through physiology: an oxygen-cost equation for a given velocity, and a curve for the fraction of VO2max you can hold for a given duration. From a race it derives VDOT, then solves for the time at another distance where demand meets capacity. Riegel fits a simple power law (`T2 = T1 * (D2/D1)^1.06`) to race data. The two agree closely for trained runners over moderate distance jumps and both overestimate amateur marathons, which is worth keeping in mind when you use the predictions.

## Where this comes from

These are the same formulas behind the free [VDOT calculator](https://runnerapp.pro/tools/vdot-calculator) and [race time predictor](https://runnerapp.pro/tools/race-time-predictor) at runnerapp.pro, and the [Smart Runner](https://runnerapp.pro) adaptive training app for iPhone and Apple Watch. I pulled the math out into a standalone library because people kept asking for it.

## References

- Daniels, J. & Gilbert, J. (1979). *Oxygen Power: Performance Tables for Distance Runners.*
- Daniels, J. (2021). *Daniels' Running Formula* (4th ed.). Human Kinetics.
- Riegel, P. S. (1981). "Athletic Records and Human Endurance." *American Scientist,* 69(3).

## License

MIT
