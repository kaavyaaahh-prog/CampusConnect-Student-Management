import { useState } from 'react';

export interface TimeSeriesPoint {
  label: string;
  count: number;
}

interface RegistrationTrendChartProps {
  data: TimeSeriesPoint[];
}

export function RegistrationTrendChart({ data }: RegistrationTrendChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const maxCount = Math.max(1, ...data.map((d) => d.count));
  const yCeiling = Math.max(4, Math.ceil(maxCount / 2) * 2);

  const width = 620;
  const height = 220;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 34;

  const innerWidth = width - padLeft - padRight;
  const innerHeight = height - padTop - padBottom;
  const stepX = data.length > 1 ? innerWidth / (data.length - 1) : innerWidth;

  const points = data.map((d, i) => {
    const x = data.length === 1 ? padLeft + innerWidth / 2 : padLeft + i * stepX;
    const y = padTop + innerHeight - (d.count / yCeiling) * innerHeight;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padTop + innerHeight
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} Z`
      : '';

  const yTicks = [0, Math.round(yCeiling / 2), yCeiling];
  const hovered = hoveredIndex !== null ? points[hoveredIndex] : null;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="Student registration trend chart"
      >
        <defs>
          <linearGradient id="cc-trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = padTop + innerHeight - (tick / yCeiling) * innerHeight;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="var(--border-color)"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? undefined : '4 4'}
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--text-muted)"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {tick}
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#cc-trend-fill)" />}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="var(--chart-1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {hovered && (
          <line
            x1={hovered.x}
            x2={hovered.x}
            y1={padTop}
            y2={padTop + innerHeight}
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}

        {points.map((point, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <g key={point.label}>
              <text
                x={point.x}
                y={height - 10}
                textAnchor="middle"
                fontSize="11"
                fill={isHovered ? 'var(--text-primary)' : 'var(--text-muted)'}
                fontWeight={isHovered ? '600' : '400'}
              >
                {point.label}
              </text>
              <circle
                cx={point.x}
                cy={point.y}
                r={isHovered ? 5.5 : 3.5}
                fill="var(--bg-surface)"
                stroke="var(--chart-1)"
                strokeWidth="2.5"
              />
              <rect
                x={point.x - Math.max(20, stepX / 2)}
                y={padTop}
                width={Math.max(40, stepX)}
                height={innerHeight + padBottom}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div
          className="pointer-events-none absolute top-2 right-2 rounded-lg border px-3 py-1.5 text-xs"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
            {hovered.label}:{' '}
          </span>
          <span
            className="tabular-nums font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {hovered.count} registration{hovered.count === 1 ? '' : 's'}
          </span>
        </div>
      )}
    </div>
  );
}

export interface BarItem {
  label: string;
  shortLabel?: string;
  value: number;
}

interface HorizontalBarChartProps {
  items: BarItem[];
  total: number;
}

const CHART_VARS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
];

export function HorizontalBarChart({ items, total }: HorizontalBarChartProps) {
  const maxVal = Math.max(1, ...items.map((item) => item.value));

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const widthPct = Math.round((item.value / maxVal) * 100);
        const sharePct = total > 0 ? Math.round((item.value / total) * 100) : 0;
        const barColor = CHART_VARS[idx % CHART_VARS.length];

        return (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span
                className="truncate font-medium"
                style={{ color: 'var(--text-secondary)' }}
                title={item.label}
              >
                {item.shortLabel ?? item.label}
              </span>
              <span
                className="tabular-nums shrink-0 text-xs font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                <span
                  className="font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.value}
                </span>
                {' · '}
                {sharePct}%
              </span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-surface-muted)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${item.value === 0 ? 0 : Math.max(4, widthPct)}%`,
                  backgroundColor: barColor,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface DonutSegment {
  label: string;
  value: number;
}

interface DonutChartProps {
  segments: DonutSegment[];
  centerLabel: string;
}

export function DonutChart({ segments, centerLabel }: DonutChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = 64;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const slices = segments.map((seg, idx) => {
    const fraction = total > 0 ? seg.value / total : 0;
    const dashLength = fraction * circumference;
    const offset = cumulativeOffset;
    cumulativeOffset += dashLength;
    return {
      ...seg,
      color: CHART_VARS[idx % CHART_VARS.length],
      dashLength,
      offset,
      pct: total > 0 ? Math.round(fraction * 100) : 0,
    };
  });

  const activeSlice = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <div className="relative h-44 w-44 shrink-0">
        <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="var(--bg-surface-muted)"
            strokeWidth={strokeWidth}
          />
          {total > 0 &&
            slices.map((slice, idx) => (
              <circle
                key={slice.label}
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth={hoveredIdx === idx ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={`${slice.dashLength} ${circumference}`}
                strokeDashoffset={-slice.offset}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className="tabular-nums text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {activeSlice ? activeSlice.value : total}
          </span>
          <span
            className="mt-0.5 max-w-[90px] truncate text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            {activeSlice ? activeSlice.label : centerLabel}
          </span>
        </div>
      </div>

      <ul className="w-full min-w-0 flex-1 space-y-2.5">
        {slices.map((slice, idx) => (
          <li
            key={slice.label}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-1 text-sm transition-colors"
            style={{
              backgroundColor:
                hoveredIdx === idx ? 'var(--bg-surface-hover)' : 'transparent',
            }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: slice.color }}
              />
              <span
                className="truncate font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                {slice.label}
              </span>
            </span>
            <span
              className="tabular-nums shrink-0 text-xs font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              <span
                className="font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {slice.value}
              </span>
              {' · '}
              {slice.pct}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
