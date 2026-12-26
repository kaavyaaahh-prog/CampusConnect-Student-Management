import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  User,
} from 'lucide-react';
import { Student } from '../types/student';
import {
  calculateAge,
  formatDateLong,
  formatRelativeTime,
  getInitials,
} from '../utils/format';
import { EmptyState } from '../components/EmptyState';
import { StatusText } from '../components/StatusText';

interface StudentProfilePageProps {
  student: Student | null;
  onBack: () => void;
  onEdit: (id: string) => void;
  onDeleteRequest: (student: Student) => void;
}

export function StudentProfilePage({
  student,
  onBack,
  onEdit,
  onDeleteRequest,
}: StudentProfilePageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'id' | null>(null);

  if (!student) {
    return (
      <div className="animate-page-in">
        <EmptyState
          icon={<User className="h-6 w-6" />}
          title="Student record not found"
          description="This student profile may have been deleted or is no longer available in your local directory."
          primaryAction={{
            label: 'Back to Directory',
            onClick: onBack,
            icon: <ArrowLeft className="h-4 w-4" />,
          }}
        />
      </div>
    );
  }

  const copyText = (text: string, field: 'email' | 'phone' | 'id') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  const age = calculateAge(student.dateOfBirth);

  return (
    <div className="animate-page-in mx-auto max-w-4xl space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold"
        style={{ color: 'var(--text-muted)' }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Student Directory
      </button>

      {/* Profile Header Card */}
      <section
        className="theme-transition overflow-hidden rounded-xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div
          className="h-24 w-full"
          style={{
            background:
              'linear-gradient(120deg, var(--accent) 0%, var(--accent-secondary) 100%)',
          }}
        />
        <div className="px-6 pb-6 sm:px-8">
          <div className="-mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-end gap-4">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 text-2xl font-bold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  borderColor: 'var(--bg-surface)',
                }}
              >
                {getInitials(student.fullName)}
              </div>
              <div className="pb-1">
                <h2
                  className="text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {student.fullName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => copyText(student.studentId, 'id')}
                    className="font-mono-tabular inline-flex cursor-pointer items-center gap-1 font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                    title="Copy Student ID"
                  >
                    {student.studentId}
                    {copiedField === 'id' ? (
                      <Check className="h-3 w-3" style={{ color: 'var(--success)' }} />
                    ) : (
                      <Copy className="h-3 w-3 opacity-60" />
                    )}
                  </button>
                  <span style={{ color: 'var(--text-muted)' }}>·</span>
                  <StatusText status={student.status} />
                  {student.isDemo && (
                    <>
                      <span style={{ color: 'var(--text-muted)' }}>·</span>
                      <span
                        className="font-medium"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Sample / demo record
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onEdit(student.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Pencil className="h-4 w-4" />
                Edit Profile
              </button>
              <button
                type="button"
                onClick={() => onDeleteRequest(student)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--danger)',
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-1 gap-4 border-t pt-5 text-sm sm:grid-cols-3"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Department
              </p>
              <p
                className="mt-1 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {student.department}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Academic Year
              </p>
              <p
                className="mt-1 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {student.academicYear}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Registration Date
              </p>
              <p
                className="tabular-nums mt-1 font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {formatDateLong(student.registrationDate)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Details Split */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div
          className="theme-transition rounded-xl border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h3
            className="text-sm font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Contact Details
          </h3>
          <dl className="mt-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent)' }}
                />
                <div className="min-w-0">
                  <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    Email Address
                  </dt>
                  <dd
                    className="mt-0.5 break-all text-sm font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {student.email}
                  </dd>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(student.email, 'email')}
                aria-label="Copy email address"
                className="cursor-pointer rounded-md p-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent)' }}
                />
                <div>
                  <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    Phone Number
                  </dt>
                  <dd
                    className="tabular-nums mt-0.5 text-sm font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {student.phone}
                  </dd>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(student.phone, 'phone')}
                aria-label="Copy phone number"
                className="cursor-pointer rounded-md p-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: 'var(--accent)' }}
              />
              <div>
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Mailing Address
                </dt>
                <dd
                  className="mt-0.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {student.address}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div
          className="theme-transition rounded-xl border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h3
            className="text-sm font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Personal & Academic Profile
          </h3>
          <dl className="mt-5 space-y-4">
            <div className="flex items-start gap-3">
              <Building2
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: 'var(--accent)' }}
              />
              <div>
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Department
                </dt>
                <dd
                  className="mt-0.5 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {student.department}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <GraduationCap
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: 'var(--accent)' }}
              />
              <div>
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Academic Year
                </dt>
                <dd
                  className="mt-0.5 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {student.academicYear}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: 'var(--accent)' }}
              />
              <div>
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Date of Birth
                </dt>
                <dd
                  className="tabular-nums mt-0.5 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {formatDateLong(student.dateOfBirth)}
                  {age !== null ? ` (${age} years old)` : ''}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: 'var(--accent)' }}
              />
              <div>
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Gender
                </dt>
                <dd
                  className="mt-0.5 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {student.gender}
                </dd>
              </div>
            </div>
          </dl>

          <p
            className="mt-6 border-t pt-4 text-xs"
            style={{
              borderColor: 'var(--border-color)',
              color: 'var(--text-muted)',
            }}
          >
            Last updated {formatRelativeTime(student.updatedAt)}
          </p>
        </div>
      </section>
    </div>
  );
}
