import classNames from "classnames";
import { Star, Trash2 } from "lucide-react";
import { StatBar } from "./StatBar";

export interface CardBackProps {
  title: string;
  description: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  rarityClassName: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onDelete: () => void;
  power: number;
  defense: number;
  speed: number;
}

export function CardBack({
  title,
  description,
  rarity,
  rarityClassName,
  isFavorite,
  onToggleFavorite,
  onDelete,
  power,
  defense,
  speed,
}: CardBackProps) {
  return (
    <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-(--code-bg) border border-(--border) shadow-(--shadow) p-4 text-(--text-h) flex flex-col">
      <div className="flex items-center justify-center mb-4 lg:justify-between">
        <h3
          className={classNames(
            "font-bold text-[12px] px-5 py-2 rounded-3xl lg:text-xl  lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent",
            rarityClassName,
          )}
        >
          {title}
        </h3>
        <div className="hidden lg:flex items-center gap-2 ">
          <button type="button" onClick={onToggleFavorite}>
            <Star
              className={classNames(
                "text-yellow-500 cursor-pointer lg:size-6",
                {
                  "fill-yellow-500": isFavorite,
                },
              )}
            />
          </button>
          <div
            className={classNames(
              "w-fit rounded-3xl py-2 px-3 font-bold text-sm text-white",
              rarityClassName,
            )}
          >
            {rarity}
          </div>
        </div>
      </div>

      <p className="mb-4 text-[12px] text-(--text)">{description}</p>

      <StatBar power={power} defense={defense} speed={speed} />

      <div className="flex items-center justify-between lg:justify-end gap-4">
        <button type="button" onClick={onToggleFavorite}>
          <Star
            className={classNames("text-yellow-500 cursor-pointer lg:hidden ", {
              "fill-yellow-500": isFavorite,
            })}
          />
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="w-fit p-2 lg:w-full lg:py-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 cursor-pointer transition-colors flex items-center justify-center gap-2 mt-auto"
        >
          <Trash2 size={20} />
          <span className="hidden lg:block">Delete Card</span>
        </button>
      </div>
    </div>
  );
}
