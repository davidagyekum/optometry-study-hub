import type { CuratedExperienceSummary } from '@/lib/assessment/curated/types';
import {
  SYSTEMIC_PATHOLOGY_EXPANSION_COURSE_ID,
  SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS,
  type SystemicPathologyExpansionModuleId,
} from '@/lib/assessment/systemic-pathology-expansion/config';

function createSummary(
  moduleId: SystemicPathologyExpansionModuleId,
): CuratedExperienceSummary {
  const config = SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS[moduleId];
  return Object.freeze({
    experienceId: config.experienceId,
    courseId: SYSTEMIC_PATHOLOGY_EXPANSION_COURSE_ID,
    moduleId: config.moduleId,
    title: `${config.title} curated practice`,
    shortTitle: config.shortTitle,
    courseCode: 'PATHOLOGY',
    routeSegment: config.routeSegment,
    blueprintIds: [config.automaticBlueprintId, config.writtenBlueprintId],
    statusLabel: 'Draft course extension',
    enabled: false,
    supportsAutomaticPractice: true,
    supportsWrittenPractice: true,
    studyEntryTitle: 'Course-aligned draft practice',
    studyEntryDescription:
      `Build mixed-format practice from 80 source-aligned ${config.shortTitle} questions.`,
    documentTitles: {
      landing: `${config.shortTitle} Practice`,
      session: `${config.shortTitle} Practice Session`,
      result: `${config.shortTitle} Practice Result`,
      unavailable: `${config.shortTitle} Practice Unavailable`,
    },
    releaseStatus: {
      ariaLabel: `${config.shortTitle} practice release status`,
      title: 'Draft course extension',
      lines: [
        'Built from the supplied lecture materials; lecturer review is pending.',
        'Progress is stored on this device.',
      ],
    },
  });
}

export const systemicPathologyExpansionSummaries = Object.freeze({
  'lymphoreticular-pathology': createSummary('lymphoreticular-pathology'),
  'female-genital-pregnancy-breast-pathology': createSummary(
    'female-genital-pregnancy-breast-pathology',
  ),
  'male-genital-urinary-sti-pathology': createSummary(
    'male-genital-urinary-sti-pathology',
  ),
  'nervous-system-pathology': createSummary('nervous-system-pathology'),
  'renal-urinary-pathology': createSummary('renal-urinary-pathology'),
});
