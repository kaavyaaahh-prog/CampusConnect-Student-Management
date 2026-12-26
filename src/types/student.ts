export type Department =
  | 'Computer and Communication Engineering'
  | 'Computer Science and Engineering'
  | 'Information Technology'
  | 'Electronics and Communication Engineering'
  | 'Electrical and Electronics Engineering'
  | 'Mechanical Engineering'
  | 'Civil Engineering';

export type AcademicYear =
  | 'First Year'
  | 'Second Year'
  | 'Third Year'
  | 'Fourth Year';

export type Gender =
  | 'Female'
  | 'Male'
  | 'Non-binary'
  | 'Prefer not to say';

export type EnrollmentStatus = 'Active' | 'On Leave' | 'Graduated' | 'Inactive';

export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  department: Department;
  academicYear: AcademicYear;
  gender: Gender;
  dateOfBirth: string;
  address: string;
  status: EnrollmentStatus;
  registrationDate: string; // ISO date string
  updatedAt: string; // ISO date string
  isDemo?: boolean;
}

export interface StudentFormValues {
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  department: Department | '';
  academicYear: AcademicYear | '';
  gender: Gender | '';
  dateOfBirth: string;
  address: string;
  status: EnrollmentStatus;
}

export type ValidationErrors = Partial<Record<keyof StudentFormValues, string>>;

export type ActivityType =
  | 'student_added'
  | 'student_updated'
  | 'student_deleted'
  | 'csv_imported'
  | 'csv_exported'
  | 'data_cleared'
  | 'sample_loaded';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  timestamp: string;
}

export type PageRoute =
  | 'overview'
  | 'students'
  | 'add-student'
  | 'edit-student'
  | 'student-profile'
  | 'analytics'
  | 'themes'
  | 'settings';

export type SortField =
  | 'fullName'
  | 'studentId'
  | 'department'
  | 'academicYear'
  | 'registrationDate'
  | 'status';

export type SortDirection = 'asc' | 'desc';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}
