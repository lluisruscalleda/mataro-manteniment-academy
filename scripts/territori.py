"""Atles del T13. Per defecte només llegeix la instantània local."""
import argparse
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

from pyproj import CRS, Transformer
import shapefile
from shapely import from_wkt, transform
from shapely.geometry import mapping, shape

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "source-documents" / "territori"
OUT = ROOT / "datasets" / "territori"
BASE = "https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/"
URLS = {
    "barris.zip": BASE + "t_c_limit_barris.zip",
    "carrer.csv": "https://dadesobertes.mataro.cat/carrer.csv",
    "equipaments_tots.csv": "https://dadesobertes.mataro.cat/equipaments_tots.csv",
    "idescat.json": "https://api.idescat.cat/emex/v1/dades.json?id=081213",
}


def snapshot(download):
    RAW.mkdir(parents=True, exist_ok=True)
    index = RAW / "manifest.json"
    known = json.loads(index.read_text()) if index.exists() else {}
    for name, url in URLS.items():
        path = RAW / name
        if download:
            with urlopen(url, timeout=45) as response:
                data = response.read()
                meta = {"url": url, "modificatHTTP": response.headers.get("Last-Modified"),
                        "sha256": sha256(data).hexdigest()}
            if name in known and meta["sha256"] != known[name]["sha256"]:
                raise ValueError(f"{name}: versió nova; revisa les dades i les preguntes abans de substituir-la")
            path.write_bytes(data)
            if not known.get(name):
                known[name] = meta
        if sha256(path.read_bytes()).hexdigest() != known[name]["sha256"]:
            raise ValueError(f"{name}: empremta inesperada")
    if download:
        index.write_text(json.dumps(known, indent=2) + "\n")


def districts():
    with ZipFile(RAW / "barris.zip") as z:
        def part(ext):
            return z.read("BARRIS_etrs89." + ext)
        crs = CRS.from_wkt(part("prj").decode())
        if crs.to_epsg() != 25831:
            raise ValueError("Cal revisar la projecció dels barris")
        project = Transformer.from_crs(crs, 4326, always_xy=True).transform
        with shapefile.Reader(shp=io.BytesIO(part("shp")), dbf=io.BytesIO(part("dbf")),
                              encoding="latin1") as reader:
            for record in reader.iterShapeRecords():
                name = record.record.NOM_BARRIS.title().replace("D'En", "d'en")
                polygon = transform(shape(record.shape.__geo_interface__), project, interleaved=False)
                if not polygon.is_valid:
                    raise ValueError(name)
                yield name, polygon


def rows(name):
    with (RAW / name).open(encoding="cp1252", newline="") as stream:
        yield from csv.DictReader(stream)


def entry(code, name, category, kind, address, geom, zones, source):
    # Filtre d'integritat, no pas un límit administratiu.
    if geom is not None:
        west, south, east, north = geom.bounds
        if not (geom.is_valid and 2.38 < west <= east < 2.51 and 41.49 < south <= north < 41.61):
            geom = None
    matches = []
    if geom is not None:
        for district, polygon in zones.items():
            if geom.geom_type == "Point":
                if polygon.contains(geom):
                    matches.append(district)
            elif geom.intersection(polygon).length > 0:
                matches.append(district)
        if not matches and geom.geom_type == "Point":
            geom = None
    return dict(id=code, name=name.strip(), category=category, kind=kind.strip(),
                address=address.strip(), districts=matches, source=source,
                geometry=mapping(geom) if geom is not None else None)


def build():
    zones = dict(districts())
    items = []
    for i, (name, geom) in enumerate(zones.items()):
        items.append(dict(id=f"b{i}", name=name, category="Barris", kind="Barri",
                          address="", districts=[name], source="barris.zip", geometry=mapping(geom)))
    for row in rows("carrer.csv"):
        name = row["NOM_LLARG"].strip()
        if not name:
            continue
        kind = row["TIPUSVIA_LLARG"]
        category = ("Parcs i jardins" if name.startswith(("Parc ", "Jardins ")) else
                    "Places" if kind == "Plaça" else "Vies")
        geom = from_wkt(row["WKT"], on_invalid="ignore") if row["WKT"] else None
        if row["WKT"] and geom is None:
            print("WKT no vàlid, només directori:", name)
        items.append(entry("v" + row["CODI"], name, category, kind or "Via", "", geom, zones, "carrer.csv"))
    seen = set()
    for row in rows("equipaments_tots.csv"):
        if row["CATEGORIA"] not in {"Educació", "Administració municipal", "Centres Cívics i Socials",
                                   "Serveis socials", "Cultura i Oci", "Esports", "Casals"}:
            continue
        geom = from_wkt(row["WKT"]) if row["WKT"] else None
        if geom and (geom.x != float(row["LNG"]) or geom.y != float(row["LAT"])):
            geom = None
        key = "|".join(row[k] for k in ["NOM", "ADRECA", "CATEGORIA", "TIPUS", "WKT"])
        if key in seen:
            continue
        seen.add(key)
        items.append(entry("e" + sha256(key.encode()).hexdigest()[:12], row["NOM"], row["CATEGORIA"],
                           row["TIPUS"], row["ADRECA"], geom, zones, "equipaments_tots.csv"))
    if len({x["id"] for x in items}) != len(items) or any(not x["name"] for x in items):
        raise ValueError("Identificador duplicat o nom buit")
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "atles.json").write_text(json.dumps({"sources": URLS, "items": items}, ensure_ascii=False,
                                                allow_nan=False, separators=(",", ":")) + "\n")
    for name in URLS:
        group = [x for x in items if x["source"] == name]
        if group:
            print(name, len(group), "registres;", sum(bool(x["geometry"]) for x in group), "amb geometria")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--descarrega", action="store_true")
    snapshot(parser.parse_args().descarrega)
    build()
