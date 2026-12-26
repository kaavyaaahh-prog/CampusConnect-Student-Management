import { useMemo, useState } from 'react';
import { BarChart3, Download, UserPlus } from 'lucide-react';
import { Student } from '../types/student';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  ENROLLMENT_STATUSES,
  GENDERS,
} from '../utils/constants';
import { getDepartmentShort } from '../utils/format';
import {
  DonutChart,
  HorizontalBarChart,
  RegistrationTrendChart,
  TimeSeriesPoint,
} from '../components/Charts';
import { EmptyState } from '../components/EmptyState';

interface AnalyticsPageProps {
  students: Student[];
  onAddStudent: () => void;
  onExportCsv: () => void;
  onLoadSample: () => void;
}

export function AnalyticsPage({
  students,
  onAddStudent,
  onExportCsv,
  onLoadSample,
}: AnalyticsPageProps) {
  const [rangeMonths, setRangeMonths] = useState<6 | 12>(6);

  const timelineData: TimeSeriesPoint[] = useMemo(() => {
    const months: { key: string; label: string; count: number }[] = [];
    const now = new Date();
    for (let i = rangeMonths - 1; i >= 0; i -= 1) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleDateString('en-US', { month: 'short' });
      months.push({ key, label, count: 0 });
    }
    const indexByKey = new Map(months.map((m, idx) => [m.key, idx]));
    for (const student of students) {
      const d = new Date(student.registrationDate);
      if (Number.isNaN(d.getTime())) continue;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const idx = indexByKey.get(key);
      if (idx !== undefined) months[idx].count += 1;
    }
    return months.map(({ label, count }) => ({ label, count }));
  }, [students, rangeMonths]);

  const departmentSummary = useMemo(() => {
    return DEPARTMENTS.map((dept) => {
      const deptStudents = students.filter((s) => s.department === dept);
      return {
        department: dept,
        short: getDepartmentShort(dept),
        total: deptStudents.length,
        active: deptStudents.filter((s) => s.status === 'Active').length,
        y1: deptStudents.filter((s) => s.academicYear === 'First Year').length,
        y2: deptStudents.filter((s) => s.academicYear === 'Second Year').length,
        y3: deptStudents.filter((s) => s.academicYear === 'Third Year').length,
        y4: deptStudents.filter((s) => s.academicYear === 'Fourth Year').length,
        pct:
          students.length > 0
            ? Math.round((deptStudents.length / students.length) * 100)
            : 0,
      };
    }).sort((a, b) => b.total - a.total);
  }, [students]);

  const yearSegments = useMemo(
    () =>
      ACADEMIC_YEARS.map((year) => ({
        label: year,
        value: students.filter((s) => s.academicYear === year).length,
      })),
    [students]
  );

  const genderBars = useMemo(
    () =>
      GENDERS.map((gender) => ({
        label: gender,
        value: students.filter((s) => s.gender === gender).length,
      })).filter((g) => g.value > 0),
    [students]
  );

  const statusBars = useMemo(
    () =>
      ENROLLMENT_STATUSES.map((status) => ({
        label: status,
        value: students.filter((s) => s.status === status).length,
      })),
    [students]
  );

  return (
    <div className="animate-page-in space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            className="text-xl font-bold tracking-tight sm:text-2xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Enrollment Analytics
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            Real-time breakdowns calculated from {students.length} stored student record
            {students.length === 1 ? '' : 's'}.
          </p>
        </div>

        {students.length > 0 && (
          <button
            type="button"
            onClick={onExportCsv}
            className="theme-transition inline-flex cursor-pointer items-center gap-2 self-start rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap sm:self-auto"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <Download className="h-4 w-4" />
            Export Report CSV
          </button>
        )}
      </div>

      {students.length === 0 ? (
        <EmptyState
          icon={<BarChart3 className="h-6 w-6" />}
          title="No analytics data available"
          description="Once student records are added or imported, registration trends and department breakdowns will populate here automatically."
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
      ) : (
        <>
          {/* Timeline */}
          <section
            className="theme-transition rounded-xl border p-5 sm:p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3
                  className="text-base font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Registration Timeline
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  New student registrations grouped by month
                </p>
              </div>
              <div
                className="inline-flex rounded-lg p-1"
                style={{ backgroundColor: 'var(--bg-surface-muted)' }}
              >
                {[6, 12].map((option) => {
                  const active = rangeMonths === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setRangeMonths(option as 6 | 12)}
                      className="cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                        boxShadow: active ? 'var(--shadow-sm)' : 'none',
                      }}
                    >
                      Last {option} months
                    </button>
                  );
                })}
              </div>
            </div>
            <RegistrationTrendChart data={timelineData} />
          </section>

          {/* Donut + Status + Gender */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div
              className="theme-transition rounded-xl border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="mb-5">
                <h3
                  className="text-base font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Academic Year Distribution
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Student distribution across undergraduate cohorts
                </p>
              </div>
              <DonutChart segments={yearSegments} centerLabel="Total" />
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div
                className="theme-transition rounded-xl border p-5 sm:p-6"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div className="mb-4">
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Enrollment Status
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Active, leave, graduated, and inactive counts
                  </p>
                </div>
                <HorizontalBarChart items={statusBars} total={students.length} />
              </div>

              <div
                className="theme-transition rounded-xl border p-5 sm:p-6"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div className="mb-4">
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Gender Composition
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Recorded demographics across directory
                  </p>
                </div>
                <HorizontalBarChart items={genderBars} total={students.length} />
              </div>
            </div>
          </section>

          {/* Department Summary Table */}
          <section
            className="theme-transition overflow-hidden rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div
              className="border-b px-5 py-4 sm:px-6"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <h3
                className="text-base font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Department Enrollment Matrix
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                Cohort counts broken down by department and academic year
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead>
                  <tr
                    className="border-b text-xs font-semibold"
                    style={{
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--bg-surface-muted)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <th className="px-5 py-3">Department</th>
                    <th className="px-4 py-3 text-right">Year 1</th>
                    <th className="px-4 py-3 text-right">Year 2</th>
                    <th className="px-4 py-3 text-right">Year 3</th>
                    <th className="px-4 py-3 text-right">Year 4</th>
                    <th className="px-4 py-3 text-right">Active</th>
                    <th className="px-4 py-3 text-right">Total</th>
                    <th className="px-5 py-3 text-right">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentSummary.map((row) => (
                    <tr
                      key={row.department}
                      className="border-b last:border-b-0"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <td className="px-5 py-3">
                        <span
                          className="font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {row.department}
                        </span>
                      </td>
                      <td
                        className="tabular-nums px-4 py-3 text-right text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {row.y1}
                      </td>
                      <td
                        className="tabular-nums px-4 py-3 text-right text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {row.y2}
                      </td>
                      <td
                        className="tabular-nums px-4 py-3 text-right text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {row.y3}
                      </td>
                      <td
                        className="tabular-nums px-4 py-3 text-right text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {row.y4}
                      </td>
                      <td
                        className="tabular-nums px-4 py-3 text-right text-xs font-medium"
                        style={{ color: 'var(--success)' }}
                      >
                        {row.active}
                      </td>
                      <td
                        className="tabular-nums px-4 py-3 text-right text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {row.total}
                      </td>
                      <td
                        className="tabular-nums px-5 py-3 text-right text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {row.pct}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
