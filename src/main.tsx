import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {
  applyThemeToDocument,
  ColorMode,
  DEFAULT_COLOR_MODE,
  DEFAULT_THEME_ID,
  getThemeById,
} from './styles/themes';
import { STORAGE_KEYS } from './utils/constants';

// Apply saved theme before first React paint to prevent theme flash
try {
  const savedTheme = getThemeById(localStorage.getItem(STORAGE_KEYS.THEME)).id;
  const rawMode = localStorage.getItem(STORAGE_KEYS.MODE);
  const savedMode: ColorMode =
    rawMode === 'light' || rawMode === 'dark' ? rawMode : DEFAULT_COLOR_MODE;
  applyThemeToDocument(savedTheme, savedMode);
} catch {
  applyThemeToDocument(DEFAULT_THEME_ID, DEFAULT_COLOR_MODE);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
