"use client";

import dynamic from "next/dynamic";
import StoreList from "@/components/Sidebar/StoreList";
import Filters from "@/components/Sidebar/Filters";
import AddStoreForm from "@/components/Sidebar/AddStoreForm";

const MapView = dynamic(() => import("@/components/Map/MapView"), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <h1 className="text-2xl font-bold">Store Locator</h1>
          <p className="text-blue-100 text-sm mt-1">Find and manage stores</p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <Filters />
          <StoreList />
        </div>

        {/* Add Store Form (sticky at bottom) */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <AddStoreForm />
        </div>
      </div>

      {/* Map */}
      <div className="flex-1">
        <MapView />
      </div>
    </div>
  );
}
