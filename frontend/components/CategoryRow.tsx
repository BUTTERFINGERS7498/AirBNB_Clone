"use client";

import type { Category } from "@/lib/types";

type CategoryRowProps = {
  categories: Category[];
  activeSlug?: string;
  onSelect?: (slug: string | null) => void;
};

const FALLBACK: Category[] = [
  { id: 1, name: "Beachfront", icon: "beach", slug: "beachfront" },
  { id: 2, name: "Cabins", icon: "cabin", slug: "cabins" },
  { id: 3, name: "Amazing views", icon: "view", slug: "amazing-views" },
  { id: 4, name: "Iconic cities", icon: "city", slug: "iconic-cities" },
  { id: 5, name: "Tropical", icon: "palm", slug: "tropical" },
  { id: 6, name: "Countryside", icon: "farm", slug: "countryside" },
  { id: 7, name: "Lakefront", icon: "lake", slug: "lakefront" },
  { id: 8, name: "Design", icon: "design", slug: "design" },
  { id: 9, name: "Mansions", icon: "mansion", slug: "mansions" },
  { id: 10, name: "Historical homes", icon: "castle", slug: "historical-homes" },
];

export default function CategoryRow({
  categories,
  activeSlug,
  onSelect,
}: CategoryRowProps) {
  const items = categories.length ? categories : FALLBACK;

  return (
    <div className="category-row" role="tablist" aria-label="Categories">
      {items.map((cat) => {
        const active = activeSlug === cat.slug;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`category-chip ${active ? "active" : ""}`}
            onClick={() => onSelect?.(active ? null : cat.slug)}
          >
            <span className="category-icon" aria-hidden="true">
              {iconGlyph(cat.icon)}
            </span>
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}

function iconGlyph(icon: string): string {
  const map: Record<string, string> = {
    beach: "🏖️",
    umbrella: "🏖️",
    cabin: "🛖",
    view: "🌄",
    city: "🏙️",
    palm: "🌴",
    farm: "🌾",
    lake: "🌊",
    design: "🛋️",
    mansion: "🏛️",
    castle: "🏰",
  };
  return map[icon] ?? "•";
}
