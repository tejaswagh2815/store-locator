"use client";

import { useState, useEffect } from "react";
import { useStore } from "@/store/useStore";

export default function AddStoreForm() {
  const {
    addStore,
    stores,
    mapClickMode,
    setMapClickMode,
    mapClickCoords,
    setMapClickCoords,
  } = useStore();

  const [form, setForm] = useState({
    name: "",
    type: "Flagship",
    lat: "",
    lng: "",
  });

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);

  
  useEffect(() => {
    if (mapClickCoords) {
      setForm((prev) => ({
        ...prev,
        lat: mapClickCoords.lat.toFixed(4),
        lng: mapClickCoords.lng.toFixed(4),
      }));
      setMapClickCoords(null); 
      setMapClickMode(false); 
    }
  }, [mapClickCoords, setMapClickCoords, setMapClickMode]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    
    if (!form.name.trim()) {
      setError("Store name is required");
      return;
    }
    if (!form.lat || !form.lng) {
      setError("Latitude and longitude are required");
      return;
    }

    const lat = parseFloat(form.lat);
    const lng = parseFloat(form.lng);

    if (isNaN(lat) || isNaN(lng)) {
      setError("Latitude and longitude must be valid numbers");
      return;
    }

    if (lat < -90 || lat > 90) {
      setError("Latitude must be between -90 and 90");
      return;
    }

    if (lng < -180 || lng > 180) {
      setError("Longitude must be between -180 and 180");
      return;
    }

    
    addStore({
      id: Math.max(...stores.map((s) => s.id), 0) + 1,
      name: form.name.trim(),
      type: form.type as any,
      lat,
      lng,
    });

    
    setForm({
      name: "",
      type: "Flagship",
      lat: "",
      lng: "",
    });
    setSuccess(true);
    setMapClickMode(false);

    
    setTimeout(() => setSuccess(false), 2000);
  };

  const handleMapClick = () => {
    setMapClickMode(!mapClickMode);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border-t pt-4">
      <h3 className="font-bold">Add New Store</h3>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}
      {success && (
        <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
          Store added successfully!
        </div>
      )}

      <input
        type="text"
        placeholder="Store Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full p-2 border rounded text-sm"
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="w-full p-2 border rounded text-sm"
      >
        <option>Flagship</option>
        <option>Franchise</option>
        <option>Service</option>
      </select>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="number"
          placeholder="Latitude"
          step="0.0001"
          value={form.lat}
          onChange={(e) => setForm({ ...form, lat: e.target.value })}
          className="p-2 border rounded text-sm"
        />
        <input
          type="number"
          placeholder="Longitude"
          step="0.0001"
          value={form.lng}
          onChange={(e) => setForm({ ...form, lng: e.target.value })}
          className="p-2 border rounded text-sm"
        />
      </div>

      <button
        type="button"
        onClick={handleMapClick}
        className={`w-full p-2 text-sm rounded transition ${
          mapClickMode
            ? "bg-yellow-500 text-white"
            : "bg-blue-100 text-blue-700 hover:bg-blue-200"
        }`}
      >
        {mapClickMode
          ? "Click on map to set coordinates..."
          : "Set coordinates from map"}
      </button>

      <button
        type="submit"
        className="w-full p-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition"
      >
        Add Store
      </button>
    </form>
  );
}
