import { useCallback, useMemo, useState } from "react";

export interface UseSoundToggleResult {
  isSoundOn: boolean;
  toggleSound: () => void;
}

export function useSoundToggle(initialValue = false): UseSoundToggleResult {
  const [isSoundOn, setIsSoundOn] = useState(initialValue);

  const toggleSound = useCallback(() => {
    setIsSoundOn((prev) => !prev);
  }, []);

  return useMemo(
    () => ({
      isSoundOn,
      toggleSound,
    }),
    [isSoundOn, toggleSound],
  );
}
