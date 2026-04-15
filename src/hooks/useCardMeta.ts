import {
  Droplets,
  Flame,
  MountainIcon,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { useMemo } from "react";
import { Card } from "../types/CardType";

interface CategoryMeta {
  icon: LucideIcon;
  label: string;
  className: string;
}

const categoryConfig: Record<Card["category"], CategoryMeta> = {
  fire: {
    icon: Flame,
    label: "Fire",
    className: "bg-[var(--fire)] text-white",
  },
  water: {
    icon: Droplets,
    label: "Water",
    className: "bg-[var(--water)] text-white",
  },
  earth: {
    icon: MountainIcon,
    label: "Earth",
    className: "bg-[var(--earth)] text-white",
  },
  air: {
    icon: Wind,
    label: "Air",
    className: "bg-[var(--air)] text-white",
  },
};

const rarityClasses: Record<Card["stats"]["rarity"], string> = {
  common: "bg-slate-500",
  rare: "bg-blue-500",
  epic: "bg-purple-600",
  legendary: "bg-yellow-500",
};

export interface UseCardMetaResult {
  categoryLabel: string;
  CategoryIcon: LucideIcon;
  categoryClassName: string;
  rarityClassName: string;
}

export function useCardMeta(card: Card): UseCardMetaResult {
  return useMemo(() => {
    const category = categoryConfig[card.category];

    return {
      categoryLabel: category.label,
      CategoryIcon: category.icon,
      categoryClassName: category.className,
      rarityClassName: rarityClasses[card.stats.rarity],
    };
  }, [card.category, card.stats.rarity]);
}
