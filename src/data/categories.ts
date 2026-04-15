import { Droplets, Flame, MountainIcon, Wind } from "lucide-react";

export const categories = [
  {
    value: "fire",
    label: "Fire",
    icon: Flame,
    className: "data-[selected=true]:bg-[var(--fire)] text-white",
  },
  {
    value: "water",
    label: "Water",
    icon: Droplets,
    className: "data-[selected=true]:bg-[var(--water)] text-white",
  },
  {
    value: "earth",
    label: "Earth",
    icon: MountainIcon,
    className: "data-[selected=true]:bg-[var(--earth)] text-white",
  },
  {
    value: "air",
    label: "Air",
    icon: Wind,
    className: "data-[selected=true]:bg-[var(--air)] text-white",
  },
];
