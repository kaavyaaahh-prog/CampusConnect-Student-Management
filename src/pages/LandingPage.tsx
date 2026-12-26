import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Filter,
  Mail,
  MapPin,
  Menu,
  Send,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { Student } from '../types/student';
import { ColorMode, ThemeId, THEMES } from '../styles/themes';
import { CAMPUS_ARCHITECTURE_URL, DEPARTMENTS } from '../utils/constants';
import { getDepartmentShort, getInitials, isWithinDays } from '../utils/format';
import { isValidEmail } from '../utils/validation';

interface LandingPageProps {
  students: Student[];
  activeThemeId: ThemeId;
  mode: ColorMode;
  onExploreDashboard: () => void;
  onInspectStudent: (id: string) => void;
  onSelectTheme: (themeId: ThemeId) => void;
  onToggleMode: () => void;
}

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

function IntroBrandMark({ size = 32 }: { size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-xl"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #8B5CF6 0%, #38D9E6 100%)',
        boxShadow: '0 6px 20px -6px rgba(139, 92, 246, 0.65)',
        color: '#FFFFFF',
      }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3L2 8.5L12 14L22 8.5L12 3Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 11V16.2C6 16.2 8.5 19 12 19C15.5 19 18 16.2 18 16.2V11"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function LandingPage({
  students,
  onExploreDashboard,
  onInspectStudent,
}: LandingPageProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [aboutImageError, setAboutImageError] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const stats = useMemo(() => {
    const activeCount = students.filter((s) => s.status === 'Active').length;
    const recentCount = students.filter((s) => isWithinDays(s.registrationDate, 30)).length;
    const deptCount = new Set(students.map((s) => s.department)).size;
    const demoCount = students.filter((s) => s.isDemo).length;
    const activeRate =
      students.length > 0 ? Math.round((activeCount / students.length) * 100) : 0;
    return {
      total: students.length,
      active: activeCount,
      recent: recentCount,
      departments: deptCount,
      demoCount,
      activeRate,
    };
  }, [students]);

  const miniTrend = useMemo(() => {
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
      if (idx !== undefined) months[idx].count += 1;
    }
    return months;
  }, [students]);

  const maxTrendCount = Math.max(1, ...miniTrend.map((m) => m.count));

  const departmentBreakdown = useMemo(() => {
    return DEPARTMENTS.map((dept) => ({
      dept,
      short: getDepartmentShort(dept),
      count: students.filter((s) => s.department === dept).length,
    }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  }, [students]);

  const maxDeptCount = Math.max(1, ...departmentBreakdown.map((d) => d.count));

  const featuredStudents = useMemo(() => {
    return [...students]
      .sort(
        (a, b) =>
          new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime()
      )
      .slice(0, 2);
  }, [students]);

  const scrollToSection = (id: string) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};
    if (!contactName.trim() || contactName.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!contactEmail.trim() || !isValidEmail(contactEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!contactMessage.trim() || contactMessage.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactMessage('');
  };

  const features = [
    {
      number: '01',
      title: 'Student Registration',
      description:
        'Capture complete profiles with structured validation across personal, academic, and contact fields while preventing duplicate Student IDs and emails.',
      meta: '7 departments · Inline validation',
      icon: UserPlus,
      accent: '#B9A5FF',
      iconBg: 'rgba(139, 92, 246, 0.16)',
      iconBorder: 'rgba(185, 165, 255, 0.28)',
    },
    {
      number: '02',
      title: 'Smart Student Management',
      description:
        'View full student profiles, edit records cleanly, import or export validated CSV rosters, and remove entries safely through confirmation dialogs.',
      meta: 'Full CRUD · CSV import & export',
      icon: Users,
      accent: '#38D9E6',
      iconBg: 'rgba(56, 217, 230, 0.14)',
      iconBorder: 'rgba(56, 217, 230, 0.28)',
    },
    {
      number: '03',
      title: 'Quick Search & Filtering',
      description:
        'Find any student instantly by name, ID, email, or department. Combine multi-field filters, sortable columns, pagination, and the ⌘K quick finder.',
      meta: 'Multi-filter · Instant sorting',
      icon: Filter,
      accent: '#B9A5FF',
      iconBg: 'rgba(139, 92, 246, 0.16)',
      iconBorder: 'rgba(185, 165, 255, 0.28)',
    },
    {
      number: '04',
      title: 'Interactive Analytics',
      description:
        'Monitor live enrollment trends, compare department distributions, examine academic year cohorts, and review matrix breakdowns derived from real data.',
      meta: '6M & 12M trends · Live charts',
      icon: BarChart3,
      accent: '#38D9E6',
      iconBg: 'rgba(56, 217, 230, 0.14)',
      iconBorder: 'rgba(56, 217, 230, 0.28)',
    },
  ];

  // Build SVG polyline for mini trend preview
  const sparkWidth = 280;
  const sparkHeight = 76;
  const sparkPoints = miniTrend.map((point, idx) => {
    const x =
      miniTrend.length > 1
        ? (idx / (miniTrend.length - 1)) * (sparkWidth - 16) + 8
        : sparkWidth / 2;
    const y = sparkHeight - 10 - (point.count / maxTrendCount) * (sparkHeight - 22);
    return { x, y, ...point };
  });
  const sparkLine = sparkPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const sparkArea =
    sparkPoints.length > 0
      ? `${sparkLine} L ${sparkPoints[sparkPoints.length - 1].x.toFixed(1)} ${sparkHeight} L ${sparkPoints[0].x.toFixed(1)} ${sparkHeight} Z`
      : '';

  return (
    <div className="cc-intro relative min-h-screen w-full overflow-x-clip">
      {/* Ambient background grid & lighting orbs */}
      <div
        className="cc-subtle-grid pointer-events-none absolute inset-x-0 top-0 h-[820px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-[-8%] h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ backgroundColor: 'rgba(139, 92, 246, 0.22)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-44 right-[-6%] h-[380px] w-[380px] rounded-full blur-[130px]"
        style={{ backgroundColor: 'rgba(56, 217, 230, 0.14)' }}
        aria-hidden="true"
      />

      {/* Top Navigation — crisp 3-zone contract */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          backgroundColor: 'rgba(11, 16, 32, 0.72)',
          borderColor: 'rgba(255, 255, 255, 0.07)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap"
          >
            <IntroBrandMark size={30} />
            <span
              className="cc-intro-heading text-lg whitespace-nowrap"
              style={{ color: '#F8FAFC' }}
            >
              CampusConnect
            </span>
          </button>

          <nav
            className="cc-intro-nav hidden items-center gap-8 text-sm md:flex"
            aria-label="Primary landing navigation"
          >
            {[
              { id: 'home', label: 'Home' },
              { id: 'features', label: 'Features' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="cursor-pointer whitespace-nowrap shrink-0 text-[#A6B1C5] transition-colors hover:text-[#F8FAFC]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onExploreDashboard}
              className="cc-intro-btn cc-gradient-btn hidden cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Get Started
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="cc-glass-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg md:hidden"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div
            className="border-t px-4 py-4 md:hidden"
            style={{
              backgroundColor: 'rgba(11, 16, 32, 0.96)',
              borderColor: 'rgba(255, 255, 255, 0.08)',
            }}
          >
            <nav className="cc-intro-nav flex flex-col gap-1" aria-label="Mobile navigation">
              {[
                { id: 'home', label: 'Home' },
                { id: 'features', label: 'Features' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm text-[#A6B1C5] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  onExploreDashboard();
                }}
                className="cc-intro-btn cc-gradient-btn mt-3 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Split-Layout Hero Section */}
      <section
        id="home"
        className="relative mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28"
      >
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="cc-hero-reveal lg:col-span-6">
            <p
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: '#B9A5FF' }}
            >
              SMART CAMPUS MANAGEMENT PLATFORM
            </p>

            <h1
              className="cc-intro-heading mt-5 text-4xl leading-[1.06] sm:text-5xl xl:text-[60px]"
              style={{ color: '#F8FAFC', textWrap: 'balance' }}
            >
              One Campus.{' '}
              <span className="cc-gradient-text">Every Student.</span>{' '}
              Everything Connected.
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-[1.7] sm:text-lg"
              style={{ color: '#A6B1C5' }}
            >
              A refined workspace for modern academic teams. Register new cohorts,
              organize departments, search records effortlessly, and explore live
              enrollment analytics with instant browser persistence.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onExploreDashboard}
                className="cc-intro-btn cc-gradient-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm whitespace-nowrap"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('features')}
                className="cc-intro-btn cc-glass-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm whitespace-nowrap"
              >
                Explore Features
              </button>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium"
              style={{ color: '#A6B1C5' }}
            >
              <span className="tabular-nums">
                {stats.total} records loaded
                {stats.demoCount > 0 ? ' (demo dataset)' : ''}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>{DEPARTMENTS.length} departments</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>{THEMES.length} dashboard themes</span>
            </div>
          </div>

          {/* Right Floating Glassmorphism Dashboard Preview */}
          <div className="relative lg:col-span-6">
            {/* Subtle decorative floating shapes */}
            <div
              className="cc-float-slow pointer-events-none absolute -top-6 -right-4 h-24 w-24 rounded-2xl border opacity-50"
              style={{
                borderColor: 'rgba(56, 217, 230, 0.25)',
                background:
                  'linear-gradient(135deg, rgba(56, 217, 230, 0.12), transparent)',
              }}
              aria-hidden="true"
            />
            <div
              className="cc-float-delayed pointer-events-none absolute -bottom-8 left-6 h-20 w-20 rounded-full border opacity-50"
              style={{
                borderColor: 'rgba(139, 92, 246, 0.28)',
                background:
                  'radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* Main layered glass preview frame */}
            <div className="relative mx-auto max-w-xl lg:ml-auto">
              <div className="cc-glass-card overflow-hidden rounded-2xl p-5 sm:p-6">
                {/* Preview Header */}
                <div
                  className="flex items-center justify-between border-b pb-4"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <IntroBrandMark size={24} />
                    <div>
                      <p className="text-xs font-semibold text-[#F8FAFC]">
                        CampusConnect Workspace
                      </p>
                      <p className="text-[11px] text-[#A6B1C5]">
                        Live overview · Synced locally
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onExploreDashboard}
                    className="cc-intro-btn cursor-pointer text-xs text-[#38D9E6] transition-opacity hover:opacity-80"
                  >
                    Open →
                  </button>
                </div>

                {/* Live KPI strip */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: 'rgba(11, 16, 32, 0.55)',
                      borderColor: 'rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A6B1C5]">Students</span>
                      <Users className="h-3.5 w-3.5 text-[#B9A5FF]" />
                    </div>
                    <p className="tabular-nums mt-1.5 text-xl font-bold text-[#F8FAFC]">
                      {stats.total}
                    </p>
                  </div>
                  <div
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: 'rgba(11, 16, 32, 0.55)',
                      borderColor: 'rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A6B1C5]">Active</span>
                      <UserCheck className="h-3.5 w-3.5 text-[#38D9E6]" />
                    </div>
                    <p className="tabular-nums mt-1.5 text-xl font-bold text-[#F8FAFC]">
                      {stats.activeRate}%
                    </p>
                  </div>
                  <div
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: 'rgba(11, 16, 32, 0.55)',
                      borderColor: 'rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A6B1C5]">Depts</span>
                      <Building2 className="h-3.5 w-3.5 text-[#B9A5FF]" />
                    </div>
                    <p className="tabular-nums mt-1.5 text-xl font-bold text-[#F8FAFC]">
                      {stats.departments}/{DEPARTMENTS.length}
                    </p>
                  </div>
                </div>

                {/* Live Registration Trend Sparkline */}
                <div
                  className="mt-4 rounded-xl border p-4"
                  style={{
                    backgroundColor: 'rgba(11, 16, 32, 0.45)',
                    borderColor: 'rgba(255, 255, 255, 0.07)',
                  }}
                >
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#F8FAFC]">
                      Enrollment Activity
                    </span>
                    <span className="text-[11px] text-[#A6B1C5]">Last 6 months</span>
                  </div>
                  <svg
                    viewBox={`0 0 ${sparkWidth} ${sparkHeight}`}
                    className="h-auto w-full"
                    role="img"
                    aria-label="Enrollment trend preview"
                  >
                    <defs>
                      <linearGradient id="intro-spark-stroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#38D9E6" />
                      </linearGradient>
                      <linearGradient id="intro-spark-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#38D9E6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {sparkArea && <path d={sparkArea} fill="url(#intro-spark-fill)" />}
                    {sparkLine && (
                      <path
                        d={sparkLine}
                        fill="none"
                        stroke="url(#intro-spark-stroke)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {sparkPoints.map((pt) => (
                      <circle
                        key={pt.label}
                        cx={pt.x}
                        cy={pt.y}
                        r="3"
                        fill="#0B1020"
                        stroke="#38D9E6"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                  <div className="mt-1 flex justify-between px-1 text-[10px] text-[#A6B1C5]">
                    {miniTrend.map((m) => (
                      <span key={m.key}>{m.label}</span>
                    ))}
                  </div>
                </div>

                {/* Department Distribution Preview */}
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#A6B1C5]">
                    <span>Department Distribution</span>
                    <span>Live cohort counts</span>
                  </div>
                  {departmentBreakdown.map((item, idx) => {
                    const width = Math.max(12, Math.round((item.count / maxDeptCount) * 100));
                    return (
                      <div key={item.dept} className="flex items-center gap-3">
                        <span className="w-11 shrink-0 font-mono-tabular text-[11px] text-[#A6B1C5]">
                          {item.short}
                        </span>
                        <div
                          className="h-2 flex-1 overflow-hidden rounded-full"
                          style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)' }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${width}%`,
                              background:
                                idx % 2 === 0
                                  ? 'linear-gradient(90deg, #8B5CF6, #B9A5FF)'
                                  : 'linear-gradient(90deg, #38D9E6, #8B5CF6)',
                            }}
                          />
                        </div>
                        <span className="tabular-nums w-6 text-right text-[11px] font-semibold text-[#F8FAFC]">
                          {item.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Layered Floating Student Profile Cards */}
              {featuredStudents.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:-ml-8 lg:mr-8 lg:-mt-7">
                  {featuredStudents.map((student, idx) => (
                    <button
                      key={student.id}
                      type="button"
                      onClick={() => onInspectStudent(student.id)}
                      className={`cc-glass-card cc-glass-card-hover flex cursor-pointer items-center gap-3 rounded-xl p-3.5 text-left ${
                        idx === 0 ? 'cc-float-slow' : 'cc-float-delayed'
                      }`}
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                        style={{
                          background:
                            idx === 0
                              ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.35), rgba(56, 217, 230, 0.2))'
                              : 'linear-gradient(135deg, rgba(56, 217, 230, 0.3), rgba(139, 92, 246, 0.2))',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          color: '#F8FAFC',
                        }}
                      >
                        {getInitials(student.fullName)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold text-[#F8FAFC]">
                          {student.fullName}
                        </span>
                        <span className="block truncate text-[11px] text-[#A6B1C5]">
                          {getDepartmentShort(student.department)} · {student.academicYear}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section — Four Glass Cards */}
      <section
        id="features"
        className="relative border-t py-20 sm:py-28"
        style={{ borderColor: 'rgba(255, 255, 255, 0.06)' }}
      >
        <div
          className="pointer-events-none absolute top-16 left-1/2 h-64 w-[680px] -translate-x-1/2 rounded-full blur-[130px]"
          style={{ backgroundColor: 'rgba(139, 92, 246, 0.12)' }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: '#38D9E6' }}
            >
              Core Features
            </p>
            <h2
              className="cc-intro-heading mt-3 text-3xl leading-[1.12] sm:text-4xl"
              style={{ color: '#F8FAFC', textWrap: 'balance' }}
            >
              Everything needed to manage a campus directory with{' '}
              <span className="cc-gradient-text">precision</span>.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A6B1C5]">
              Purpose-built workflows for registration, record management, instant
              lookup, and visual cohort analytics—all working locally out of the box.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className="cc-glass-card cc-glass-card-hover flex flex-col justify-between rounded-2xl p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: feature.iconBg,
                          borderColor: feature.iconBorder,
                          color: feature.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-tabular text-xs font-medium text-[#A6B1C5]/75">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="cc-intro-heading mt-6 text-xl text-[#F8FAFC]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.7] text-[#A6B1C5]">
                      {feature.description}
                    </p>
                  </div>

                  <p
                    className="mt-6 border-t pt-4 text-xs font-medium text-[#B9A5FF]/85"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.07)' }}
                  >
                    {feature.meta}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="border-t py-20 sm:py-24"
        style={{
          borderColor: 'rgba(255, 255, 255, 0.06)',
          backgroundColor: 'rgba(17, 26, 48, 0.35)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
            <div
              className="relative min-h-[280px] overflow-hidden rounded-2xl border"
              style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
            >
              {aboutImageError ? (
                <div
                  className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(56, 217, 230, 0.12))',
                  }}
                >
                  <Building2 className="h-10 w-10 text-[#B9A5FF]" />
                  <p className="mt-3 text-sm font-semibold text-[#F8FAFC]">
                    Modern Academic Operations
                  </p>
                </div>
              ) : (
                <>
                  <img
                    src={CAMPUS_ARCHITECTURE_URL}
                    alt="Modern sunlit university administration atrium"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImageError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(11, 16, 32, 0.72) 0%, rgba(11, 16, 32, 0.18) 60%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />
                </>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <p
                className="text-xs font-semibold tracking-[0.18em] uppercase"
                style={{ color: '#B9A5FF' }}
              >
                About CampusConnect
              </p>
              <h2
                className="cc-intro-heading mt-3 text-3xl leading-[1.12] sm:text-4xl"
                style={{ color: '#F8FAFC', textWrap: 'balance' }}
              >
                Built for calm clarity across every semester.
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-[#A6B1C5]">
                CampusConnect runs entirely inside your browser using LocalStorage, so
                teams can register students, inspect analytics, import spreadsheets, and
                switch between 12 curated dashboard themes without waiting on backend
                provisioning.
              </p>
              <p className="mt-3.5 text-sm leading-[1.7] text-[#A6B1C5]/90">
                Fifty clearly labeled sample/demo student records are preloaded across
                all 7 engineering departments and 4 academic years. Add new students
                alongside them, clear the directory, or reset demo data anytime inside
                Settings.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                <div>
                  <p className="tabular-nums cc-intro-heading text-2xl text-[#F8FAFC]">
                    {stats.total}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6B1C5]">Loaded Records</p>
                </div>
                <div>
                  <p className="tabular-nums cc-intro-heading text-2xl text-[#F8FAFC]">
                    {DEPARTMENTS.length}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6B1C5]">Departments</p>
                </div>
                <div>
                  <p className="tabular-nums cc-intro-heading text-2xl text-[#F8FAFC]">
                    {THEMES.length}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6B1C5]">App Themes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-t py-20 sm:py-24"
        style={{ borderColor: 'rgba(255, 255, 255, 0.06)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p
                className="text-xs font-semibold tracking-[0.18em] uppercase"
                style={{ color: '#38D9E6' }}
              >
                Contact
              </p>
              <h2
                className="cc-intro-heading mt-3 text-3xl leading-[1.12] sm:text-4xl"
                style={{ color: '#F8FAFC', textWrap: 'balance' }}
              >
                Have questions about your workflow?
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-[#A6B1C5]">
                Reach out about department onboarding, CSV imports, or customizing themes
                for your institution.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A5FF]" />
                  <div>
                    <p className="text-xs text-[#A6B1C5]">Email</p>
                    <p className="font-semibold text-[#F8FAFC]">
                      hello@campusconnect.edu
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38D9E6]" />
                  <div>
                    <p className="text-xs text-[#A6B1C5]">Runtime</p>
                    <p className="font-semibold text-[#F8FAFC]">
                      Browser LocalStorage · Instant offline-friendly access
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="cc-glass-card rounded-2xl p-6 sm:p-8">
                {contactSubmitted ? (
                  <div className="py-8 text-center">
                    <div
                      className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'rgba(56, 217, 230, 0.14)',
                        color: '#38D9E6',
                      }}
                    >
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="cc-intro-heading text-lg text-[#F8FAFC]">
                      Message received
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#A6B1C5]">
                      Thank you for writing. This application runs locally in your
                      browser, so no external email was sent.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="cc-intro-btn cc-glass-btn mt-6 cursor-pointer rounded-lg px-4 py-2 text-sm"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="intro-contact-name"
                          className="mb-1.5 block text-xs font-medium text-[#A6B1C5]"
                        >
                          Full Name
                        </label>
                        <input
                          id="intro-contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A6B1C5]/50 outline-none focus:border-[#8B5CF6]"
                          style={{
                            backgroundColor: 'rgba(11, 16, 32, 0.65)',
                            borderColor: contactErrors.name
                              ? '#F87171'
                              : 'rgba(255, 255, 255, 0.1)',
                          }}
                        />
                        {contactErrors.name && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#F87171]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {contactErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="intro-contact-email"
                          className="mb-1.5 block text-xs font-medium text-[#A6B1C5]"
                        >
                          Email Address
                        </label>
                        <input
                          id="intro-contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="name@university.edu"
                          className="w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A6B1C5]/50 outline-none focus:border-[#8B5CF6]"
                          style={{
                            backgroundColor: 'rgba(11, 16, 32, 0.65)',
                            borderColor: contactErrors.email
                              ? '#F87171'
                              : 'rgba(255, 255, 255, 0.1)',
                          }}
                        />
                        {contactErrors.email && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#F87171]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {contactErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="intro-contact-subject"
                        className="mb-1.5 block text-xs font-medium text-[#A6B1C5]"
                      >
                        Subject (optional)
                      </label>
                      <input
                        id="intro-contact-subject"
                        type="text"
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        placeholder="e.g., Campus roster migration"
                        className="w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A6B1C5]/50 outline-none focus:border-[#8B5CF6]"
                        style={{
                          backgroundColor: 'rgba(11, 16, 32, 0.65)',
                          borderColor: 'rgba(255, 255, 255, 0.1)',
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="intro-contact-message"
                        className="mb-1.5 block text-xs font-medium text-[#A6B1C5]"
                      >
                        Message
                      </label>
                      <textarea
                        id="intro-contact-message"
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Share your questions about CampusConnect..."
                        className="w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A6B1C5]/50 outline-none focus:border-[#8B5CF6]"
                        style={{
                          backgroundColor: 'rgba(11, 16, 32, 0.65)',
                          borderColor: contactErrors.message
                            ? '#F87171'
                            : 'rgba(255, 255, 255, 0.1)',
                        }}
                      />
                      {contactErrors.message && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#F8FAFC]/90">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#F87171]" />
                          <span className="text-[#F87171]">{contactErrors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="cc-intro-btn cc-gradient-btn inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="cc-glass-card relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full blur-[100px]"
              style={{ backgroundColor: 'rgba(139, 92, 246, 0.34)' }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-56 rounded-full blur-[100px]"
              style={{ backgroundColor: 'rgba(56, 217, 230, 0.22)' }}
              aria-hidden="true"
            />

            <div className="relative">
              <h2
                className="cc-intro-heading mx-auto max-w-2xl text-3xl leading-[1.12] sm:text-4xl lg:text-[44px]"
                style={{ color: '#F8FAFC', textWrap: 'balance' }}
              >
                Ready to simplify student management?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#A6B1C5]">
                Open the live dashboard to browse 50 demo records, register new
                students, test CSV imports, and customize your workspace theme.
              </p>
              <button
                type="button"
                onClick={onExploreDashboard}
                className="cc-intro-btn cc-gradient-btn mt-9 inline-flex cursor-pointer items-center gap-2.5 rounded-xl px-8 py-4 text-sm sm:text-base"
              >
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t py-12"
        style={{
          borderColor: 'rgba(255, 255, 255, 0.07)',
          backgroundColor: 'rgba(11, 16, 32, 0.85)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <IntroBrandMark size={28} />
                <span className="cc-intro-heading text-base text-[#F8FAFC]">
                  CampusConnect
                </span>
              </div>
              <p className="mt-2 text-xs text-[#A6B1C5]">
                Smarter Student Management. Simplified.
              </p>
            </div>

            <nav
              className="cc-intro-nav flex flex-wrap items-center gap-x-7 gap-y-2 text-sm"
              aria-label="Footer navigation"
            >
              {[
                { id: 'home', label: 'Home' },
                { id: 'features', label: 'Features' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="cursor-pointer text-[#A6B1C5] transition-colors hover:text-[#F8FAFC]"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={onExploreDashboard}
                className="cc-intro-btn cursor-pointer text-[#B9A5FF] transition-colors hover:text-[#38D9E6]"
              >
                Explore Dashboard
              </button>
            </nav>
          </div>

          <div
            className="mt-8 flex flex-col justify-between gap-2 border-t pt-6 text-xs text-[#A6B1C5]/80 sm:flex-row sm:items-center"
            style={{ borderColor: 'rgba(255, 255, 255, 0.06)' }}
          >
            <p>© 2026 CampusConnect. Sample records are clearly labeled as demo data.</p>
            <p>All student data stays in browser LocalStorage.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
