import { useMemo } from 'react';
import {
  ArrowRight,
  Building2,
  Clock,
  Download,
  Eye,
  Pencil,
  Upload,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { ActivityItem, Student } from '../types/student';
import { DEPARTMENTS } from '../utils/constants';
import {
  formatDate,
  formatRelativeTime,
  getDepartmentShort,
  getInitials,
  isWithinDays,
} from '../utils/format';
import {
  HorizontalBarChart,
  RegistrationTrendChart,
  TimeSeriesPoint,
} from '../components/Charts';
import { EmptyState } from '../components/EmptyState';
import { StatCard } from '../components/StatCard';
import { StatusText } from '../components/StatusText';

interface OverviewPageProps {
  students: Student[];
  activities: ActivityItem[];
  onAddStudent: () => void;
  onViewAllStudents: () => void;
  onViewStudent: (id: string) => void;
  onEditStudent: (id: string) => void;
  onViewAnalytics: () => void;
  onOpenImport: () => void;
  onExportCsv: () => void;
  onLoadSample: () => void;
}

export function OverviewPage({
  students,
  activities,
  onAddStudent,
  onViewAllStudents,
  onViewStudent,
  onEditStudent,
  onViewAnalytics,
  onOpenImport,
  onExportCsv,
  onLoadSample,
}: OverviewPageProps) {
  const stats = useMemo(() => {
    const activeCount = students.filter((s) => s.status === 'Active').length;
    const recentCount = students.filter((s) => isWithinDays(s.registrationDate, 30)).length;
    const deptSet = new Set(students.map((s) => s.department));
    return {
      total: students.length,
      active: activeCount,
      recent: recentCount,
      departments: deptSet.size,
      activePct:
        students.length > 0 ? Math.round((activeCount / students.length) * 100) : 0,
    };
  }, [students]);

  const trendData: TimeSeriesPoint[] = useMemo(() => {
    const months: { key: string; label: string; count: number }[] = [];
    const now = new Date();
    for (let i = 5; i >= 0; i -= 1) {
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
      if (idx !== undefined) {
        months[idx].count += 1;
      }
    }
    return months.map(({ label, count }) => ({ label, count }));
  }, [students]);

  const departmentBars = useMemo(() => {
    const counts = new Map<string, number>();
    for (const dept of DEPARTMENTS) {
      counts.set(dept, 0);
    }
    for (const student of students) {
      counts.set(student.department, (counts.get(student.department) ?? 0) + 1);
    }
    return DEPARTMENTS.map((dept) => ({
      label: dept,
      shortLabel: getDepartmentShort(dept),
      value: counts.get(dept) ?? 0,
    })).sort((a, b) => b.value - a.value);
  }, [students]);

  const recentStudents = useMemo(() => {
    return [...students]
      .sort(
        (a, b) =>
          new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime()
      )
      .slice(0, 5);
  }, [students]);

  return (
    <div className="animate-page-in space-y-6">
      {/* Header action row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            className="text-xl font-bold tracking-tight sm:text-2xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Welcome back to CampusConnect
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            Live enrollment summary, recent registrations, and department breakdown.
            {students.some((s) => s.isDemo) && (
              <>
                {' · '}
                <span>
                  Includes{' '}
                  <span className="tabular-nums font-medium">
                    {students.filter((s) => s.isDemo).length}
                  </span>{' '}
                  demo records
                </span>
              </>
            )}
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
            onClick={onExportCsv}
            disabled={students.length === 0}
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

      {/* KPI Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Students"
          value={stats.total}
          detail="Across all recorded academic years"
          icon={<Users className="h-5 w-5" />}
          onClick={onViewAllStudents}
        />
        <StatCard
          label="Active Students"
          value={stats.active}
          detail={
            stats.total > 0
              ? `${stats.activePct}% of total directory`
              : 'No active enrollments yet'
          }
          icon={<UserCheck className="h-5 w-5" />}
          onClick={onViewAllStudents}
        />
        <StatCard
          label="Recently Registered"
          value={stats.recent}
          detail="Enrolled in the last 30 days"
          icon={<Clock className="h-5 w-5" />}
          onClick={onViewAnalytics}
        />
        <StatCard
          label="Departments"
          value={`${stats.departments} / ${DEPARTMENTS.length}`}
          detail="Active departments with students"
          icon={<Building2 className="h-5 w-5" />}
          onClick={onViewAnalytics}
        />
      </section>

      {students.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="Your student directory is empty"
          description="Register your first student, import a CSV roster, or restore the 50-student demo dataset to explore analytics and reporting."
          primaryAction={{
            label: 'Register First Student',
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
          {/* Charts Grid */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div
              className="theme-transition flex flex-col rounded-xl border p-5 sm:p-6 xl:col-span-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Registration Activity
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Monthly student registrations over the last 6 months
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onViewAnalytics}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold whitespace-nowrap"
                  style={{ color: 'var(--accent)' }}
                >
                  Full analytics
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-auto">
                <RegistrationTrendChart data={trendData} />
              </div>
            </div>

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
                  Department Distribution
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Share of enrolled students by department
                </p>
              </div>
              <HorizontalBarChart items={departmentBars} total={students.length} />
            </div>
          </section>

          {/* Bottom Split: Recent Registrations + Recent Activity */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div
              className="theme-transition overflow-hidden rounded-xl border xl:col-span-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                className="flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-6"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div>
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Recent Registrations
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Latest {recentStudents.length} students added to CampusConnect
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onViewAllStudents}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold whitespace-nowrap"
                  style={{ color: 'var(--accent)' }}
                >
                  View directory
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr
                      className="border-b text-xs font-semibold"
                      style={{
                        borderColor: 'var(--border-color)',
                        backgroundColor: 'var(--bg-surface-muted)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <th className="px-5 py-3">Student</th>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Department</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Registered</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentStudents.map((student) => (
                      <tr
                        key={student.id}
                        className="border-b transition-colors last:border-b-0"
                        style={{ borderColor: 'var(--border-color)' }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            'var(--bg-surface-hover)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        <td className="px-5 py-3">
                          <button
                            type="button"
                            onClick={() => onViewStudent(student.id)}
                            className="flex cursor-pointer items-center gap-3 text-left"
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
                                className="block truncate font-semibold"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {student.fullName}
                              </span>
                              <span
                                className="block truncate text-xs"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {student.isDemo ? 'Demo · ' : ''}
                                {student.academicYear}
                              </span>
                            </span>
                          </button>
                        </td>
                        <td
                          className="font-mono-tabular px-4 py-3 text-xs font-medium whitespace-nowrap"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {student.studentId}
                        </td>
                        <td
                          className="px-4 py-3 text-xs"
                          style={{ color: 'var(--text-secondary)' }}
                          title={student.department}
                        >
                          {getDepartmentShort(student.department)}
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
                        <td className="px-5 py-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onViewStudent(student.id)}
                              aria-label={`View ${student.fullName}`}
                              title="View profile"
                              className="cursor-pointer rounded-md p-1.5 transition-colors"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditStudent(student.id)}
                              aria-label={`Edit ${student.fullName}`}
                              title="Edit student"
                              className="cursor-pointer rounded-md p-1.5 transition-colors"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div
              className="theme-transition flex flex-col rounded-xl border p-5 sm:p-6"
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
                  Recent Activity
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Latest updates across your local registry
                </p>
              </div>
              {activities.length === 0 ? (
                <p
                  className="py-8 text-center text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  No recent events recorded.
                </p>
              ) : (
                <ul className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                  {activities.slice(0, 6).map((item) => (
                    <li
                      key={item.id}
                      className="py-3 first:pt-0 last:pb-0"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p
                          className="truncate text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </p>
                        <span
                          className="shrink-0 text-[11px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {formatRelativeTime(item.timestamp)}
                        </span>
                      </div>
                      <p
                        className="mt-0.5 truncate text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
