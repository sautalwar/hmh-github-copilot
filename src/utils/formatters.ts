export function formatStudentName(firstName: string, lastName: string, format: 'full' | 'last-first' | 'initials' = 'full'): string {
  switch (format) {
    case 'full': return `${firstName} ${lastName}`;
    case 'last-first': return `${lastName}, ${firstName}`;
    case 'initials': return `${firstName[0]}.${lastName[0]}.`;
  }
}

export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatScore(score: number, maxScore: number): string {
  return `${score}/${maxScore} (${formatPercentage((score / maxScore) * 100)})`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function formatGradeLevel(grade: number): string {
  const suffixes: Record<number, string> = { 1: 'st', 2: 'nd', 3: 'rd' };
  const suffix = suffixes[grade] || 'th';
  return `${grade}${suffix} Grade`;
}

export function formatDateForReport(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
