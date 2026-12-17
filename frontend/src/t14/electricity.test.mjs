import assert from "node:assert/strict";
import test from "node:test";
import { calculate, format, initialValues, labs } from "./electricity.ts";

function read(id, ...inputs) {
  const result = calculate(id, inputs.map(String));
  assert.equal(result.invalid, -1);
  return result.readings.map(([, value]) => value);
}

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) <= 1e-12 * Math.max(1, Math.abs(expected)), `${actual} ≠ ${expected}`);
}

test("deu laboratoris amb predefinits i extrems finits", () => {
  assert.equal(Object.keys(labs).length, 10);
  for (const [id, { fields }] of Object.entries(labs)) {
    for (const inputs of [initialValues(id), fields.map(f => f.min), fields.map(f => f.max)]) {
      assert.ok(read(id, ...inputs).every(Number.isFinite));
    }
  }
});

test("Ohm: coma decimal, conductància i tensió nul·la", () => {
  assert.deepEqual(read("ohm", "2,5", 50), [0.05, 0.02]);
  assert.deepEqual(read("ohm", 0, 4), [0, 0.25]);
});

test("potència en CC i consum: les escales són coherents", () => {
  assert.deepEqual(read("power", 48, 2), [96, 0.096]);
  assert.deepEqual(read("energy", 750, 40), [500, 0.5, 1800000]);
  assert.deepEqual(read("energy", 1000, 0), [0, 0, 0]);
});

test("sèrie i paral·lel: repartiments amb resistències desiguals", () => {
  assert.deepEqual(read("series", 24, 4, 8), [12, 2, 8, 16]);
  assert.deepEqual(read("parallel", 12, 6, 3), [2, 6, 2, 4]);
});

test("mixt: conserva tensions i corrents sense arrodonir valors intermedis", () => {
  const [r, current, first, block, left, right] = read("mixed", 30, 3, 12, 6);
  assert.equal(r, 7);
  near(current, 30 / 7);
  near(left, 10 / 7);
  near(left + right, current);
  near(first + block, 30);
  near(first * current + block * (left + right), 900 / 7);
});

test("Joule: el corrent intervé al quadrat", () => {
  assert.deepEqual(read("joule", 2, 6, 10), [240, 24]);
  assert.deepEqual(read("joule", 4, 6, 10), [960, 96]);
});

test("conversions: prefixos i retorn d'energia", () => {
  const expected = [0.001, 1000, 1e-6, 1000, 1e6, 0.001, 0.001, 0.001, 3600000, 1 / 3600000, 1 / 60, 3600, 0.001, 1000];
  expected.forEach((scale, index) => near(read("units", index, 1)[0], scale));
  near(read("units", 9, read("units", 8, 0.125)[0])[0], 0.125);
  assert.notEqual(format(1e-10), format(0));
});

test("CA: potències, període, límits de FP i factor de línia", () => {
  const [p, s, q, t] = read("ac", 0, 230, 4, "0,8", 50);
  assert.deepEqual([p, s, t], [736, 920, 20]);
  near(q, 552);
  near(read("ac", 1, 400, 5, 0.75, 50)[0], 1500 * Math.sqrt(3));
  assert.equal(read("ac", 1, 400, 5, 1, 50)[2], 0);
  assert.equal(read("ac", 0, 230, 2, 0, 50)[0], 0);
});

test("indicadors: tensió local, corrent comú i resistència aïllada", () => {
  assert.deepEqual(read("meter", 0, 0, 24, 6, 12), [8]);
  assert.deepEqual(read("meter", 0, 1, 24, 6, 12), [16]);
  assert.deepEqual(read("meter", 1, 1, 24, 6, 12), [24 / 18]);
  assert.deepEqual(read("meter", 2, 1, "", "", 12), [12]);
});

test("no es publiquen resultats amb entrades buides, invàlides o fora de rang", () => {
  for (const raw of ["", " ", "NaN", "Infinity", "−2", "-1", "0", "0,009", "1e2", "1,2.3", "1000001"]) {
    assert.deepEqual(calculate("ohm", ["12", raw]), { invalid: 1 });
  }
  assert.deepEqual(calculate("ac", ["1", "400", "4", "1,01", "50"]), { invalid: 3 });
  assert.deepEqual(calculate("ac", ["0", "230", "4", "1", "0"]), { invalid: 4 });
  assert.deepEqual(calculate("units", ["0.5", "100"]), { invalid: 0 });
  assert.deepEqual(calculate("units", ["99", "1"]), { invalid: 0 });
});
