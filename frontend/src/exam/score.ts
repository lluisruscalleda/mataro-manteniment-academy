/** Fórmula de les bases específiques: Q = (A - E/4) × P / N. */
export function scoreTheoretical(
  correct: number,
  wrong: number,
  maxPoints = 10,
  scorable = 20,
): number {
  if (correct < 0 || wrong < 0) {
    throw new Error("Els recomptes no poden ser negatius");
  }
  if (correct + wrong > scorable) {
    throw new Error("Encerts i errors superen les preguntes puntuables");
  }
  return ((correct - wrong / 4) * maxPoints) / scorable;
}

export function formatGrade(value: number): string {
  return value.toLocaleString("ca-ES", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  });
}
