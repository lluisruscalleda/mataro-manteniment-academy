import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { items, layerOf, type Place } from "./model";

const colors: Record<string, string> = {
  Barris: "#28665a", Vies: "#717971", Places: "#80488e",
  "Parcs i jardins": "#418323", Equipaments: "#155891",
};
const extent = L.geoJSON(items.filter(p => p.category === "Barris").map(p => ({
  type: "Feature", properties: {}, geometry: p.geometry,
}))).getBounds();

type Props = { data: Place[]; focus?: Place; onPick?: (place: Place) => void };

function feature(item: Place, highlight: boolean, pick?: (place: Place) => void) {
  const layer = layerOf(item);
  const style = {
    color: highlight ? "#b63610" : colors[layer],
    weight: highlight ? 5 : layer === "Vies" ? 1.2 : 2.5,
    fillOpacity: layer === "Barris" ? (highlight ? 0.32 : 0.05) : 0.85,
    interactive: !!pick,
  };
  const group = L.geoJSON(item.geometry, {
    style, interactive: !!pick,
    pointToLayer: (_, latlng) => L.circleMarker(latlng, { ...style, radius: highlight ? 9 : 5 }),
  });
  if (pick) {
    const text = document.createElement("span");
    text.textContent = item.name;
    group.bindTooltip(text).on("click", () => pick(item));
  }
  return group;
}

export function StreetMap({ data, focus, onPick }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  useEffect(() => {
    if (!container.current) return;
    const view = L.map(container.current, { minZoom: 12, maxZoom: 19, scrollWheelZoom: false,
      zoomControl: false, zoomAnimation: false, fadeAnimation: false }).fitBounds(extent);
    L.control.zoom({ zoomInTitle: "Apropa", zoomOutTitle: "Allunya" }).addTo(view);
    view.attributionControl.addAttribution("Ajuntament de Mataró · SSIT / Dades obertes");
    map.current = view;
    const observer = new ResizeObserver(() => view.invalidateSize());
    observer.observe(container.current);
    return () => { observer.disconnect(); view.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const view = map.current;
    if (!view) return;
    const group = L.featureGroup().addTo(view);
    for (const item of data) {
      if (item.geometry) group.addLayer(feature(item, false, onPick));
    }
    if (group.getBounds().isValid()) {
      view.fitBounds(group.getBounds(), { padding: [12, 12], maxZoom: 16, animate: false });
    }
    return () => { group.remove(); };
  }, [data, onPick]);

  useEffect(() => {
    const view = map.current;
    if (!focus?.geometry || !view) return;
    const selected = feature(focus, true).addTo(view);
    if (onPick || focus.category !== "Barris") {
      view.fitBounds(selected.getBounds(), { padding: [28, 28], maxZoom: onPick ? 17 : 15, animate: false });
    } else view.fitBounds(extent, { animate: false });
    return () => { selected.remove(); };
  }, [focus, onPick]);

  return <div className="relative isolate">
    <div ref={container} aria-label="Plànol interactiu de Mataró. Utilitza també la llista o les opcions textuals."
      role="region" className="h-[clamp(19rem,54vh,38rem)] border border-pine/40 !bg-[#f9f8f1]" />
    <button type="button" className="absolute top-3 right-3 z-[500] border bg-panel px-3 py-2 text-sm"
      onClick={() => map.current?.fitBounds(extent, { animate: false })}>Tot Mataró</button>
  </div>;
}
