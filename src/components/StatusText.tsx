import { EnrollmentStatus } from '../types/student';
import { CheckCircle2, Clock, GraduationCap, MinusCircle } from 'lucide-react';

interface StatusTextProps {
  status: EnrollmentStatus;
}

export function StatusText({ status }: StatusTextProps) {
  if (status === 'Active') {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap"
        style={{ color: 'var(--success)' }}
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        Active
      </span>
    );
  }
  if (status === 'On Leave') {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap"
        style={{ color: 'var(--warning)' }}
      >
        <Clock className="h-3.5 w-3.5 shrink-0" />
        On Leave
      </span>
    );
  }
  if (status === 'Graduated') {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap"
        style={{ color: 'var(--accent)' }}
      >
        <GraduationCap className="h-3.5 w-3.5 shrink-0" />
        Graduated
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap"
      style={{ color: 'var(--text-muted)' }}
    >
      <MinusCircle className="h-3.5 w-3.5 shrink-0" />
      Inactive
    </span>
  );
}
