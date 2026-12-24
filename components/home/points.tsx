import type { Point } from "./content";

export function Points({ points }: { points: Point[] }) {
  return (
    <ul>
      {points.map((point) =>
        typeof point === "string" ? (
          <li key={point}>{point}</li>
        ) : (
          <li key={point[0]}>
            <strong>{point[0]}:</strong> {point[1]}
          </li>
        ),
      )}
    </ul>
  );
}
