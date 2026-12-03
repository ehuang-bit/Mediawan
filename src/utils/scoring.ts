import type { MaturityStage, CertaintyLevel, MicroTrend, ScoreBreakdown } from '../types';

/**
 * Mediawan Radar — emergence score (0–100), one formula for every signal.
 *
 *   Remix velocity      /30  ← 7-day growth of mentions + number of creators reusing it
 *   Cross-platform jump /25  ← number of platforms where it appears within 21 days
 *   Audience intent     /25  ← how far above its usual level it is + platforms
 *   Small-account lift  /20  ← how far above its usual level it is
 *
 * Signals younger than 7 days are discounted (×0.85: too early to trust),
 * signals older than 21 days heavily (×0.55: the window has passed).
 */
export interface ServerScoreOutput {
  emergenceScore: number;
  scoreBreakdown: ScoreBreakdown;
  maturity: MaturityStage;
  certainty: CertaintyLevel;
}

export function computeBreakoutScore(params: {
  daysSinceT0: number;
  velocity7d: number;
  creatorCount7d: number;
  anomalyX: number;
  platformCount: number;
  saveSharePct?: number;
}): ServerScoreOutput {
  const { daysSinceT0, velocity7d, creatorCount7d, anomalyX, platformCount, saveSharePct } = params;
  const isPastEra = daysSinceT0 > 21;
  const horizonPenalty = isPastEra ? 0.55 : daysSinceT0 < 7 ? 0.85 : 1.0;

  const rawRemix = Math.round(
    (Math.min(300, Math.max(0, velocity7d)) / 240) * 18 * horizonPenalty +
      Math.min(12, Math.log2(Math.max(2, creatorCount7d + 1)) * 2.2)
  );
  const remixVelocity = Math.max(8, Math.min(30, rawRemix));

  const rawCross = Math.round(
    (Math.min(5, platformCount) * 4.6 + (daysSinceT0 <= 21 ? 3 : 0)) * horizonPenalty
  );
  const crossPlatformJump = Math.max(6, Math.min(25, rawCross));

  const rawIntent = Math.round(
    (Math.min(20, anomalyX) / 18) * 14 * horizonPenalty + Math.min(11, platformCount * 2.2)
  );
  const audienceIntent = Math.max(6, Math.min(25, rawIntent));

  const rawLift = Math.round((Math.min(20, anomalyX) / 18) * 19 * horizonPenalty);
  const smallAccountLift = Math.max(5, Math.min(20, rawLift));

  const emergenceScore = Math.min(
    98,
    Math.max(30, remixVelocity + crossPlatformJump + audienceIntent + smallAccountLift)
  );

  const maturity: MaturityStage =
    daysSinceT0 <= 7 ? 'Early Spark' : daysSinceT0 <= 21 ? 'Breakout Zone' : 'Past Era';

  const certainty: CertaintyLevel =
    daysSinceT0 < 7 || platformCount <= 1
      ? 'High Uncertainty'
      : platformCount >= 3 && creatorCount7d >= 20
      ? 'High Confidence'
      : 'To Confirm';

  const remixes7d = Math.max(12, Math.round(creatorCount7d * 4.5));
  const computedSaveShare =
    saveSharePct !== undefined ? saveSharePct : Math.min(26, Math.max(4, anomalyX * 1.15));

  return {
    emergenceScore,
    maturity,
    certainty,
    scoreBreakdown: {
      remixVelocity,
      crossPlatformJump,
      audienceIntent,
      smallAccountLift,
      remixes7d,
      saveShareRatio: `${computedSaveShare.toFixed(1)}%`,
      anomalyMultiplier: `${anomalyX.toFixed(1)}x`,
      platformsCrossedDays: `${platformCount} app${platformCount > 1 ? 's' : ''} in ${Math.min(21, Math.max(1, daysSinceT0))}d`,
    },
  };
}


/** Creators reusing a signal, estimated from independent remixes (≈4.5 remixes per creator). */
export function creatorsFromRemixes(remixes7d: number): number {
  return Math.round(remixes7d / 4.5);
}

/**
 * Applies the formula to a signal's measures (growth, remixes, platforms, anomaly, age)
 * and writes the result back: score, the four pillars and the maturity stage.
 * Measures that are not part of the formula (remix count, save+share, anomaly) are kept.
 */
export function scoreFromMeasures(trend: MicroTrend): MicroTrend {
  const anomalyX = parseFloat(trend.scoreBreakdown.anomalyMultiplier) || 1;
  const calc = computeBreakoutScore({
    daysSinceT0: trend.daysSinceT0,
    velocity7d: trend.velocity7d,
    creatorCount7d: creatorsFromRemixes(trend.scoreBreakdown.remixes7d),
    anomalyX,
    platformCount: trend.platforms.length,
  });
  return {
    ...trend,
    emergenceScore: calc.emergenceScore,
    maturity: trend.isPastTrend ? trend.maturity : calc.maturity,
    scoreBreakdown: {
      ...trend.scoreBreakdown,
      remixVelocity: calc.scoreBreakdown.remixVelocity,
      crossPlatformJump: calc.scoreBreakdown.crossPlatformJump,
      audienceIntent: calc.scoreBreakdown.audienceIntent,
      smallAccountLift: calc.scoreBreakdown.smallAccountLift,
      platformsCrossedDays: calc.scoreBreakdown.platformsCrossedDays,
    },
  };
}
