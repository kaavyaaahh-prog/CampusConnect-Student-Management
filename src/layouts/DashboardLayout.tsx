import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  ChevronDown,
  Download,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Palette,
  Search,
  Settings,
  Sun,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { ActivityItem, PageRoute } from '../types/student';
import { ColorMode, ThemeDefinition } from '../styles/themes';
import { ADMIN_AVATAR_URL } from '../utils/constants';
import { formatRelativeTime } from '../utils/format';
import { BrandMark } from '../components/BrandMark';

interface DashboardLayoutProps {
  activeRoute: PageRoute;
  pageTitle: string;
  breadcrumb: string;
  studentCount: number;
  activities: ActivityItem[];
  currentTheme: ThemeDefinition;
  mode: ColorMode;
  onNavigate: (route: PageRoute) => void;
  onReturnHome: () => void;
  onToggleMode: () => void;
  onOpenSearch: () => void;
  onExportCsv: () => void;
  children: ReactNode;
}

interface NavItem {
  id: PageRoute;
  label: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'add-student', label: 'Add Student', icon: UserPlus },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'themes', label: 'Theme Gallery', icon: Palette },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function DashboardLayout({
  activeRoute,
  pageTitle,
  breadcrumb,
  studentCount,
  activities,
  currentTheme,
  mode,
  onNavigate,
  onReturnHome,
  onToggleMode,
  onOpenSearch,
  onExportCsv,
  children,
}: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const notifRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isNavActive = (itemId: PageRoute) => {
    if (activeRoute === itemId) return true;
    if (itemId === 'students' && (activeRoute === 'student-profile' || activeRoute === 'edit-student')) {
      return true;
    }
    return false;
  };

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div
        className="flex h-16 shrink-0 items-center justify-between border-b px-5"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex cursor-pointer items-center gap-2.5 text-left"
        >
          <BrandMark size={30} />
          <span
            className="text-[17px] font-bold tracking-tight whitespace-nowrap"
            style={{ color: 'var(--text-primary)' }}
          >
            CampusConnect
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation menu"
          className="cursor-pointer rounded-lg p-1.5 lg:hidden"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Primary navigation">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="theme-transition flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'students' && (
                  <span
                    className="tabular-nums text-xs font-semibold"
                    style={{
                      color: active ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    {studentCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <div
        className="space-y-2 border-t p-4"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onReturnHome();
          }}
          className="theme-transition flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
          style={{ color: 'var(--text-secondary)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <Home className="h-4 w-4 shrink-0" />
          Back to Landing Page
        </button>

        <button
          type="button"
          onClick={() => handleNavClick('themes')}
          className="theme-transition flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--bg-surface-muted)',
          }}
        >
          <div className="min-w-0">
            <p
              className="truncate text-xs font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {currentTheme.name}
            </p>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {mode === 'dark' ? 'Dark appearance' : 'Light appearance'}
            </p>
          </div>
          <span
            className="h-4 w-4 shrink-0 rounded-full border"
            style={{
              backgroundColor: 'var(--accent)',
              borderColor: 'var(--border-strong)',
            }}
          />
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="theme-transition flex min-h-screen w-full"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      {/* Desktop Sidebar */}
      <aside
        className="theme-transition sticky top-0 hidden h-screen w-64 shrink-0 border-r lg:block"
        style={{
          backgroundColor: 'var(--bg-sidebar)',
          borderColor: 'var(--border-color)',
        }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-40 lg:hidden"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.45)' }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="h-full w-72 max-w-[82vw] border-r"
            style={{
              backgroundColor: 'var(--bg-sidebar)',
              borderColor: 'var(--border-color)',
              boxShadow: 'var(--shadow-lg)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="theme-transition sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4 backdrop-blur-md sm:px-6 lg:px-8"
          style={{
            backgroundColor: 'var(--bg-header)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border lg:hidden"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p
                className="truncate text-xs font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                {breadcrumb}
              </p>
              <h1
                className="truncate text-base font-bold tracking-tight sm:text-lg"
                style={{ color: 'var(--text-primary)' }}
              >
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Search button */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Quick search students"
              className="theme-transition flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-2.5 text-sm sm:px-3"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-muted)',
              }}
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden text-xs font-medium sm:inline">Search</span>
              <kbd
                className="hidden rounded border px-1.5 py-0.5 text-[10px] font-medium md:inline"
                style={{
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-muted)',
                }}
              >
                ⌘K
              </kbd>
            </button>

            {/* Theme mode toggle */}
            <button
              type="button"
              onClick={onToggleMode}
              aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
              className="theme-transition flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
            >
              {mode === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                aria-label="Recent activity notifications"
                className="theme-transition relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Bell className="h-4 w-4" />
              </button>

              {notifOpen && (
                <div
                  className="animate-fade-in absolute right-0 mt-2 w-80 max-w-[90vw] overflow-hidden rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <div
                    className="flex items-center justify-between border-b px-4 py-3"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <span
                      className="text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Recent Activity
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate('overview');
                      }}
                      className="cursor-pointer text-xs font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      View all
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {activities.length === 0 ? (
                      <p
                        className="px-4 py-8 text-center text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        No recent activity recorded yet.
                      </p>
                    ) : (
                      <ul>
                        {activities.slice(0, 6).map((item) => (
                          <li
                            key={item.id}
                            className="border-b px-4 py-3 last:border-b-0"
                            style={{ borderColor: 'var(--border-color)' }}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <p
                                className="truncate text-xs font-semibold"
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
                </div>
              )}
            </div>

            {/* Profile menu */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                aria-label="Open administrator menu"
                className="theme-transition flex h-9 cursor-pointer items-center gap-2 rounded-lg border pl-1 pr-2"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                {avatarFailed ? (
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    RO
                  </span>
                ) : (
                  <img
                    src={ADMIN_AVATAR_URL}
                    alt="Registrar administrator portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="h-7 w-7 rounded-md object-cover object-top"
                  />
                )}
                <ChevronDown
                  className="hidden h-3.5 w-3.5 sm:block"
                  style={{ color: 'var(--text-muted)' }}
                />
              </button>

              {profileOpen && (
                <div
                  className="animate-fade-in absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border py-1.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <div
                    className="border-b px-4 py-2.5"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <p
                      className="text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Registrar Office
                    </p>
                    <p
                      className="truncate text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Local workspace · {studentCount} students
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate('themes');
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <Palette className="h-4 w-4" />
                    Theme Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onExportCsv();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <Download className="h-4 w-4" />
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigate('settings');
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
