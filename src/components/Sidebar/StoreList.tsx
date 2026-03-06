"use client";

import { useStore } from "@/store/useStore";

const getTypeColor = (type: string) => {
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

export default function StoreList() {
  const { stores, filters, selectStore, selectedStore } = useStore();

  const visible = stores.filter((s) => filters.includes(s.type));

  if (visible.length === 0) {
    return (
      <div className="text-gray-500 text-sm py-4">
        No stores match the current filters
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-sm text-gray-700">
        Stores ({visible.length})
      </h3>

      <div className="space-y-1">
        {visible.map((store) => (
          <div
            key={store.id}
            onClick={() => selectStore(store.id)}
            className={`p-3 rounded cursor-pointer transition border-l-4 ${
              selectedStore === store.id
                ? "bg-blue-100 border-blue-500 shadow-md"
                : "bg-white border-gray-300 hover:bg-gray-50"
            }`}
            style={{
              borderLeftColor:
                selectedStore === store.id
                  ? getTypeColor(store.type)
                  : undefined,
            }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm text-gray-900">
                  {store.name}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  <span
                    className="inline-block px-2 py-0.5 rounded-full text-white text-xs"
                    style={{ backgroundColor: getTypeColor(store.type) }}
                  >
                    {store.type}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
