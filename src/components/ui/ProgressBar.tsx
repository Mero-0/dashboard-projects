interface ProgressBarProps {
  value:      number; // 0–100
  showLabel?: boolean;
}

/** ProgressBar — no 'use client' needed */
export default function ProgressBar({ value, showLabel = false }: ProgressBarProps) {
  return (
    <div>
      {showLabel && (
        <div className="flex justify-between mb-1.5">
          <span className="text-[0.72rem] text-muted">Progreso</span>
          <span className="text-[0.72rem] font-semibold text-accent-light">{value}%</span>
        </div>
      )}
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
