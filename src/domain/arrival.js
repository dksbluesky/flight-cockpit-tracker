import { localOffsetMeters } from './camera.js';

// Position can suggest a runway end near the airport, but cannot confirm ATC clearance.
export function suggestedRunway(aircraft, airport, runwayEnds) {
  if (!aircraft || !airport) return null;
  return runwayEnds.filter((end) => end.airport === airport).map((end) => {
    const offset = localOffsetMeters(aircraft, end);
    return { end, distanceM: offset ? Math.hypot(offset.eastM, offset.northM) : Infinity };
  }).filter(({ distanceM }) => distanceM <= 60 * 1852)
    .sort((a, b) => a.distanceM - b.distanceM)[0]?.end || null;
}
