"use client";

import { useStore } from "@/store/useStore";

const types = ["Flagship", "Franchise", "Service"] as const;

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

export default function Filters() {
  const { filters, toggleFilter, stores } = useStore();

  return (
    <div className="border-b pb-4">
      <h3 className="font-semibold text-sm text-gray-700 mb-3">
        Filter by Type
      </h3>
      <div className="space-y-2">
        {types.map((type) => {
          const count = stores.filter((s) => s.type === type).length;
          return (
            <label
              key={type}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.includes(type)}
                onChange={() => toggleFilter(type)}
                className="w-4 h-4 rounded accent-blue-600"
              />
              <span
                className="ml-2 px-2 py-1 rounded-full text-white text-xs font-medium"
                style={{
                  backgroundColor: getTypeColor(type),
                  opacity: filters.includes(type) ? 1 : 0.5,
                }}
              >
                {type}
              </span>
              <span className="ml-auto text-sm text-gray-600">({count})</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
