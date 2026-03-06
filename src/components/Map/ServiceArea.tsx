"use client";

import { GeoJSON } from "react-leaflet";
import { coverageArea } from "@/data/coverage";
import L from "leaflet";

export default function ServiceArea() {
  const onEachFeature = (feature: any, layer: L.Layer) => {
    const props = feature.properties;
    const popup = L.popup().setContent(
      `<div class="text-sm"><b>${props.service || "Service Area"}</b></div>`,
    );
    (layer as any).bindPopup(popup);
  };

  const style = () => ({
    color: "#10B981",
    weight: 2,
    opacity: 0.5,
    fillOpacity: 0.1,
    dashArray: "5, 5",
  });

  return (
    <GeoJSON
      data={coverageArea as any}
      style={style}
      onEachFeature={onEachFeature}
    />
  );
}
