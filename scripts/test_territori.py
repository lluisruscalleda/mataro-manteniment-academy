"""Contrasta les claus territorials del T13 amb la instantània, sense xarxa."""
import json
import re
import unittest

from shapely.geometry import shape

from territori import ROOT, OUT, RAW, rows, snapshot


def read(path):
    return json.loads(path.read_text())


data = read(OUT / "atles.json")
items = {p["id"]: p for p in data["items"]}
districts = {p["name"]: shape(p["geometry"]) for p in items.values() if p["category"] == "Barris"}


class Territory(unittest.TestCase):
    def test_provenance(self):
        snapshot(False)
        self.assertEqual(len(items), len(data["items"]))
        self.assertEqual(len(districts), 11)
        registry = read(OUT / "fonts.json")
        self.assertEqual(len(registry), len({r["id"] for r in registry}))
        self.assertTrue(set(data["sources"].values()) <= {r["url"] for r in registry})
        via = {row["CODI"]: row for row in rows("carrer.csv")}
        points = {(r["NOM"].strip(), r["ADRECA"].strip(), r["CATEGORIA"], r["LAT"], r["LNG"])
                  for r in rows("equipaments_tots.csv")}
        for key, item in items.items():
            if key.startswith("v"):
                original = via[key[1:]]
                self.assertEqual(original["NOM_LLARG"].strip(), item["name"])
                if not original["WKT"]:
                    self.assertIsNone(item["geometry"])
            if key.startswith("e") and item["geometry"]:
                lon, lat = item["geometry"]["coordinates"]
                self.assertIn((item["name"], item["address"], item["category"], str(lat), str(lon)), points)
                self.assertEqual(item["districts"], [n for n, polygon in districts.items()
                                                     if polygon.contains(shape(item["geometry"]))])

    def test_context(self):
        profile = read(RAW / "idescat.json")["fitxes"]
        self.assertEqual(profile["cols"]["col"][0]["content"], "Mataró")
        surface = profile["gg"]["g"][0]["tt"]["t"]["ff"]["f"][0]
        self.assertEqual((surface["id"], surface["r"], surface["v"].split(",")[0]), ("f271", "2026 (p)", "22.53"))
        census = next(t for t in profile["gg"]["g"][1]["tt"]["t"] if t["id"] == "t195")
        self.assertEqual(census["r"], "2026")
        self.assertEqual(census["ff"]["f"][-1]["v"].split(",")[0], "132549")

    def test_exercises(self):
        tasks = read(OUT / "practica.json")
        for case in tasks["exam"]:
            self.assertIn(case["target"], case["choices"])
            self.assertIsNotNone(items[case["target"]]["geometry"])
            self.assertEqual(4, len({str(items[k][case["field"]]) for k in case["choices"]}))
        for job in tasks["jobs"]:
            self.assertIn(items[job["target"]]["address"].split(". ")[0].lower(), job["description"].lower())

    def test_bank(self):
        checked = 0
        for lesson in read(ROOT / "datasets/syllabus.json")["topics"][12]["lessons"]:
            for q in read(ROOT / lesson["questions"])["questions"]:
                if "territoryIds" not in q:
                    continue
                checked += 1
                group = [items[key] for key in q["territoryIds"]]
                kind = q["relation"]
                field = {"addr": "address", "zone": "districts", "class": "category", "kind": "kind"}.get(kind, "name")
                values = [x[field] for x in group]
                texts = [", ".join(v) if isinstance(v, list) else v.split(". ")[0] if field == "address" else v
                         for v in values]
                actual = {o["key"]: o["text"] for o in q["options"]}
                self.assertCountEqual(texts, actual.values())
                self.assertEqual(texts[0], actual[q["correctOption"]])
                if kind == "touch":
                    name = re.search("«(.+?)»", q["prompt"])[1]
                    street = next(p for p in items.values() if p["category"] == "Vies" and p["name"] == name)
                    matches = [p for p in group if shape(p["geometry"]).intersects(shape(street["geometry"]))]
                    self.assertEqual(matches, group[:1])
                elif kind == "inside":
                    name = re.findall("«(.+?)»", q["prompt"])[1]
                    self.assertEqual([p for p in group if name in p["districts"]], group[:1])
                elif kind == "site":
                    self.assertEqual([p for p in group if p["address"].split(". ")[0] in q["prompt"]], group[:1])
                else:
                    self.assertIn(group[0]["name"], q["prompt"])
        self.assertGreater(checked, 50)


if __name__ == "__main__":
    unittest.main()
