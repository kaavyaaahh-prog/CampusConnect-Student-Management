import { useCallback, useEffect, useState } from 'react';
import {
  ActivityItem,
  ActivityType,
  Student,
  StudentFormValues,
} from '../types/student';
import { generateId } from '../utils/format';
import {
  buildSeedActivities,
  buildSeedStudents,
  loadActivitiesFromStorage,
  loadStudentsFromStorage,
  saveActivitiesToStorage,
  saveStudentsToStorage,
} from '../utils/storage';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(() => loadStudentsFromStorage());
  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    loadActivitiesFromStorage()
  );

  useEffect(() => {
    saveStudentsToStorage(students);
  }, [students]);

  useEffect(() => {
    saveActivitiesToStorage(activities);
  }, [activities]);

  const recordActivity = useCallback(
    (type: ActivityType, title: string, detail: string) => {
      const entry: ActivityItem = {
        id: generateId(),
        type,
        title,
        detail,
        timestamp: new Date().toISOString(),
      };
      setActivities((prev) => [entry, ...prev].slice(0, 50));
    },
    []
  );

  const addStudent = useCallback(
    (values: StudentFormValues): Student => {
      const now = new Date().toISOString();
      const newStudent: Student = {
        id: generateId(),
        studentId: values.studentId.trim(),
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        department: values.department as Student['department'],
        academicYear: values.academicYear as Student['academicYear'],
        gender: values.gender as Student['gender'],
        dateOfBirth: values.dateOfBirth,
        address: values.address.trim(),
        status: values.status,
        registrationDate: now,
        updatedAt: now,
        isDemo: false,
      };
      setStudents((prev) => [newStudent, ...prev]);
      recordActivity(
        'student_added',
        `Registered ${newStudent.fullName}`,
        `${newStudent.studentId} · ${newStudent.department}`
      );
      return newStudent;
    },
    [recordActivity]
  );

  const updateStudent = useCallback(
    (id: string, values: StudentFormValues): Student | null => {
      let updated: Student | null = null;
      const now = new Date().toISOString();

      setStudents((prev) =>
        prev.map((student) => {
          if (student.id !== id) return student;
          updated = {
            ...student,
            studentId: values.studentId.trim(),
            fullName: values.fullName.trim(),
            email: values.email.trim().toLowerCase(),
            phone: values.phone.trim(),
            department: values.department as Student['department'],
            academicYear: values.academicYear as Student['academicYear'],
            gender: values.gender as Student['gender'],
            dateOfBirth: values.dateOfBirth,
            address: values.address.trim(),
            status: values.status,
            updatedAt: now,
          };
          return updated;
        })
      );

      recordActivity(
        'student_updated',
        `Updated ${values.fullName.trim()}`,
        `${values.studentId.trim()} · ${values.department}`
      );
      return updated;
    },
    [recordActivity]
  );

  const deleteStudent = useCallback(
    (id: string) => {
      const target = students.find((s) => s.id === id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
      if (target) {
        recordActivity(
          'student_deleted',
          `Removed ${target.fullName}`,
          `${target.studentId} · ${target.department}`
        );
      }
    },
    [students, recordActivity]
  );

  const importStudents = useCallback(
    (incoming: Student[]) => {
      if (incoming.length === 0) return;
      setStudents((prev) => [...incoming, ...prev]);
      recordActivity(
        'csv_imported',
        `Imported ${incoming.length} student${incoming.length === 1 ? '' : 's'}`,
        'Added via validated CSV import'
      );
    },
    [recordActivity]
  );

  const logExport = useCallback(
    (count: number) => {
      recordActivity(
        'csv_exported',
        `Exported ${count} record${count === 1 ? '' : 's'}`,
        'Downloaded CSV snapshot'
      );
    },
    [recordActivity]
  );

  const clearAllStudents = useCallback(() => {
    setStudents([]);
    recordActivity(
      'data_cleared',
      'Cleared all student records',
      'Local directory reset to empty'
    );
  }, [recordActivity]);

  const clearActivities = useCallback(() => {
    setActivities([]);
  }, []);

  const loadSampleCohort = useCallback(() => {
    const seed = buildSeedStudents();
    setStudents(seed);
    setActivities(buildSeedActivities());
    recordActivity(
      'sample_loaded',
      `Reset ${seed.length} demo students`,
      'Restored sample cohort across all 7 departments'
    );
  }, [recordActivity]);

  return {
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
  };
}
