import { test } from "node:test";
import assert from "node:assert/strict";
import { incidents } from "./cases.ts";
import { complete, initialReview, reviewIncident } from "./diagnosis.ts";

test("Els expedients tenen identificadors únics i no barregen observacions", () => {
  assert.equal(new Set(incidents.map(item => item.id)).size, incidents.length);
  const [first, second] = incidents;
  assert.equal(reviewIncident(first, initialReview, { type: "inspect", point: second.route[0] }), initialReview);
});

for (const incident of incidents) {
  test(`${incident.place}: evidències, correcció, reintent i reinici`, () => {
    assert.equal(incident.route.length, 4);
    assert.equal(new Set(incident.route.map(point => point.label)).size, 4);
    assert.equal(incident.choices.filter(choice => choice.valid).length, 1);
    const decide = choice => ({ type: "decide", choice });
    let state = initialReview;
    for (const point of incident.route.toReversed()) {
      assert.equal(complete(incident, state), false);
      assert.equal(reviewIncident(incident, state, decide(incident.choices[0])), state);
      const previousCount = state.inspected.length;
      state = reviewIncident(incident, state, { type: "inspect", point });
      state = reviewIncident(incident, state, { type: "inspect", point });
      assert.equal(state.inspected.length, previousCount + 1);
      assert.equal(state.inspected.at(-1), point);
    }
    assert.ok(complete(incident, state));
    for (const choice of incident.choices) {
      state = reviewIncident(incident, state, decide(choice));
      assert.equal(state.answer, choice);
      assert.ok(state.answer.reason);
    }
    assert.equal(reviewIncident(incident, state, { type: "reset" }), initialReview);
    assert.equal(initialReview.inspected.length, 0);
  });
}
