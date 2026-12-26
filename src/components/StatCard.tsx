import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  detail: string;
  icon: ReactNode;
  onClick?: () => void;
}

export function StatCard({ label, value, detail, icon, onClick }: StatCardProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`theme-transition flex w-full flex-col rounded-xl border p-5 text-left ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''
      }`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="text-sm font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          {label}
        </span>
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent)',
          }}
        >
          {icon}
        </span>
      </div>
      <div
        className="tabular-nums mt-3 text-3xl font-bold tracking-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {value}
      </div>
      <span
        className="mt-1.5 text-xs font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        {detail}
      </span>
    </Tag>
  );
}
