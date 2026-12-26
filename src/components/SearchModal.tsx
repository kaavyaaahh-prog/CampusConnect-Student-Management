import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Student } from '../types/student';
import { getDepartmentShort, getInitials } from '../utils/format';

interface SearchModalProps {
  open: boolean;
  students: Student[];
  onClose: () => void;
  onSelectStudent: (studentId: string) => void;
  onNavigateAdd: () => void;
}

export function SearchModal({
  open,
  students,
  onClose,
  onSelectStudent,
  onNavigateAdd,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return students.slice(0, 6);
    return students
      .filter(
        (s) =>
          s.fullName.toLowerCase().includes(trimmed) ||
          s.studentId.toLowerCase().includes(trimmed) ||
          s.email.toLowerCase().includes(trimmed) ||
          s.department.toLowerCase().includes(trimmed) ||
          s.academicYear.toLowerCase().includes(trimmed)
      )
      .slice(0, 8);
  }, [query, students]);

  if (!open) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Search students"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, student ID, email, or department..."
            autoFocus
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="cursor-pointer rounded-md p-1"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {matches.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                No matching students found
              </p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                Try another keyword or register a new student record.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateAdd();
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                Add Student
              </button>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {matches.map((student) => (
                <li key={student.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStudent(student.id);
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:opacity-95"
                    style={{ backgroundColor: 'transparent' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {getInitials(student.fullName)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block truncate text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {student.fullName}
                      </span>
                      <span
                        className="block truncate text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span className="font-mono-tabular">{student.studentId}</span>
                        {' · '}
                        {getDepartmentShort(student.department)}
                        {' · '}
                        {student.academicYear}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--text-muted)' }}
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-xs"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--bg-surface-muted)',
            color: 'var(--text-muted)',
          }}
        >
          <span>
            {matches.length} of {students.length} student{students.length === 1 ? '' : 's'} shown
          </span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
