import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  AcademicYear,
  Department,
  EnrollmentStatus,
  SortDirection,
  SortField,
  Student,
} from '../types/student';
import {
  ACADEMIC_YEAR_ORDER,
  ACADEMIC_YEARS,
  DEPARTMENTS,
  ENROLLMENT_STATUSES,
} from '../utils/constants';
import { formatDate, getDepartmentShort, getInitials } from '../utils/format';
import { EmptyState } from '../components/EmptyState';
import { StatusText } from '../components/StatusText';

interface StudentsPageProps {
  students: Student[];
  onAddStudent: () => void;
  onViewStudent: (id: string) => void;
  onEditStudent: (id: string) => void;
  onDeleteRequest: (student: Student) => void;
  onOpenImport: () => void;
  onExportCsv: (rows: Student[]) => void;
  onLoadSample: () => void;
}

const PAGE_SIZE_OPTIONS = [8, 12, 20];

export function StudentsPage({
  students,
  onAddStudent,
  onViewStudent,
  onEditStudent,
  onDeleteRequest,
  onOpenImport,
  onExportCsv,
  onLoadSample,
}: StudentsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<Department | ''>('');
  const [yearFilter, setYearFilter] = useState<AcademicYear | ''>('');
  const [statusFilter, setStatusFilter] = useState<EnrollmentStatus | ''>('');
  const [sortField, setSortField] = useState<SortField>('registrationDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || departmentFilter || yearFilter || statusFilter
  );

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = students.filter((student) => {
      if (departmentFilter && student.department !== departmentFilter) return false;
      if (yearFilter && student.academicYear !== yearFilter) return false;
      if (statusFilter && student.status !== statusFilter) return false;
      if (query) {
        const matches =
          student.fullName.toLowerCase().includes(query) ||
          student.studentId.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query) ||
          student.department.toLowerCase().includes(query) ||
          student.phone.toLowerCase().includes(query);
        if (!matches) return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'academicYear') {
        comparison =
          ACADEMIC_YEAR_ORDER[a.academicYear] - ACADEMIC_YEAR_ORDER[b.academicYear];
      } else if (sortField === 'registrationDate') {
        comparison =
          new Date(a.registrationDate).getTime() - new Date(b.registrationDate).getTime();
      } else {
        comparison = a[sortField].localeCompare(b[sortField], undefined, {
          sensitivity: 'base',
        });
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [
    students,
    searchQuery,
    departmentFilter,
    yearFilter,
    statusFilter,
    sortField,
    sortDirection,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, safePage, pageSize]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'registrationDate' ? 'desc' : 'asc');
    }
    setPage(1);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('');
    setYearFilter('');
    setStatusFilter('');
    setPage(1);
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
    ) : (
      <ArrowDown className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
    );
  };

  return (
    <div className="animate-page-in space-y-5">
      {/* Page header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            className="text-xl font-bold tracking-tight sm:text-2xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Student Directory
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            <span className="tabular-nums font-medium">{filteredAndSorted.length}</span> of{' '}
            <span className="tabular-nums font-medium">{students.length}</span> student
            {students.length === 1 ? '' : 's'} shown
            {students.some((s) => s.isDemo)
              ? ` · ${students.filter((s) => s.isDemo).length} demo records`
              : ''}
            {hasActiveFilters ? ' · Filtered' : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenImport}
            className="theme-transition inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium whitespace-nowrap"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <Upload className="h-4 w-4" />
            Import CSV
          </button>
          <button
            type="button"
            onClick={() => onExportCsv(filteredAndSorted)}
            disabled={filteredAndSorted.length === 0}
            className="theme-transition inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={onAddStudent}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            <UserPlus className="h-4 w-4" />
            Add Student
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div
        className="theme-transition rounded-xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-12">
          <div className="relative md:col-span-2 xl:col-span-4">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, ID, email, or department..."
              aria-label="Search students"
              className="w-full rounded-lg border py-2 pr-3 pl-9 text-sm"
              style={{
                backgroundColor: 'var(--bg-input)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="xl:col-span-3">
            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value as Department | '');
                setPage(1);
              }}
              aria-label="Filter by department"
              className="w-full cursor-pointer rounded-lg border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg-input)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="xl:col-span-2">
            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value as AcademicYear | '');
                setPage(1);
              }}
              aria-label="Filter by academic year"
              className="w-full cursor-pointer rounded-lg border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg-input)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">All Years</option>
              {ACADEMIC_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="xl:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as EnrollmentStatus | '');
                setPage(1);
              }}
              aria-label="Filter by enrollment status"
              className="w-full cursor-pointer rounded-lg border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg-input)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">All Statuses</option>
              {ENROLLMENT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end xl:col-span-1">
            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-40"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-surface-muted)',
                color: 'var(--text-secondary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Empty States */}
      {students.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="No students registered yet"
          description="Start building your campus registry by adding a student manually or importing an existing CSV roster."
          primaryAction={{
            label: 'Add Student',
            onClick: onAddStudent,
            icon: <UserPlus className="h-4 w-4" />,
          }}
          secondaryAction={{
            label: 'Load 50 Demo Students',
            onClick: onLoadSample,
          }}
        />
      ) : filteredAndSorted.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title="No records match your filters"
          description="Try broadening your search query or clearing the department, year, or status filters."
          primaryAction={{
            label: 'Clear Filters',
            onClick: clearFilters,
            icon: <RotateCcw className="h-4 w-4" />,
          }}
        />
      ) : (
        <div
          className="theme-transition overflow-hidden rounded-xl border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {/* Desktop / Tablet Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr
                  className="border-b text-xs font-semibold"
                  style={{
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--bg-surface-muted)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <th className="px-5 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('studentId')}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap"
                    >
                      Student ID {renderSortIcon('studentId')}
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('fullName')}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap"
                    >
                      Student Name {renderSortIcon('fullName')}
                    </button>
                  </th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('department')}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap"
                    >
                      Department {renderSortIcon('department')}
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('academicYear')}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap"
                    >
                      Year {renderSortIcon('academicYear')}
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('status')}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap"
                    >
                      Status {renderSortIcon('status')}
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('registrationDate')}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap"
                    >
                      Registered {renderSortIcon('registrationDate')}
                    </button>
                  </th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRows.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b transition-colors last:border-b-0"
                    style={{ borderColor: 'var(--border-color)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <td
                      className="font-mono-tabular px-5 py-3 text-xs font-medium whitespace-nowrap"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {student.studentId}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => onViewStudent(student.id)}
                        className="flex cursor-pointer items-center gap-2.5 text-left"
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          {getInitials(student.fullName)}
                        </span>
                        <span className="min-w-0">
                          <span
                            className="block font-semibold whitespace-nowrap"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {student.fullName}
                          </span>
                          {student.isDemo && (
                            <span
                              className="block text-[11px] font-medium"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              Demo record
                            </span>
                          )}
                        </span>
                      </button>
                    </td>
                    <td
                      className="max-w-[210px] truncate px-4 py-3 text-xs"
                      style={{ color: 'var(--text-muted)' }}
                      title={student.email}
                    >
                      {student.email}
                    </td>
                    <td
                      className="px-4 py-3 text-xs whitespace-nowrap"
                      style={{ color: 'var(--text-secondary)' }}
                      title={student.department}
                    >
                      {getDepartmentShort(student.department)}
                    </td>
                    <td
                      className="px-4 py-3 text-xs whitespace-nowrap"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {student.academicYear}
                    </td>
                    <td className="px-4 py-3">
                      <StatusText status={student.status} />
                    </td>
                    <td
                      className="tabular-nums px-4 py-3 text-xs whitespace-nowrap"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {formatDate(student.registrationDate)}
                    </td>
                    <td className="px-5 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onViewStudent(student.id)}
                          aria-label={`View ${student.fullName}`}
                          title="View details"
                          className="cursor-pointer rounded-md p-1.5"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditStudent(student.id)}
                          aria-label={`Edit ${student.fullName}`}
                          title="Edit student"
                          className="cursor-pointer rounded-md p-1.5"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRequest(student)}
                          aria-label={`Delete ${student.fullName}`}
                          title="Delete student"
                          className="cursor-pointer rounded-md p-1.5"
                          style={{ color: 'var(--danger)' }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y md:hidden" style={{ borderColor: 'var(--border-color)' }}>
            {paginatedRows.map((student) => (
              <div
                key={student.id}
                className="p-4"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onViewStudent(student.id)}
                    className="flex min-w-0 cursor-pointer items-center gap-3 text-left"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {getInitials(student.fullName)}
                    </span>
                    <div className="min-w-0">
                      <p
                        className="truncate text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {student.fullName}
                      </p>
                      <p
                        className="font-mono-tabular text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {student.studentId}
                        {student.isDemo ? ' · Demo' : ''}
                      </p>
                    </div>
                  </button>
                  <StatusText status={student.status} />
                </div>

                <div
                  className="mt-3 space-y-1 text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <p className="truncate">{student.email}</p>
                  <p style={{ color: 'var(--text-muted)' }}>
                    {getDepartmentShort(student.department)} · {student.academicYear} ·{' '}
                    {formatDate(student.registrationDate)}
                  </p>
                </div>

                <div className="mt-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onViewStudent(student.id)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditStudent(student.id)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRequest(student)}
                    aria-label={`Delete ${student.fullName}`}
                    className="inline-flex cursor-pointer items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border-color)',
                      color: 'var(--danger)',
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Footer */}
          <div
            className="flex flex-col items-center justify-between gap-3 border-t px-5 py-3.5 text-xs sm:flex-row"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface-muted)',
              color: 'var(--text-muted)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="tabular-nums">
                Showing {(safePage - 1) * pageSize + 1}–
                {Math.min(safePage * pageSize, filteredAndSorted.length)} of{' '}
                {filteredAndSorted.length}
              </span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                aria-label="Rows per page"
                className="cursor-pointer rounded-md border px-2 py-1 text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                {PAGE_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt} / page
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span
                className="tabular-nums px-2.5 text-xs font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
