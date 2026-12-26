import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Save,
  UserPlus,
} from 'lucide-react';
import {
  AcademicYear,
  Department,
  EnrollmentStatus,
  Gender,
  Student,
  StudentFormValues,
  ValidationErrors,
} from '../types/student';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  EMPTY_STUDENT_FORM,
  ENROLLMENT_STATUSES,
  GENDERS,
} from '../utils/constants';
import { validateStudentForm } from '../utils/validation';

interface StudentFormPageProps {
  mode: 'create' | 'edit';
  initialStudent?: Student | null;
  existingStudents: Student[];
  onSubmit: (values: StudentFormValues) => void;
  onCancel: () => void;
}

function toFormValues(student: Student): StudentFormValues {
  return {
    fullName: student.fullName,
    studentId: student.studentId,
    email: student.email,
    phone: student.phone,
    department: student.department,
    academicYear: student.academicYear,
    gender: student.gender,
    dateOfBirth: student.dateOfBirth,
    address: student.address,
    status: student.status,
  };
}

export function StudentFormPage({
  mode,
  initialStudent,
  existingStudents,
  onSubmit,
  onCancel,
}: StudentFormPageProps) {
  const [values, setValues] = useState<StudentFormValues>(() =>
    mode === 'edit' && initialStudent ? toFormValues(initialStudent) : EMPTY_STUDENT_FORM
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof StudentFormValues, boolean>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);
  const [formBanner, setFormBanner] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (mode === 'edit' && initialStudent) {
      setValues(toFormValues(initialStudent));
    } else if (mode === 'create') {
      setValues(EMPTY_STUDENT_FORM);
    }
    setErrors({});
    setTouched({});
    setFormBanner(null);
    setSubmitting(false);
  }, [mode, initialStudent]);

  const editingId = mode === 'edit' && initialStudent ? initialStudent.id : null;

  const updateField = <K extends keyof StudentFormValues>(
    field: K,
    value: StudentFormValues[K]
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setFormBanner(null);

    if (touched[field]) {
      const nextErrors = validateStudentForm(nextValues, existingStudents, editingId);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof StudentFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateStudentForm(values, existingStudents, editingId);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleReset = () => {
    if (mode === 'edit' && initialStudent) {
      setValues(toFormValues(initialStudent));
    } else {
      setValues(EMPTY_STUDENT_FORM);
    }
    setErrors({});
    setTouched({});
    setFormBanner(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validateStudentForm(values, existingStudents, editingId);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      studentId: true,
      email: true,
      phone: true,
      department: true,
      academicYear: true,
      gender: true,
      dateOfBirth: true,
      address: true,
      status: true,
    });

    const errorCount = Object.keys(validationErrors).length;
    if (errorCount > 0) {
      setFormBanner({
        type: 'error',
        message: `Please resolve ${errorCount} highlighted field${
          errorCount === 1 ? '' : 's'
        } before saving.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      onSubmit(values);
      if (mode === 'create') {
        setValues(EMPTY_STUDENT_FORM);
        setErrors({});
        setTouched({});
        setFormBanner({
          type: 'success',
          message: 'Student registered and added to your directory.',
        });
      }
    } finally {
      window.setTimeout(() => setSubmitting(false), 300);
    }
  };

  const inputStyle = (field: keyof StudentFormValues) => ({
    backgroundColor: 'var(--bg-input)',
    borderColor: errors[field] ? 'var(--danger)' : 'var(--border-color)',
    color: 'var(--text-primary)',
  });

  const renderError = (field: keyof StudentFormValues) => {
    if (!errors[field]) return null;
    return (
      <p
        className="mt-1.5 flex items-center gap-1 text-xs font-medium"
        style={{ color: 'var(--danger)' }}
      >
        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
        {errors[field]}
      </p>
    );
  };

  return (
    <div className="animate-page-in mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onCancel}
            className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {mode === 'edit' ? 'Back to Profile' : 'Back to Directory'}
          </button>
          <h2
            className="text-xl font-bold tracking-tight sm:text-2xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {mode === 'edit' ? 'Edit Student Record' : 'Register New Student'}
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            {mode === 'edit'
              ? 'Update academic, contact, or personal details. Duplicate IDs and emails are prevented automatically.'
              : 'Complete the required fields below. Student IDs and email addresses must be unique.'}
          </p>
        </div>
      </div>

      {formBanner && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium"
          style={{
            borderColor:
              formBanner.type === 'error' ? 'var(--danger)' : 'var(--success)',
            backgroundColor:
              formBanner.type === 'error' ? 'var(--danger-soft)' : 'var(--success-soft)',
            color: formBanner.type === 'error' ? 'var(--danger)' : 'var(--success)',
          }}
        >
          {formBanner.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{formBanner.message}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="theme-transition overflow-hidden rounded-xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="space-y-8 p-5 sm:p-8">
          {/* Section 1: Personal Information */}
          <div>
            <h3
              className="text-sm font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Personal Information
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Identity details for the student record
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="field-fullName"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Full Name <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <input
                  id="field-fullName"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  placeholder="e.g., Ananya Krishnan"
                  autoComplete="name"
                  className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('fullName')}
                />
                {renderError('fullName')}
              </div>

              <div>
                <label
                  htmlFor="field-studentId"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Student ID <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <input
                  id="field-studentId"
                  type="text"
                  value={values.studentId}
                  onChange={(e) => updateField('studentId', e.target.value)}
                  onBlur={() => handleBlur('studentId')}
                  placeholder="e.g., CC-2026-115"
                  className="font-mono-tabular w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('studentId')}
                />
                {renderError('studentId')}
              </div>

              <div>
                <label
                  htmlFor="field-dob"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Date of Birth <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <input
                  id="field-dob"
                  type="date"
                  value={values.dateOfBirth}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                  onBlur={() => handleBlur('dateOfBirth')}
                  max={new Date().toISOString().slice(0, 10)}
                  className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('dateOfBirth')}
                />
                {renderError('dateOfBirth')}
              </div>

              <div>
                <label
                  htmlFor="field-gender"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Gender <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <select
                  id="field-gender"
                  value={values.gender}
                  onChange={(e) => updateField('gender', e.target.value as Gender | '')}
                  onBlur={() => handleBlur('gender')}
                  className="w-full cursor-pointer rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('gender')}
                >
                  <option value="">Select gender</option>
                  {GENDERS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {renderError('gender')}
              </div>

              <div>
                <label
                  htmlFor="field-status"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Enrollment Status
                </label>
                <select
                  id="field-status"
                  value={values.status}
                  onChange={(e) =>
                    updateField('status', e.target.value as EnrollmentStatus)
                  }
                  className="w-full cursor-pointer rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('status')}
                >
                  {ENROLLMENT_STATUSES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div
            className="border-t pt-8"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <h3
              className="text-sm font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Academic Placement
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Assigned engineering department and current cohort year
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="field-department"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Department <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <select
                  id="field-department"
                  value={values.department}
                  onChange={(e) =>
                    updateField('department', e.target.value as Department | '')
                  }
                  onBlur={() => handleBlur('department')}
                  className="w-full cursor-pointer rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('department')}
                >
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {renderError('department')}
              </div>

              <div>
                <label
                  htmlFor="field-academicYear"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Academic Year <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <select
                  id="field-academicYear"
                  value={values.academicYear}
                  onChange={(e) =>
                    updateField('academicYear', e.target.value as AcademicYear | '')
                  }
                  onBlur={() => handleBlur('academicYear')}
                  className="w-full cursor-pointer rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('academicYear')}
                >
                  <option value="">Select academic year</option>
                  {ACADEMIC_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
                {renderError('academicYear')}
              </div>
            </div>
          </div>

          <div
            className="border-t pt-8"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <h3
              className="text-sm font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Contact & Address
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Primary email, phone number, and mailing address
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="field-email"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Email Address <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <input
                  id="field-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="student@campusconnect.edu"
                  autoComplete="email"
                  className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('email')}
                />
                {renderError('email')}
              </div>

              <div>
                <label
                  htmlFor="field-phone"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Phone Number <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <input
                  id="field-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  onBlur={() => handleBlur('phone')}
                  placeholder="+1 (415) 555-0192"
                  autoComplete="tel"
                  className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('phone')}
                />
                {renderError('phone')}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="field-address"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Address <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <textarea
                  id="field-address"
                  rows={3}
                  value={values.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  onBlur={() => handleBlur('address')}
                  placeholder="Street address, apartment or suite, city, state, postal code"
                  className="w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle('address')}
                />
                {renderError('address')}
              </div>
            </div>
          </div>
        </div>

        {/* Action footer */}
        <div
          className="flex flex-col-reverse items-stretch justify-between gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:px-8"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--bg-surface-muted)',
          }}
        >
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <RotateCcw className="h-4 w-4" />
            {mode === 'edit' ? 'Revert Changes' : 'Reset Form'}
          </button>

          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onCancel}
              className="cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              {mode === 'edit' ? (
                <>
                  <Save className="h-4 w-4" />
                  {submitting ? 'Saving...' : 'Save Changes'}
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  {submitting ? 'Registering...' : 'Register Student'}
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
