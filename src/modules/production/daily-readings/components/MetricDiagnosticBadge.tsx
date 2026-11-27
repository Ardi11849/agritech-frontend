import React from 'react';
import { FiCheckCircle, FiAlertTriangle, FiAlertOctagon } from 'react-icons/fi';
import { DiagnosticLevel } from '../types';

interface MetricDiagnosticBadgeProps {
  level?: DiagnosticLevel;
  value: number;
  unit?: string;
  idealMin?: number;
  idealMax?: number;
  showIcon?: boolean;
  className?: string;
}

export function MetricDiagnosticBadge({
  level = 'IDEAL',
  value,
  unit = '',
  idealMin,
  idealMax,
  showIcon = true,
  className = '',
}: MetricDiagnosticBadgeProps) {
  const getLevelStyles = () => {
    switch (level) {
      case 'IDEAL':
        return {
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/20',
          text: 'text-emerald-400',
          badgeBg: 'bg-emerald-500/20 text-emerald-300',
          icon: <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400" />,
          label: 'IDEAL',
        };
      case 'WARNING':
        return {
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/20',
          text: 'text-amber-400',
          badgeBg: 'bg-amber-500/20 text-amber-300',
          icon: <FiAlertTriangle className="w-3.5 h-3.5 text-amber-400" />,
          label: 'TOLERANSI',
        };
      case 'CRITICAL':
        return {
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/20',
          text: 'text-rose-400',
          badgeBg: 'bg-rose-500/20 text-rose-300',
          icon: <FiAlertOctagon className="w-3.5 h-3.5 text-rose-400" />,
          label: 'KRITIS',
        };
    }
  };

  const style = getLevelStyles();

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-xs font-medium ${style.bg} ${style.border} ${style.text} ${className}`}
      title={
        idealMin !== undefined && idealMax !== undefined
          ? `Target Ideal: ${idealMin} - ${idealMax} ${unit}`
          : undefined
      }
    >
      {showIcon && style.icon}
      <span>
        {value} {unit}
      </span>
      <span className={`text-[9px] font-bold px-1 py-0.2 rounded ${style.badgeBg}`}>
        {style.label}
      </span>
    </div>
  );
}

export function evaluateDiagnosticLevel(
  value: number,
  idealMin?: number,
  idealMax?: number,
  tolMin?: number,
  tolMax?: number
): DiagnosticLevel {
  if (idealMin === undefined || idealMax === undefined) {
    return 'IDEAL';
  }

  // Inside ideal range
  if (value >= idealMin && value <= idealMax) {
    return 'IDEAL';
  }

  const effectiveTolMin = tolMin !== undefined ? tolMin : idealMin * 0.85;
  const effectiveTolMax = tolMax !== undefined ? tolMax : idealMax * 1.15;

  // Inside tolerance bounds
  if (value >= effectiveTolMin && value <= effectiveTolMax) {
    return 'WARNING';
  }

  // Beyond tolerance bounds
  return 'CRITICAL';
}
