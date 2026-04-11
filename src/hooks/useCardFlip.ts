import { useCallback, useMemo, useState } from "react";

export interface UseCardFlipOptions {
  initialFlipped?: boolean;
}

export interface UseCardFlipResult {
  isFlipped: boolean;
  flip: () => void;
  unflip: () => void;
  toggle: () => void;
}

export function useCardFlip({ initialFlipped = false }: UseCardFlipOptions = {}): UseCardFlipResult {
  const [isFlipped, setIsFlipped] = useState(initialFlipped);

  const flip = useCallback(() => setIsFlipped(true), []);
  const unflip = useCallback(() => setIsFlipped(false), []);
  const toggle = useCallback(() => setIsFlipped((prev) => !prev), []);

  return useMemo(
    () => ({
      isFlipped,
      flip,
      unflip,
      toggle,
    }),
    [isFlipped, flip, unflip, toggle],
  );
}
