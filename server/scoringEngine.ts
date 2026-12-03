
// The score formula lives in src/utils/scoring.ts so the app, the CSV importer and the
// server all apply the very same calculation.
export { computeBreakoutScore } from '../src/utils/scoring';
export type { ServerScoreOutput } from '../src/utils/scoring';

export function formatCompactViews(views: number): string {
  if (!Number.isFinite(views) || views <= 0) return '0';
  if (views >= 1_000_000_000) return `${(views / 1_000_000_000).toFixed(1)}B`;
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1)}M`;
  if (views >= 1_000) return `${Math.round(views / 1_000)}K`;
  return String(Math.round(views));
}

export function formatAgeLabel(isoDate: string): {
  daysAgo: number;
  uploadedAgo: string;
  uploadDateFormatted: string;
} {
  const pub = new Date(isoDate);
  if (Number.isNaN(pub.getTime())) {
    return { daysAgo: 7, uploadedAgo: 'Recent', uploadDateFormatted: 'Nov 2026' };
  }
  const now = new Date();
  const diffDays = Math.max(0, Math.round((now.getTime() - pub.getTime()) / 86_400_000));
  const uploadedAgo =
    diffDays === 0 ? 'Today' : diffDays === 1 ? '1 day ago' : `${diffDays} days ago`;
  const uploadDateFormatted = pub.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return { daysAgo: diffDays, uploadedAgo, uploadDateFormatted };
}
