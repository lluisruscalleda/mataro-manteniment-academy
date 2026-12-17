/**
 * Comprova la fórmula de preparació Q = (A - E/4) × P / N
 * amb P = 10 i N = 20. Les preguntes en blanc no entren a A ni a E.
 */

function scoreTheoretical(correct, wrong, maxPoints = 10, scorable = 20) {
  if (correct < 0 || wrong < 0) throw new Error("Els recomptes no poden ser negatius");
  if (correct + wrong > scorable) throw new Error("Encerts i errors superen les preguntes puntuables");
  return ((correct - wrong / 4) * maxPoints) / scorable;
}

const cases = [
  { correct: 20, wrong: 0, expected: 10, label: "tot encertat" },
  { correct: 0, wrong: 0, expected: 0, label: "tot en blanc" },
  { correct: 10, wrong: 0, expected: 5, label: "mínim just, sense errors" },
  { correct: 12, wrong: 8, expected: 5, label: "12 encerts i 8 errors" },
  { correct: 10, wrong: 4, expected: 4.5, label: "queda per sota del 5" },
  { correct: 0, wrong: 20, expected: -2.5, label: "la fórmula pot ser negativa" },
  { correct: 16, wrong: 4, expected: 7.5, label: "16 encerts i 4 errors" },
];

let failed = 0;
for (const item of cases) {
  const got = scoreTheoretical(item.correct, item.wrong);
  if (Math.abs(got - item.expected) > 1e-9) {
    failed += 1;
    console.error(`FAIL ${item.label}: esperat ${item.expected}, obtingut ${got}`);
  }
}

if (scoreTheoretical(10, 0) !== 5) {
  failed += 1;
}

try {
  scoreTheoretical(19, 2);
  failed += 1;
  console.error("FAIL: havia de rebutjar encerts + errors > 20");
} catch {
  // esperat
}

if (failed > 0) {
  process.exit(1);
}

console.log(`test_score: ${cases.length} casos correctes`);
