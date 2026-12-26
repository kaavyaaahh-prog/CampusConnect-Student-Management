import { useCallback, useEffect, useMemo, useState } from 'react';
import { PageRoute, Student, StudentFormValues } from './types/student';
import { useTheme } from './hooks/useTheme';
import { useStudents } from './hooks/useStudents';
import { useToast } from './hooks/useToast';
import { exportStudentsToCsv } from './utils/csv';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { OverviewPage } from './pages/OverviewPage';
import { StudentsPage } from './pages/StudentsPage';
import { StudentFormPage } from './pages/StudentFormPage';
import { StudentProfilePage } from './pages/StudentProfilePage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ThemeGalleryPage } from './pages/ThemeGalleryPage';
import { SettingsPage } from './pages/SettingsPage';
import { ConfirmDialog } from './components/ConfirmDialog';
import { CsvImportModal } from './components/CsvImportModal';
import { SearchModal } from './components/SearchModal';
import { ToastContainer } from './components/ToastContainer';

export default function App() {
  const { themeId, theme, mode, setThemeId, setMode, toggleMode } = useTheme();
  const {
    students,
    activities,
    addStudent,
    updateStudent,
    deleteStudent,
    importStudents,
    logExport,
    clearAllStudents,
    clearActivities,
    loadSampleCohort,
  } = useStudents();
  const { toasts, showToast, dismissToast } = useToast();

  // Landing page is the default entry view
  const [showDashboard, setShowDashboard] = useState(false);
  const [route, setRoute] = useState<PageRoute>('overview');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Student | null>(null);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) ?? null,
    [students, selectedStudentId]
  );

  // Global Cmd/Ctrl + K quick search shortcut inside dashboard
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!showDashboard) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showDashboard]);

  const navigate = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    setShowDashboard(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReturnHome = useCallback(() => {
    setShowDashboard(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleExploreDashboard = useCallback(() => {
    setRoute('overview');
    setShowDashboard(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleViewStudent = useCallback(
    (id: string) => {
      setSelectedStudentId(id);
      navigate('student-profile');
    },
    [navigate]
  );

  const handleEditStudent = useCallback(
    (id: string) => {
      setSelectedStudentId(id);
      navigate('edit-student');
    },
    [navigate]
  );

  const handleCreateStudent = useCallback(
    (values: StudentFormValues) => {
      const created = addStudent(values);
      showToast(
        'Student registered',
        `${created.fullName} (${created.studentId}) has been added.`,
        'success'
      );
      setSelectedStudentId(created.id);
      navigate('student-profile');
    },
    [addStudent, showToast, navigate]
  );

  const handleUpdateStudent = useCallback(
    (values: StudentFormValues) => {
      if (!selectedStudentId) return;
      const updated = updateStudent(selectedStudentId, values);
      showToast(
        'Record updated',
        updated ? `Saved changes for ${updated.fullName}.` : 'Student record updated.',
        'success'
      );
      navigate('student-profile');
    },
    [selectedStudentId, updateStudent, showToast, navigate]
  );

  const handleConfirmDelete = useCallback(() => {
    if (!pendingDelete) return;
    const removedName = pendingDelete.fullName;
    const removedId = pendingDelete.id;
    deleteStudent(removedId);
    setPendingDelete(null);
    showToast('Student removed', `${removedName} was deleted from your directory.`, 'info');
    if (selectedStudentId === removedId) {
      setSelectedStudentId(null);
      navigate('students');
    }
  }, [pendingDelete, deleteStudent, showToast, selectedStudentId, navigate]);

  const handleExportCsv = useCallback(
    (rows?: Student[]) => {
      const target = rows ?? students;
      if (target.length === 0) {
        showToast('Nothing to export', 'Add at least one student record first.', 'warning');
        return;
      }
      const dateStamp = new Date().toISOString().slice(0, 10);
      exportStudentsToCsv(target, `campusconnect-students-${dateStamp}.csv`);
      logExport(target.length);
      showToast(
        'CSV exported',
        `Downloaded ${target.length} student record${target.length === 1 ? '' : 's'}.`,
        'success'
      );
    },
    [students, logExport, showToast]
  );

  const handleImportCsv = useCallback(
    (incoming: Student[]) => {
      importStudents(incoming);
      showToast(
        'Import complete',
        `Added ${incoming.length} validated student record${
          incoming.length === 1 ? '' : 's'
        }.`,
        'success'
      );
      navigate('students');
    },
    [importStudents, showToast, navigate]
  );

  const handleSelectTheme = useCallback(
    (nextThemeId: typeof themeId) => {
      setThemeId(nextThemeId);
      const label = nextThemeId
        .split('-')
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(' ');
      showToast('Theme applied', `Switched appearance to ${label}.`, 'success');
    },
    [setThemeId, showToast]
  );

  const handleResetDemoData = useCallback(() => {
    loadSampleCohort();
    setSelectedStudentId(null);
    showToast(
      'Demo data reset',
      'Restored 50 clearly labeled demo students across all 7 departments.',
      'success'
    );
  }, [loadSampleCohort, showToast]);

  const handleClearAll = useCallback(() => {
    clearAllStudents();
    setSelectedStudentId(null);
    showToast('Directory cleared', 'All local student records have been removed.', 'info');
  }, [clearAllStudents, showToast]);

  const headerMeta: Record<PageRoute, { title: string; breadcrumb: string }> = {
    overview: { title: 'Overview', breadcrumb: 'CampusConnect / Dashboard' },
    students: { title: 'Students', breadcrumb: 'CampusConnect / Directory' },
    'add-student': {
      title: 'Add Student',
      breadcrumb: 'CampusConnect / Students / Register',
    },
    'edit-student': {
      title: 'Edit Student',
      breadcrumb: 'CampusConnect / Students / Edit',
    },
    'student-profile': {
      title: selectedStudent ? selectedStudent.fullName : 'Student Profile',
      breadcrumb: 'CampusConnect / Students / Profile',
    },
    analytics: { title: 'Analytics', breadcrumb: 'CampusConnect / Insights' },
    themes: {
      title: 'Theme Gallery',
      breadcrumb: 'CampusConnect / Personalization',
    },
    settings: { title: 'Settings', breadcrumb: 'CampusConnect / Workspace' },
  };

  return (
    <>
      {!showDashboard ? (
        <LandingPage
          students={students}
          activeThemeId={themeId}
          mode={mode}
          onExploreDashboard={handleExploreDashboard}
          onInspectStudent={handleViewStudent}
          onSelectTheme={handleSelectTheme}
          onToggleMode={toggleMode}
        />
      ) : (
        <DashboardLayout
          activeRoute={route}
          pageTitle={headerMeta[route].title}
          breadcrumb={headerMeta[route].breadcrumb}
          studentCount={students.length}
          activities={activities}
          currentTheme={theme}
          mode={mode}
          onNavigate={navigate}
          onReturnHome={handleReturnHome}
          onToggleMode={toggleMode}
          onOpenSearch={() => setSearchOpen(true)}
          onExportCsv={() => handleExportCsv()}
        >
          {route === 'overview' && (
            <OverviewPage
              students={students}
              activities={activities}
              onAddStudent={() => navigate('add-student')}
              onViewAllStudents={() => navigate('students')}
              onViewStudent={handleViewStudent}
              onEditStudent={handleEditStudent}
              onViewAnalytics={() => navigate('analytics')}
              onOpenImport={() => setImportOpen(true)}
              onExportCsv={() => handleExportCsv()}
              onLoadSample={handleResetDemoData}
            />
          )}

          {route === 'students' && (
            <StudentsPage
              students={students}
              onAddStudent={() => navigate('add-student')}
              onViewStudent={handleViewStudent}
              onEditStudent={handleEditStudent}
              onDeleteRequest={(student) => setPendingDelete(student)}
              onOpenImport={() => setImportOpen(true)}
              onExportCsv={(rows) => handleExportCsv(rows)}
              onLoadSample={handleResetDemoData}
            />
          )}

          {route === 'add-student' && (
            <StudentFormPage
              mode="create"
              existingStudents={students}
              onSubmit={handleCreateStudent}
              onCancel={() => navigate('students')}
            />
          )}

          {route === 'edit-student' && (
            <StudentFormPage
              mode="edit"
              initialStudent={selectedStudent}
              existingStudents={students}
              onSubmit={handleUpdateStudent}
              onCancel={() =>
                navigate(selectedStudent ? 'student-profile' : 'students')
              }
            />
          )}

          {route === 'student-profile' && (
            <StudentProfilePage
              student={selectedStudent}
              onBack={() => navigate('students')}
              onEdit={handleEditStudent}
              onDeleteRequest={(student) => setPendingDelete(student)}
            />
          )}

          {route === 'analytics' && (
            <AnalyticsPage
              students={students}
              onAddStudent={() => navigate('add-student')}
              onExportCsv={() => handleExportCsv()}
              onLoadSample={handleResetDemoData}
            />
          )}

          {route === 'themes' && (
            <ThemeGalleryPage
              activeThemeId={themeId}
              mode={mode}
              onSelectTheme={handleSelectTheme}
              onSetMode={setMode}
            />
          )}

          {route === 'settings' && (
            <SettingsPage
              studentCount={students.length}
              activities={activities}
              activeTheme={theme}
              activeThemeId={themeId}
              mode={mode}
              onSelectTheme={handleSelectTheme}
              onSetMode={setMode}
              onExportCsv={() => handleExportCsv()}
              onOpenImport={() => setImportOpen(true)}
              onLoadSample={handleResetDemoData}
              onClearAllStudents={handleClearAll}
              onClearActivities={() => {
                clearActivities();
                showToast('Activity log cleared', undefined, 'info');
              }}
            />
          )}
        </DashboardLayout>
      )}

      <SearchModal
        open={searchOpen}
        students={students}
        onClose={() => setSearchOpen(false)}
        onSelectStudent={handleViewStudent}
        onNavigateAdd={() => navigate('add-student')}
      />

      <CsvImportModal
        open={importOpen}
        existingStudents={students}
        onClose={() => setImportOpen(false)}
        onImport={handleImportCsv}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete student record?"
        description={
          pendingDelete
            ? `Are you sure you want to remove ${pendingDelete.fullName} (${pendingDelete.studentId}) from CampusConnect? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Student"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
