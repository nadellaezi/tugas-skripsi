"use client";

import { Pencil } from "lucide-react";
import type { Category } from "@/lib/mock-data";

interface CategoryItemProps {
  category: Category;
  onEdit?: (c: Category) => void;
}

export function CategoryItem({ category, onEdit }: CategoryItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm border border-gray-50">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
        style={{ backgroundColor: `${category.color}18` }}
      >
        {category.icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-800">{category.name}</p>
        <p className="text-xs text-gray-400">{category.isDefault ? "Kategori default" : "Kategori kustom"}</p>
      </div>
      {!category.isDefault && (
        <button
          onClick={() => onEdit?.(category)}
          className="p-2 rounded-xl hover:bg-blue-50 text-blue-400 transition-colors"
        >
          <Pencil size={14} />
        </button>
      )}
    </div>
  );
}
