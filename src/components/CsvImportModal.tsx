import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from 'lucide-react';
import { Student } from '../types/student';
import {
  CsvParseResult,
  downloadCsvTemplate,
  parseAndValidateCsv,
} from '../utils/csv';

interface CsvImportModalProps {
  open: boolean;
  existingStudents: Student[];
  onClose: () => void;
  onImport: (students: Student[]) => void;
}

export function CsvImportModal({
  open,
  existingStudents,
  onClose,
  onImport,
}: CsvImportModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [result, setResult] = useState<CsvParseResult | null>(null);

  if (!open) return null;

  const reset = () => {
    setFileName(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const processFile = (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setFileName(file.name);
      setResult({
        validStudents: [],
        duplicates: [],
        errors: [],
        totalRows: 0,
        headerError: 'Please upload a valid .csv file.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setFileName(file.name);
      setResult(parseAndValidateCsv(content, existingStudents));
    };
    reader.onerror = () => {
      setFileName(file.name);
      setResult({
        validStudents: [],
        duplicates: [],
        errors: [],
        totalRows: 0,
        headerError: 'Unable to read the selected file.',
      });
    };
    reader.readAsText(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleConfirmImport = () => {
    if (!result || result.validStudents.length === 0) return;
    onImport(result.validStudents);
    handleClose();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.52)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-import-title"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-6 py-4"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <div>
            <h2
              id="csv-import-title"
              className="text-base font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Import Students from CSV
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Records are validated automatically against duplicate IDs and email addresses.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close import modal"
            className="cursor-pointer rounded-lg p-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-8 text-center transition-colors"
            style={{
              borderColor: dragging ? 'var(--accent)' : 'var(--border-strong)',
              backgroundColor: dragging ? 'var(--accent-soft)' : 'var(--bg-surface-muted)',
            }}
          >
            <FileSpreadsheet className="h-8 w-8" style={{ color: 'var(--accent)' }} />
            <p
              className="mt-3 text-sm font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {fileName ? fileName : 'Drop your CSV file here or browse from disk'}
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              Required columns: Student ID, Full Name, Email, Department, Academic Year
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={handleFileChange}
            />

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Upload className="h-3.5 w-3.5" />
                Choose CSV File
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
                <Download className="h-3.5 w-3.5" />
                Download Template
              </button>
            </div>
          </div>

          {result && (
            <div className="mt-6 space-y-4">
              {result.headerError ? (
                <div
                  className="flex items-start gap-2.5 rounded-lg border p-3.5 text-sm"
                  style={{
                    borderColor: 'var(--danger)',
                    backgroundColor: 'var(--danger-soft)',
                    color: 'var(--danger)',
                  }}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{result.headerError}</span>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    <div
                      className="rounded-lg border p-3"
                      style={{
                        borderColor: 'var(--border-color)',
                        backgroundColor: 'var(--success-soft)',
                      }}
                    >
                      <p className="text-xs font-medium" style={{ color: 'var(--success)' }}>
                        Valid rows
                      </p>
                      <p
                        className="tabular-nums mt-0.5 text-xl font-bold"
                        style={{ color: 'var(--success)' }}
                      >
                        {result.validStudents.length}
                      </p>
                    </div>
                    <div
                      className="rounded-lg border p-3"
                      style={{
                        borderColor: 'var(--border-color)',
                        backgroundColor: 'var(--warning-soft)',
                      }}
                    >
                      <p className="text-xs font-medium" style={{ color: 'var(--warning)' }}>
                        Duplicates skipped
                      </p>
                      <p
                        className="tabular-nums mt-0.5 text-xl font-bold"
                        style={{ color: 'var(--warning)' }}
                      >
                        {result.duplicates.length}
                      </p>
                    </div>
                    <div
                      className="rounded-lg border p-3"
                      style={{
                        borderColor: 'var(--border-color)',
                        backgroundColor: 'var(--danger-soft)',
                      }}
                    >
                      <p className="text-xs font-medium" style={{ color: 'var(--danger)' }}>
                        Invalid rows
                      </p>
                      <p
                        className="tabular-nums mt-0.5 text-xl font-bold"
                        style={{ color: 'var(--danger)' }}
                      >
                        {result.errors.length}
                      </p>
                    </div>
                  </div>

                  {result.validStudents.length > 0 && (
                    <div>
                      <p
                        className="mb-2 flex items-center gap-1.5 text-xs font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} />
                        Ready to import ({result.validStudents.length})
                      </p>
                      <div
                        className="max-h-40 overflow-y-auto rounded-lg border"
                        style={{ borderColor: 'var(--border-color)' }}
                      >
                        <table className="w-full text-left text-xs">
                          <tbody>
                            {result.validStudents.slice(0, 12).map((student) => (
                              <tr
                                key={student.studentId}
                                className="border-b last:border-b-0"
                                style={{ borderColor: 'var(--border-color)' }}
                              >
                                <td
                                  className="font-mono-tabular px-3 py-2 font-medium"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  {student.studentId}
                                </td>
                                <td
                                  className="px-3 py-2"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  {student.fullName}
                                </td>
                                <td
                                  className="px-3 py-2"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  {student.department}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {(result.duplicates.length > 0 || result.errors.length > 0) && (
                    <div>
                      <p
                        className="mb-2 text-xs font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Skipped rows ({result.duplicates.length + result.errors.length})
                      </p>
                      <ul
                        className="max-h-36 space-y-1.5 overflow-y-auto rounded-lg border p-3 text-xs"
                        style={{
                          borderColor: 'var(--border-color)',
                          backgroundColor: 'var(--bg-surface-muted)',
                        }}
                      >
                        {[...result.duplicates, ...result.errors]
                          .slice(0, 20)
                          .map((issue, idx) => (
                            <li
                              key={`${issue.rowNumber}-${idx}`}
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              <span className="font-mono-tabular font-semibold">
                                Row {issue.rowNumber}:
                              </span>{' '}
                              {issue.reason}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-6 py-4"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--bg-surface-muted)',
          }}
        >
          <button
            type="button"
            onClick={reset}
            disabled={!result}
            className="cursor-pointer text-xs font-medium disabled:opacity-40"
            style={{ color: 'var(--text-secondary)' }}
          >
            Reset selection
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!result || result.validStudents.length === 0}
              onClick={handleConfirmImport}
              className="cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              Import{' '}
              {result && result.validStudents.length > 0
                ? `${result.validStudents.length} Record${
                    result.validStudents.length === 1 ? '' : 's'
                  }`
                : 'Records'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
