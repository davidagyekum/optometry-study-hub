import femaleBlueprint from '@/content/question-bank/systemic-pathology-expansion/female-genital-pregnancy-breast-pathology/blueprint.json';
import fullBlueprintAdjustments from '@/content/question-bank/systemic-pathology-expansion/full-blueprint-adjustments.json';
import { femaleGenitalPregnancyBreastPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/female-genital-pregnancy-breast-pathology/bank';
import lymphBlueprint from '@/content/question-bank/systemic-pathology-expansion/lymphoreticular-pathology/blueprint.json';
import { lymphoreticularPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/lymphoreticular-pathology/bank';
import maleBlueprint from '@/content/question-bank/systemic-pathology-expansion/male-genital-urinary-sti-pathology/blueprint.json';
import { maleGenitalUrinaryStiPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/male-genital-urinary-sti-pathology/bank';
import nervousBlueprint from '@/content/question-bank/systemic-pathology-expansion/nervous-system-pathology/blueprint.json';
import { nervousSystemPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/nervous-system-pathology/bank';
import renalBlueprint from '@/content/question-bank/systemic-pathology-expansion/renal-urinary-pathology/blueprint.json';
import { renalUrinaryPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/renal-urinary-pathology/bank';
import {
  SYSTEMIC_PATHOLOGY_EXPANSION_COURSE_ID,
  SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS,
  type SystemicPathologyExpansionModuleId,
} from '@/lib/assessment/systemic-pathology-expansion/config';
import { systemicPathologyExpansionSummaries } from '@/lib/assessment/systemic-pathology-expansion/summaries';
import {
  createCoursePracticeExperience,
  type CoursePracticeExperience,
} from '@/lib/assessment/opt370/createPracticeExperience';
import type { QuestionBank } from '@/lib/assessment/types';

type PackageBlueprint = {
  profiles: {
    full: {
      sectionTargets: Record<string, number>;
    };
  };
};

function createExpansionExperience(
  moduleId: SystemicPathologyExpansionModuleId,
  bank: QuestionBank,
  blueprint: PackageBlueprint,
): CoursePracticeExperience {
  const config = SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS[moduleId];
  const fullAdjustment = fullBlueprintAdjustments.modules[moduleId];
  return createCoursePracticeExperience({
    config,
    summary: systemicPathologyExpansionSummaries[moduleId],
    bank,
    courseId: SYSTEMIC_PATHOLOGY_EXPANSION_COURSE_ID,
    courseLabel: `Systemic Pathology ${config.title}`,
    enforceFullFormatTargets: true,
    enforceSectionAndDifficultyTargets: true,
    enforceHigherOrderTargets: true,
    enforceConstrainedShortProfiles: false,
    enforceFullObjectiveCoverage: true,
    fullContractDescription:
      'Full practice uses 50 questions with exact section, format and difficulty quotas, at least 28 higher-order questions, complete module-objective coverage and the family limit.',
    fullSectionTargets: blueprint.profiles.full.sectionTargets,
    fullSectionFormatTargets: fullAdjustment.sectionFormatTargets,
  });
}

export const lymphoreticularPathologyExperience = createExpansionExperience(
  'lymphoreticular-pathology',
  lymphoreticularPathologyQuestionBank,
  lymphBlueprint,
);

export const femaleGenitalPregnancyBreastPathologyExperience =
  createExpansionExperience(
    'female-genital-pregnancy-breast-pathology',
    femaleGenitalPregnancyBreastPathologyQuestionBank,
    femaleBlueprint,
  );

export const maleGenitalUrinaryStiPathologyExperience = createExpansionExperience(
  'male-genital-urinary-sti-pathology',
  maleGenitalUrinaryStiPathologyQuestionBank,
  maleBlueprint,
);

export const nervousSystemPathologyExperience = createExpansionExperience(
  'nervous-system-pathology',
  nervousSystemPathologyQuestionBank,
  nervousBlueprint,
);

export const renalUrinaryPathologyExperience = createExpansionExperience(
  'renal-urinary-pathology',
  renalUrinaryPathologyQuestionBank,
  renalBlueprint,
);
