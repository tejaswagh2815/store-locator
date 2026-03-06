"use client";

import L from "leaflet";
import { MapContainer, TileLayer, useMapEvent } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import StoreMarkers from "./StoreMarkers";
import ServiceArea from "./ServiceArea";
import { useStore } from "@/store/useStore";

function MapClickHandler() {
  const mapClickMode = useStore((state) => state.mapClickMode);
  const setMapClickCoords = useStore((state) => state.setMapClickCoords);

  useMapEvent("click", (e) => {
    if (mapClickMode) {
      const { lat, lng } = e.latlng;
      setMapClickCoords({ lat, lng });
    }
  });

  return null;
}

export default function MapView() {
  const mapClickMode = useStore((state) => state.mapClickMode);

  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "/leaflet/marker-icon-2x.png",
      iconUrl: "/leaflet/marker-icon.png",
      shadowUrl: "/leaflet/marker-shadow.png",
    });
  }, []);

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[28.6139, 77.209]}
        zoom={11}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ServiceArea />
        <StoreMarkers />
        <MapClickHandler />
      </MapContainer>

      {mapClickMode && (
        <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded shadow">
          Click on the map to set coordinates
        </div>
      )}
    </div>
  );
}
