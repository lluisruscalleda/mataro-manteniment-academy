import assert from "node:assert/strict";
import test from "node:test";
import { assess, stages } from "./diagnosis.ts";
import { incidents } from "./incidents.ts";

const expected = {
  "17-01": [1, 2, 0, 1],
  "17-02": [2, 0, 1, 2],
  "17-03": [0, 1, 2, 0],
  "17-04": [1, 0, 2, 1],
};

test("Quatre avisos diferenciats, amb les quatre decisions", () => {
  assert.deepEqual(incidents.map(({ code }) => code), Object.keys(expected));
  assert.deepEqual(stages.map(({ id }) => id), ["risk", "evidence", "scope", "referral"]);
});

for (const incident of incidents) {
  test(`${incident.title}: només una derivació completa entre 81 combinacions`, () => {
    const empty = assess(incident, {});
    assert.equal(empty.pending, 4);
    assert.equal(empty.ready, false);
    assert.equal(assess(incident, { risk: 0 }).pending, 3);
    for (const { options, reason } of Object.values(incident.decisions)) {
      assert.equal(new Set(options).size, 3);
      assert.ok(reason.trim());
    }
    let accepted = 0;
    for (let i = 0; i < 81; i++) {
      const choices = i.toString(3).padStart(4, "0").split("").map(Number);
      const answers = Object.freeze(Object.fromEntries(stages.map(({ id }, j) => [id, choices[j]])));
      const result = assess(incident, answers);
      const correct = choices.map((choice, j) => choice === expected[incident.code][j]);
      assert.equal(result.pending, 0);
      assert.deepEqual(result.feedback.map((item) => item.correct), correct);
      assert.equal(result.score, correct.filter(Boolean).length);
      assert.equal(result.ready, correct.every(Boolean));
      if (result.ready) accepted++;
    }
    assert.equal(accepted, 1);
  });
}
