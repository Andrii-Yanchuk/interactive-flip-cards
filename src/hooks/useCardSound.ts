import { useCallback, useMemo } from "react";
import useSound from "use-sound";

export interface UseCardSoundOptions {
  isSoundOn: boolean;
  hoverSoundUrl: string;
  leaveSoundUrl: string;
}

export interface UseCardSoundResult {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function useCardSound({
  isSoundOn,
  hoverSoundUrl,
  leaveSoundUrl,
}: UseCardSoundOptions): UseCardSoundResult {
  const [playHover] = useSound(hoverSoundUrl);
  const [playLeave] = useSound(leaveSoundUrl);

  const safePlay = useCallback(
    (playFn: () => void) => {
      if (isSoundOn) {
        playFn();
      }
    },
    [isSoundOn],
  );

  const onMouseEnter = useCallback(() => safePlay(playHover), [safePlay, playHover]);
  const onMouseLeave = useCallback(() => safePlay(playLeave), [safePlay, playLeave]);

  return useMemo(
    () => ({
      onMouseEnter,
      onMouseLeave,
    }),
    [onMouseEnter, onMouseLeave],
  );
}
