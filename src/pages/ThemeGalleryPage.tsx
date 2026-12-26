import { useState } from 'react';
import { Check, Moon, Sun } from 'lucide-react';
import {
  ColorMode,
  ThemeDefinition,
  ThemeId,
  THEMES,
} from '../styles/themes';

interface ThemeGalleryPageProps {
  activeThemeId: ThemeId;
  mode: ColorMode;
  onSelectTheme: (themeId: ThemeId) => void;
  onSetMode: (mode: ColorMode) => void;
  compact?: boolean;
}

const CATEGORIES = ['All', 'Classic', 'Modern', 'Botanical', 'Warm'] as const;

export function ThemeGalleryPage({
  activeThemeId,
  mode,
  onSelectTheme,
  onSetMode,
  compact = false,
}: ThemeGalleryPageProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const visibleThemes =
    category === 'All'
      ? THEMES
      : THEMES.filter((theme) => theme.category === category);

  const handleModeChange = (nextMode: ColorMode) => {
    onSetMode(nextMode);
  };

  return (
    <div className={compact ? 'space-y-5' : 'animate-page-in space-y-6'}>
      {!compact && (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Theme Gallery
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
              Choose from 12 curated palettes. Preferences update the entire interface and persist locally.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-lg p-1 sm:self-auto"
            style={{ backgroundColor: 'var(--bg-surface-muted)' }}
          >
            <button
              type="button"
              onClick={() => handleModeChange('light')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
              style={{
                backgroundColor:
                  mode === 'light' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'light' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: mode === 'light' ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <Sun className="h-3.5 w-3.5" />
              Light Mode
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('dark')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
              style={{
                backgroundColor:
                  mode === 'dark' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'dark' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: mode === 'dark' ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <Moon className="h-3.5 w-3.5" />
              Dark Mode
            </button>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-color)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          Showing {visibleThemes.length} of {THEMES.length} themes
        </span>
      </div>

      {/* Theme Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleThemes.map((theme: ThemeDefinition) => {
          const palette = mode === 'dark' ? theme.dark : theme.light;
          const isActive = activeThemeId === theme.id;

          return (
            <div
              key={theme.id}
              className="theme-transition flex flex-col overflow-hidden rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isActive ? 'var(--accent)' : 'var(--border-color)',
                boxShadow: isActive ? '0 0 0 1px var(--accent)' : 'var(--shadow-sm)',
              }}
            >
              {/* Miniature UI Wireframe Preview */}
              <div
                className="flex h-32 w-full gap-2 p-3"
                style={{
                  backgroundColor: palette.bgCanvas,
                  borderBottom: `1px solid ${palette.borderColor}`,
                }}
              >
                {/* Mini Sidebar */}
                <div
                  className="flex w-14 shrink-0 flex-col gap-1.5 rounded-md p-2"
                  style={{
                    backgroundColor: palette.bgSidebar,
                    border: `1px solid ${palette.borderColor}`,
                  }}
                >
                  <div
                    className="h-2.5 w-6 rounded-sm"
                    style={{ backgroundColor: palette.accent }}
                  />
                  <div
                    className="mt-1 h-2 w-full rounded-sm"
                    style={{ backgroundColor: palette.accentSoft }}
                  />
                  <div
                    className="h-1.5 w-4/5 rounded-sm"
                    style={{ backgroundColor: palette.borderStrong }}
                  />
                  <div
                    className="h-1.5 w-3/4 rounded-sm"
                    style={{ backgroundColor: palette.borderColor }}
                  />
                </div>

                {/* Mini Content */}
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div
                      className="h-2.5 w-20 rounded-sm"
                      style={{ backgroundColor: palette.textPrimary, opacity: 0.85 }}
                    />
                    <div
                      className="h-4 w-12 rounded-sm"
                      style={{ backgroundColor: palette.accent }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div
                      className="rounded-md p-2"
                      style={{
                        backgroundColor: palette.bgSurface,
                        border: `1px solid ${palette.borderColor}`,
                      }}
                    >
                      <div
                        className="h-1.5 w-8 rounded-sm"
                        style={{ backgroundColor: palette.textMuted, opacity: 0.5 }}
                      />
                      <div
                        className="mt-1.5 h-3 w-10 rounded-sm"
                        style={{ backgroundColor: palette.textPrimary, opacity: 0.85 }}
                      />
                    </div>
                    <div
                      className="rounded-md p-2"
                      style={{
                        backgroundColor: palette.bgSurface,
                        border: `1px solid ${palette.borderColor}`,
                      }}
                    >
                      <div
                        className="h-1.5 w-8 rounded-sm"
                        style={{ backgroundColor: palette.textMuted, opacity: 0.5 }}
                      />
                      <div
                        className="mt-1.5 h-3 w-10 rounded-sm"
                        style={{ backgroundColor: palette.accentSecondary }}
                      />
                    </div>
                  </div>
                  <div
                    className="mt-auto flex items-end gap-1 rounded-md px-2 py-1.5"
                    style={{
                      backgroundColor: palette.bgSurface,
                      border: `1px solid ${palette.borderColor}`,
                    }}
                  >
                    <div
                      className="h-3 flex-1 rounded-sm"
                      style={{ backgroundColor: palette.chart1 }}
                    />
                    <div
                      className="h-5 flex-1 rounded-sm"
                      style={{ backgroundColor: palette.chart2 }}
                    />
                    <div
                      className="h-4 flex-1 rounded-sm"
                      style={{ backgroundColor: palette.chart3 }}
                    />
                    <div
                      className="h-6 flex-1 rounded-sm"
                      style={{ backgroundColor: palette.chart4 }}
                    />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3
                      className="text-sm font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {theme.name}
                    </h3>
                    <p
                      className="text-[11px] font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {theme.category}
                      {isActive ? ' · Active' : ''}
                    </p>
                  </div>

                  {/* Color palette strip */}
                  <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
                    {[
                      palette.accent,
                      palette.accentSecondary,
                      palette.chart3,
                      palette.bgCanvas,
                      palette.textPrimary,
                    ].map((hex, idx) => (
                      <span
                        key={idx}
                        className="h-4 w-4 rounded-full border"
                        style={{
                          backgroundColor: hex,
                          borderColor: 'var(--border-strong)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <p
                  className="mt-2.5 text-xs leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {theme.description}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--accent-soft)'
                      : 'var(--accent)',
                    color: isActive
                      ? 'var(--accent)'
                      : 'var(--accent-contrast)',
                  }}
                >
                  {isActive ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Active Theme
                    </>
                  ) : (
                    'Apply Theme'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
