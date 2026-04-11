import { Star } from "lucide-react";
import classNames from "classnames";
import type { ComponentType } from "react";

export interface CardFrontProps {
  title: string;
  imageUrl: string;
  categoryLabel: string;
  CategoryIcon: ComponentType<{ size?: number; className?: string }>;
  categoryClassName: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CardFront({
  title,
  imageUrl,
  categoryLabel,
  CategoryIcon,
  categoryClassName,
  isFavorite,
  onToggleFavorite,
}: CardFrontProps) {
  return (
    <div className="absolute w-full h-full backface-hidden rounded-2xl bg-(--code-bg) border border-(--border) shadow-(--shadow)">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-36 object-cover rounded-2xl"
      />

      <button type="button" onClick={onToggleFavorite}>
        <Star
          size={34}
          className={classNames("text-yellow-500 absolute right-2 top-2 z-10", {
            "fill-yellow-500": isFavorite,
          })}
        />
      </button>

      <div
        className={classNames(
          "flex items-center gap-2 w-fit p-2 rounded-lg mt-6 ml-3 mb-6",
          categoryClassName,
        )}
      >
        <CategoryIcon size={24} />
        <p>{categoryLabel}</p>
      </div>

      <h3 className="text-xl font-bold text-(--text-h)">{title}</h3>
    </div>
  );
}
