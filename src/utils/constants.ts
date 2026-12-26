import { AcademicYear, Department, EnrollmentStatus, Gender, StudentFormValues } from '../types/student';

export const ADMIN_AVATAR_URL = '/src/assets/images/admin_avatar_1798279513396.jpg';
export const CAMPUS_ARCHITECTURE_URL =
  '/src/assets/images/campus_about_architecture_1798280114214.jpg';

export const DEPARTMENTS: Department[] = [
  'Computer and Communication Engineering',
  'Computer Science and Engineering',
  'Information Technology',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
];

export const DEPARTMENT_SHORT_MAP: Record<Department, string> = {
  'Computer and Communication Engineering': 'CCE',
  'Computer Science and Engineering': 'CSE',
  'Information Technology': 'IT',
  'Electronics and Communication Engineering': 'ECE',
  'Electrical and Electronics Engineering': 'EEE',
  'Mechanical Engineering': 'MECH',
  'Civil Engineering': 'CIVIL',
};

export const ACADEMIC_YEARS: AcademicYear[] = [
  'First Year',
  'Second Year',
  'Third Year',
  'Fourth Year',
];

export const ACADEMIC_YEAR_ORDER: Record<AcademicYear, number> = {
  'First Year': 1,
  'Second Year': 2,
  'Third Year': 3,
  'Fourth Year': 4,
};

export const GENDERS: Gender[] = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
];

export const ENROLLMENT_STATUSES: EnrollmentStatus[] = [
  'Active',
  'On Leave',
  'Graduated',
  'Inactive',
];

export const EMPTY_STUDENT_FORM: StudentFormValues = {
  fullName: '',
  studentId: '',
  email: '',
  phone: '',
  department: '',
  academicYear: '',
  gender: '',
  dateOfBirth: '',
  address: '',
  status: 'Active',
};

export const STORAGE_KEYS = {
  STUDENTS: 'campusconnect_students_v2',
  LEGACY_STUDENTS: 'campusconnect_students_v1',
  ACTIVITIES: 'campusconnect_activities_v2',
  INITIALIZED: 'campusconnect_initialized_v2',
  THEME: 'campusconnect_theme_v1',
  MODE: 'campusconnect_mode_v1',
} as const;
