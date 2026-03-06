"use client";

import L from "leaflet";
import { Marker, Popup } from "react-leaflet";
import { useStore } from "@/store/useStore";
import { useMap } from "react-leaflet";

const getMarkerColor = (type: string, isSelected: boolean) => {
  if (isSelected) return "#FF0000";
  switch (type) {
    case "Flagship":
      return "#3B82F6";
    case "Franchise":
      return "#8B5CF6";
    case "Service":
      return "#10B981";
    default:
      return "#6B7280";
  }
};

const createMarkerIcon = (color: string) => {
  return L.divIcon({
    html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    className: "",
    iconSize: [30, 30],
    popupAnchor: [0, -15],
  });
};

function StoreMarkersContent() {
  const stores = useStore((state) => state.stores);
  const filters = useStore((state) => state.filters);
  const selectedStore = useStore((state) => state.selectedStore);
  const selectStore = useStore((state) => state.selectStore);
  const map = useMap();

  
  const visibleStores = stores.filter((store) => filters.includes(store.type));

  const handleMarkerClick = (storeId: number, lat: number, lng: number) => {
    selectStore(storeId);
    
    map.flyTo([lat, lng], 15, { duration: 1 });
  };

  return (
    <>
      {visibleStores.map((store) => (
        <Marker
          key={store.id}
          position={[store.lat, store.lng]}
          icon={createMarkerIcon(
            getMarkerColor(store.type, selectedStore === store.id),
          )}
          eventHandlers={{
            click: () => handleMarkerClick(store.id, store.lat, store.lng),
          }}
        >
          <Popup>
            <div className="text-sm">
              <b className="text-base">{store.name}</b>
              <br />
              <span className="text-gray-600">Type: {store.type}</span>
              <br />
              <span className="text-gray-500 text-xs">
                {store.lat.toFixed(4)}, {store.lng.toFixed(4)}
              </span>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

export default StoreMarkersContent;
