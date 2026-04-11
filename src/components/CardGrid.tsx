import { Card } from "@/types/CardType";
import { CardItem } from "./Card";

interface CardGridProps {
  cards: Card[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function CardGrid({ cards, onDelete, onToggleFavorite }: CardGridProps) {
  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No cards yet
        </h3>
        <p className="text-muted-foreground mb-4">
          Add your first card to start your collection
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 justify-items-center">
      {cards.map((card) => (
        <CardItem
          key={card.id}
          card={card}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
