import {
  AcademicYear,
  Department,
  EnrollmentStatus,
  Gender,
  Student,
  StudentFormValues,
  ValidationErrors,
} from '../types/student';
import { ACADEMIC_YEARS, DEPARTMENTS, ENROLLMENT_STATUSES, GENDERS } from './constants';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STUDENT_ID_REGEX = /^[A-Za-z0-9][A-Za-z0-9\-_/]{2,23}$/;

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = normalizePhoneDigits(phone);
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidDepartment(value: string): value is Department {
  return DEPARTMENTS.includes(value as Department);
}

export function isValidAcademicYear(value: string): value is AcademicYear {
  return ACADEMIC_YEARS.includes(value as AcademicYear);
}

export function isValidGender(value: string): value is Gender {
  return GENDERS.includes(value as Gender);
}

export function isValidStatus(value: string): value is EnrollmentStatus {
  return ENROLLMENT_STATUSES.includes(value as EnrollmentStatus);
}

export function validateStudentForm(
  values: StudentFormValues,
  existingStudents: Student[],
  editingRecordId?: string | null
): ValidationErrors {
  const errors: ValidationErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Enter at least 2 characters.';
  } else if (trimmedName.length > 100) {
    errors.fullName = 'Name must be 100 characters or fewer.';
  }

  const trimmedId = values.studentId.trim();
  if (!trimmedId) {
    errors.studentId = 'Student ID is required.';
  } else if (!STUDENT_ID_REGEX.test(trimmedId)) {
    errors.studentId = 'Use 3–24 letters, numbers, hyphens, or slashes.';
  } else {
    const duplicateId = existingStudents.some(
      (student) =>
        student.id !== editingRecordId &&
        student.studentId.trim().toLowerCase() === trimmedId.toLowerCase()
    );
    if (duplicateId) {
      errors.studentId = 'This Student ID is already registered.';
    }
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  } else {
    const duplicateEmail = existingStudents.some(
      (student) =>
        student.id !== editingRecordId &&
        student.email.trim().toLowerCase() === trimmedEmail.toLowerCase()
    );
    if (duplicateEmail) {
      errors.email = 'This email address is already in use.';
    }
  }

  const trimmedPhone = values.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidPhone(trimmedPhone)) {
    errors.phone = 'Enter a valid phone number (10–15 digits).';
  }

  if (!values.department || !isValidDepartment(values.department)) {
    errors.department = 'Select a department.';
  }

  if (!values.academicYear || !isValidAcademicYear(values.academicYear)) {
    errors.academicYear = 'Select an academic year.';
  }

  if (!values.gender || !isValidGender(values.gender)) {
    errors.gender = 'Select a gender option.';
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else {
    const dob = new Date(values.dateOfBirth);
    const now = new Date();
    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = 'Enter a valid date of birth.';
    } else if (dob > now) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.';
    } else {
      const age = now.getFullYear() - dob.getFullYear();
      if (age < 14 || age > 100) {
        errors.dateOfBirth = 'Student age must be between 14 and 100 years.';
      }
    }
  }

  const trimmedAddress = values.address.trim();
  if (!trimmedAddress) {
    errors.address = 'Address is required.';
  } else if (trimmedAddress.length < 6) {
    errors.address = 'Provide a complete street address.';
  }

  return errors;
}
