import { useState } from 'react';
import {
  Database,
  Download,
  FileSpreadsheet,
  Moon,
  Palette,
  RefreshCw,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { ActivityItem } from '../types/student';
import { ColorMode, ThemeDefinition, ThemeId } from '../styles/themes';
import { downloadCsvTemplate } from '../utils/csv';
import { formatRelativeTime } from '../utils/format';
import { getEstimatedStorageKB } from '../utils/storage';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ThemeGalleryPage } from './ThemeGalleryPage';

interface SettingsPageProps {
  studentCount: number;
  activities: ActivityItem[];
  activeTheme: ThemeDefinition;
  activeThemeId: ThemeId;
  mode: ColorMode;
  onSelectTheme: (themeId: ThemeId) => void;
  onSetMode: (mode: ColorMode) => void;
  onExportCsv: () => void;
  onOpenImport: () => void;
  onLoadSample: () => void;
  onClearAllStudents: () => void;
  onClearActivities: () => void;
}

export function SettingsPage({
  studentCount,
  activities,
  activeTheme,
  activeThemeId,
  mode,
  onSelectTheme,
  onSetMode,
  onExportCsv,
  onOpenImport,
  onLoadSample,
  onClearAllStudents,
  onClearActivities,
}: SettingsPageProps) {
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [loadSampleDialogOpen, setLoadSampleDialogOpen] = useState(false);

  const storageKB = getEstimatedStorageKB();

  return (
    <div className="animate-page-in space-y-8">
      <div>
        <h2
          className="text-xl font-bold tracking-tight sm:text-2xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Workspace Settings
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          Manage theme appearance, LocalStorage records, CSV backups, and activity history.
        </p>
      </div>

      {/* Appearance */}
      <section
        className="theme-transition rounded-xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-center" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <Palette className="h-5 w-5" />
            </span>
            <div>
              <h3
                className="text-base font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Appearance & Theme Preferences
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                Active: {activeTheme.name} · {mode === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </p>
            </div>
          </div>

          <div
            className="inline-flex self-start rounded-lg p-1 sm:self-auto"
            style={{ backgroundColor: 'var(--bg-surface-muted)' }}
          >
            <button
              type="button"
              onClick={() => onSetMode('light')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
              style={{
                backgroundColor:
                  mode === 'light' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'light' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: mode === 'light' ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <Sun className="h-3.5 w-3.5" />
              Light
            </button>
            <button
              type="button"
              onClick={() => onSetMode('dark')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
              style={{
                backgroundColor:
                  mode === 'dark' ? 'var(--bg-surface)' : 'transparent',
                color: mode === 'dark' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: mode === 'dark' ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <Moon className="h-3.5 w-3.5" />
              Dark
            </button>
          </div>
        </div>

        <div className="mt-6">
          <ThemeGalleryPage
            activeThemeId={activeThemeId}
            mode={mode}
            onSelectTheme={onSelectTheme}
            onSetMode={onSetMode}
            compact
          />
        </div>
      </section>

      {/* Data Management */}
      <section
        className="theme-transition rounded-xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div
          className="flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <div className="flex items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <Database className="h-5 w-5" />
            </span>
            <div>
              <h3
                className="text-base font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Data Management
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                All student records persist privately in browser LocalStorage.
              </p>
            </div>
          </div>

          <div
            className="tabular-nums text-xs font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            {studentCount} student{studentCount === 1 ? '' : 's'} · {storageKB} KB stored
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface-muted)',
            }}
          >
            <div>
              <h4
                className="text-sm font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Export Student Records
              </h4>
              <p
                className="mt-1 text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Download a complete CSV backup of all {studentCount} student records.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={studentCount === 0}
                onClick={onExportCsv}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={downloadCsvTemplate}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                CSV Template
              </button>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface-muted)',
            }}
          >
            <div>
              <h4
                className="text-sm font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Import from CSV
              </h4>
              <p
                className="mt-1 text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Upload a CSV roster. Duplicate Student IDs and emails are automatically skipped.
              </p>
            </div>
            <div className="mt-4">
              <button
                type="button"
                onClick={onOpenImport}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <Upload className="h-3.5 w-3.5" />
                Open Import Tool
              </button>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface-muted)',
            }}
          >
            <div>
              <h4
                className="text-sm font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Reset Demo Data
              </h4>
              <p
                className="mt-1 text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Restore the 50 clearly labeled demo student records spanning all 7 departments and 4 academic years.
              </p>
            </div>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setLoadSampleDialogOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{
              borderColor: 'var(--danger)',
              backgroundColor: 'var(--danger-soft)',
            }}
          >
            <div>
              <h4
                className="text-sm font-semibold"
                style={{ color: 'var(--danger)' }}
              >
                Clear All Student Records
              </h4>
              <p
                className="mt-1 text-xs leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Permanently remove every student record stored in this browser.
              </p>
            </div>
            <div className="mt-4">
              <button
                type="button"
                disabled={studentCount === 0}
                onClick={() => setClearDialogOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--danger)',
                  color: 'var(--danger-contrast)',
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear All Records
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Activity History */}
      <section
        className="theme-transition rounded-xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <div>
            <h3
              className="text-base font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Activity Log
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Recent actions recorded locally ({activities.length} entries)
            </p>
          </div>
          <button
            type="button"
            disabled={activities.length === 0}
            onClick={onClearActivities}
            className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              borderColor: 'var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            Clear Log
          </button>
        </div>

        {activities.length === 0 ? (
          <p
            className="py-8 text-center text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            No activity history yet.
          </p>
        ) : (
          <ul className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
            {activities.slice(0, 12).map((item) => (
              <li
                key={item.id}
                className="flex items-baseline justify-between gap-4 py-3 text-sm"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div className="min-w-0">
                  <p
                    className="truncate font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="truncate text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.detail}
                  </p>
                </div>
                <span
                  className="shrink-0 text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {formatRelativeTime(item.timestamp)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={clearDialogOpen}
        title="Clear all student records?"
        description={`This will permanently delete all ${studentCount} student records from LocalStorage. Export a CSV backup first if you want to keep a copy.`}
        confirmLabel="Delete All Records"
        requireText="DELETE"
        onConfirm={() => {
          setClearDialogOpen(false);
          onClearAllStudents();
        }}
        onCancel={() => setClearDialogOpen(false)}
      />

      <ConfirmDialog
        open={loadSampleDialogOpen}
        title="Reset demo student data?"
        description="This will replace your current local student list with the 50 clearly labeled sample/demo student records across all 7 departments and 4 academic years."
        confirmLabel="Reset Demo Data"
        variant="primary"
        onConfirm={() => {
          setLoadSampleDialogOpen(false);
          onLoadSample();
        }}
        onCancel={() => setLoadSampleDialogOpen(false)}
      />
    </div>
  );
}
