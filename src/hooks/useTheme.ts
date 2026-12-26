import { useCallback, useEffect, useState } from 'react';
import {
  applyThemeToDocument,
  ColorMode,
  DEFAULT_COLOR_MODE,
  DEFAULT_THEME_ID,
  getThemeById,
  ThemeId,
} from '../styles/themes';
import { STORAGE_KEYS } from '../utils/constants';

function readStoredTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved) {
      return getThemeById(saved).id;
    }
  } catch {
    // ignore
  }
  return DEFAULT_THEME_ID;
}

function readStoredMode(): ColorMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.MODE);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // ignore
  }
  return DEFAULT_COLOR_MODE;
}

export function useTheme() {
  const [themeId, setThemeIdState] = useState<ThemeId>(readStoredTheme);
  const [mode, setModeState] = useState<ColorMode>(readStoredMode);

  useEffect(() => {
    applyThemeToDocument(themeId, mode);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, themeId);
      localStorage.setItem(STORAGE_KEYS.MODE, mode);
    } catch {
      // ignore
    }
  }, [themeId, mode]);

  const setThemeId = useCallback((nextTheme: ThemeId) => {
    setThemeIdState(nextTheme);
  }, []);

  const setMode = useCallback((nextMode: ColorMode) => {
    setModeState(nextMode);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return {
    themeId,
    theme: getThemeById(themeId),
    mode,
    setThemeId,
    setMode,
    toggleMode,
  };
}
