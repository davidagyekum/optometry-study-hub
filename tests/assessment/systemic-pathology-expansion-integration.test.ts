import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { femaleGenitalPregnancyBreastPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/female-genital-pregnancy-breast-pathology/bank';
import { lymphoreticularPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/lymphoreticular-pathology/bank';
import { maleGenitalUrinaryStiPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/male-genital-urinary-sti-pathology/bank';
import { nervousSystemPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/nervous-system-pathology/bank';
import { renalUrinaryPathologyQuestionBank } from '@/content/question-bank/systemic-pathology-expansion/renal-urinary-pathology/bank';
import { curatedExperienceRegistry } from '@/lib/assessment/curated/experienceRegistry';
import {
  SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS,
  isSystemicPathologyExpansionEnabled,
  type SystemicPathologyExpansionModuleId,
} from '@/lib/assessment/systemic-pathology-expansion/config';
import {
  femaleGenitalPregnancyBreastPathologyExperience,
  lymphoreticularPathologyExperience,
  maleGenitalUrinaryStiPathologyExperience,
  nervousSystemPathologyExperience,
  renalUrinaryPathologyExperience,
} from '@/lib/assessment/systemic-pathology-expansion/definitions';
import type { CoursePracticeExperience } from '@/lib/assessment/opt370/createPracticeExperience';
import type { QuestionBank } from '@/lib/assessment/types';
import { EXPECTED_SYSTEMIC_PATHOLOGY_CHECKSUM, systemicPathologyChecksum } from '@/lib/release/assertions';
import { createEmptyStoreV2 } from '@/lib/storage/migrations';

const EXPECTED_FORMATS = {
  single_best_answer: 25,
  true_false: 8,
  multiple_response: 10,
  ordering: 7,
  matching: 8,
  extended_matching: 7,
  image_hotspot: 5,
  image_label: 4,
  short_answer: 4,
  open_response: 2,
};

const FULL_FORMAT_TARGETS = {
  single_best_answer: 19,
  true_false: 4,
  multiple_response: 6,
  matching: 5,
  extended_matching: 4,
  ordering: 4,
  image_hotspot: 3,
  image_label: 2,
  short_answer: 3,
};

const HIGHER_ORDER_LEVELS = new Set(['apply', 'analyze', 'evaluate', 'create']);

const fixtures: Array<{
  moduleId: SystemicPathologyExpansionModuleId;
  bank: QuestionBank;
  experience: CoursePracticeExperience;
  checksum: string;
}> = [
  {
    moduleId: 'lymphoreticular-pathology',
    bank: lymphoreticularPathologyQuestionBank,
    experience: lymphoreticularPathologyExperience,
    checksum: '7afcb8f1cbba1bdcbe1e1d053c7a3fd72473a35327605ed2ad605439ab74ff07',
  },
  {
    moduleId: 'female-genital-pregnancy-breast-pathology',
    bank: femaleGenitalPregnancyBreastPathologyQuestionBank,
    experience: femaleGenitalPregnancyBreastPathologyExperience,
    checksum: '7710770380917c775f5c091661900af3e3145cce99ef5d36107515147f70a908',
  },
  {
    moduleId: 'male-genital-urinary-sti-pathology',
    bank: maleGenitalUrinaryStiPathologyQuestionBank,
    experience: maleGenitalUrinaryStiPathologyExperience,
    checksum: '699052c66a8db3cf6ca85f767c9d7e7f33343c21e84b7943a0ef1e7c658a7010',
  },
  {
    moduleId: 'nervous-system-pathology',
    bank: nervousSystemPathologyQuestionBank,
    experience: nervousSystemPathologyExperience,
    checksum: 'bcddd47e9d2c80ee9139c4124fa2b8c6a1136e1fe460b0989e552adc0db659fe',
  },
  {
    moduleId: 'renal-urinary-pathology',
    bank: renalUrinaryPathologyQuestionBank,
    experience: renalUrinaryPathologyExperience,
    checksum: '2f9194281d789bc97f8f90fa6b8d19d87fe53b110eb128a48011ab102c735a90',
  },
];

function counts(
  questions: QuestionBank['questions'],
  field: 'format' | 'sectionId' | 'difficulty',
): Record<string, number> {
  return questions.reduce<Record<string, number>>((result, question) => ({
    ...result,
    [question[field]]: (result[question[field]] ?? 0) + 1,
  }), {});
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('Systemic Pathology draft expansion', () => {
  it('parses five 80-question banks with 102 unique objectives and all ten formats', () => {
    const questions = fixtures.flatMap(({ bank }) => bank.questions);
    const objectives = fixtures.flatMap(({ bank }) => bank.objectives);

    expect(questions).toHaveLength(400);
    expect(new Set(questions.map((question) => question.id)).size).toBe(400);
    expect(objectives).toHaveLength(102);
    expect(new Set(objectives.map((objective) => objective.id)).size).toBe(102);
    expect([...questions, ...objectives].every((item) => item.reviewStatus === 'draft'))
      .toBe(true);
    expect(systemicPathologyChecksum()).toBe(EXPECTED_SYSTEMIC_PATHOLOGY_CHECKSUM);

    fixtures.forEach(({ moduleId, bank }) => {
      expect(bank.questions).toHaveLength(80);
      expect(counts(bank.questions, 'format')).toEqual(EXPECTED_FORMATS);
      expect(new Set(bank.questions.map((question) => question.sectionId))).toEqual(
        new Set(Object.keys(SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS[moduleId].sectionLabels)),
      );
    });
  });

  it('preserves supplied bank bytes and validates objective, source, note and SVG references', () => {
    const imageSources = new Set<string>();
    fixtures.forEach(({ moduleId, bank, checksum }) => {
      const bankPath = join(
        process.cwd(), 'content', 'question-bank',
        'systemic-pathology-expansion', moduleId, 'bank.json',
      );
      expect(createHash('sha256').update(readFileSync(bankPath)).digest('hex'))
        .toBe(checksum);

      const objectiveMap = new Map(
        bank.objectives.map((objective) => [objective.id, objective]),
      );
      const sourceIds = new Set(bank.sources.map((source) => source.id));
      const sectionIds = new Set(
        Object.keys(SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS[moduleId].sectionLabels),
      );
      bank.questions.forEach((question) => {
        expect(objectiveMap.get(question.objectiveId)).toMatchObject({
          moduleId,
          sectionId: question.sectionId,
        });
        expect(sectionIds).toContain(question.noteAnchor);
        question.sources.forEach((source) => expect(sourceIds).toContain(source.id));
        if (question.format === 'image_hotspot' || question.format === 'image_label') {
          imageSources.add(question.image.src);
          const assetPath = join(
            process.cwd(), 'public', question.image.src.replace(/^\//, ''),
          );
          expect(existsSync(assetPath), assetPath).toBe(true);
          expect(readFileSync(assetPath, 'utf8')).toMatch(/<svg[^>]+viewBox=/);
        }
      });
    });
    expect(imageSources.size).toBe(20);
  });

  it('requires exact flag opt-in and registers five disabled-by-default experiences', () => {
    expect(isSystemicPathologyExpansionEnabled(undefined)).toBe(false);
    expect(isSystemicPathologyExpansionEnabled('false')).toBe(false);
    expect(isSystemicPathologyExpansionEnabled('TRUE')).toBe(false);
    expect(isSystemicPathologyExpansionEnabled(' true ')).toBe(false);
    expect(isSystemicPathologyExpansionEnabled('true')).toBe(true);
    expect(readFileSync('.env.example', 'utf8')).toContain(
      'NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION=false',
    );

    const moduleIds = new Set(fixtures.map(({ moduleId }) => moduleId));
    const entries = curatedExperienceRegistry.filter((entry) =>
      moduleIds.has(entry.summary.moduleId as SystemicPathologyExpansionModuleId));
    expect(entries).toHaveLength(5);
    expect(new Set(entries.flatMap((entry) => entry.summary.blueprintIds)).size).toBe(10);
    vi.stubEnv('NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION', undefined);
    expect(entries.every((entry) => entry.isEnabled?.() === false)).toBe(true);
    vi.stubEnv('NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION', 'true');
    expect(entries.every((entry) => entry.isEnabled?.() === true)).toBe(true);
  });

  it('keeps answer-bearing banks behind the lazy definitions boundary', () => {
    const registrySource = readFileSync(
      join(process.cwd(), 'lib', 'assessment', 'curated', 'experienceRegistry.ts'),
      'utf8',
    );
    const definitionsSource = readFileSync(
      join(
        process.cwd(), 'lib', 'assessment',
        'systemic-pathology-expansion', 'definitions.tsx',
      ),
      'utf8',
    );
    expect(registrySource).not.toContain(
      'content/question-bank/systemic-pathology-expansion',
    );
    fixtures.forEach(({ moduleId }) => {
      expect(definitionsSource).toContain(
        `content/question-bank/systemic-pathology-expansion/${moduleId}/bank`,
      );
    });
  });

  it('hides the modules while disabled and resolves authored Notes V3 when enabled', async () => {
    vi.stubEnv('NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION', 'false');
    vi.resetModules();
    let [{ moduleMap }, { courses }] = await Promise.all([
      import('@/content/legacy/moduleCatalog'),
      import('@/content/legacy/courseCatalog'),
    ]);
    fixtures.forEach(({ moduleId }) => expect(moduleMap.has(moduleId)).toBe(false));
    expect(courses.find((course) => course.id === 'systemic-pathology')?.moduleIds)
      .toEqual(['systemic-pathology']);

    vi.stubEnv('NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION', 'true');
    vi.resetModules();
    [{ moduleMap }, { courses }] = await Promise.all([
      import('@/content/legacy/moduleCatalog'),
      import('@/content/legacy/courseCatalog'),
    ]);
    const { loadNotes } = await import('@/content/notes-v3/catalog');
    expect(courses.find((course) => course.id === 'systemic-pathology')?.moduleIds)
      .toEqual(['systemic-pathology', ...fixtures.map(({ moduleId }) => moduleId)]);

    for (const { moduleId } of fixtures) {
      const courseModule = moduleMap.get(moduleId);
      if (!courseModule) throw new Error(`Missing enabled module ${moduleId}`);
      expect(courseModule.facts).toEqual([]);
      const notes = await loadNotes(courseModule);
      expect(notes.kind).toBe('v3');
      if (notes.kind === 'v3') {
        expect(notes.content.sections.map((section) => section.id)).toEqual(
          Object.keys(SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS[moduleId].sectionLabels),
        );
        expect(notes.content.sections.every((section) => section.blocks.length > 0))
          .toBe(true);
      }
    }
  });

  it('enforces deterministic Quick, Standard and Full behavior across all modules', () => {
    for (const { moduleId, bank, experience } of fixtures) {
      const registry = experience.registryBuilder();
      if (!registry.ok) throw new Error(JSON.stringify(registry.issues));

      for (const [profileId, requestedCount] of [
        ['quick', 10],
        ['standard', 25],
        ['full', 50],
      ] as const) {
        const profile = experience.automaticBlueprint.profiles.find(
          (candidate) => candidate.id === profileId,
        );
        if (!profile) throw new Error(`${moduleId}/${profileId} profile missing.`);

        for (const suffix of ['representative']) {
          const request = { profileId, requestedCount, seed: `${moduleId}-${profileId}-${suffix}` };
          const first = experience.definition.createAttempt(
            request, createEmptyStoreV2(), registry.value,
          );
          if (!first.ok) {
            throw new Error(`${moduleId}/${profileId}: ${JSON.stringify(first.issues)}`);
          }
          const second = experience.definition.createAttempt(
            request, createEmptyStoreV2(), registry.value,
          );
          expect(second.ok && second.value.orderedQuestionIds)
            .toEqual(first.value.orderedQuestionIds);

          const selected = first.value.orderedQuestionIds.map((id) => {
            const question = bank.questions.find((candidate) => candidate.id === id);
            if (!question) throw new Error(`Missing selected question ${id}`);
            return question;
          });
          expect(selected).toHaveLength(requestedCount);
          expect(new Set(selected.map((question) => question.id)).size).toBe(requestedCount);
          expect(selected.every((question) => question.format !== 'open_response')).toBe(true);
          const familyCounts = selected.reduce<Record<string, number>>((result, question) => ({
            ...result,
            [question.familyId]: (result[question.familyId] ?? 0) + 1,
          }), {});
          expect(Math.max(...Object.values(familyCounts))).toBeLessThanOrEqual(2);

          if (profileId === 'full') {
            expect(counts(selected, 'format')).toEqual(FULL_FORMAT_TARGETS);
            expect(counts(selected, 'sectionId')).toEqual(profile.sectionTargets);
            expect(counts(selected, 'difficulty')).toEqual(
              SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS[moduleId].fullDifficultyTargets,
            );
            expect(selected.filter((question) => HIGHER_ORDER_LEVELS.has(question.bloomLevel)).length)
              .toBeGreaterThanOrEqual(28);
            expect(new Set(selected.map((question) => question.objectiveId))).toEqual(
              new Set(bank.objectives.map((objective) => objective.id)),
            );
          }
        }
      }
    }
  }, 120_000);

  it('retains Custom, Targeted and manual-only Written behavior', () => {
    for (const { moduleId, bank, experience } of fixtures) {
      const registry = experience.registryBuilder();
      if (!registry.ok) throw new Error(JSON.stringify(registry.issues));
      const requests = [
        { profileId: 'custom', strategy: 'custom' as const, requestedCount: 12, seed: `${moduleId}-custom` },
        { profileId: 'targeted', strategy: 'unseen' as const, requestedCount: 10, seed: `${moduleId}-targeted` },
        { profileId: 'written', requestedCount: 2, seed: `${moduleId}-written` },
      ] as const;

      for (const request of requests) {
        const attempt = experience.definition.createAttempt(
          request, createEmptyStoreV2(), registry.value,
        );
        if (!attempt.ok) throw new Error(JSON.stringify(attempt.issues));
        const selected = attempt.value.orderedQuestionIds.map((id) =>
          bank.questions.find((question) => question.id === id));
        expect(selected.every(Boolean)).toBe(true);
        expect(selected.every((question) => request.profileId === 'written'
          ? question?.format === 'open_response'
          : question?.format !== 'open_response')).toBe(true);
      }
    }
  });

  it('preserves StoreV2 attempts and history across flag disable and re-enable', async () => {
    const { moduleId, bank, experience } = fixtures[0];
    const registry = experience.registryBuilder();
    if (!registry.ok) throw new Error(JSON.stringify(registry.issues));
    const store = createEmptyStoreV2();
    const attempt = experience.definition.createAttempt({
      profileId: 'quick',
      requestedCount: 10,
      seed: `${moduleId}-persistence`,
    }, store, registry.value);
    if (!attempt.ok) throw new Error(JSON.stringify(attempt.issues));

    store.assessment.activeAttempts[attempt.value.id] = attempt.value;
    const historyQuestion = bank.questions[0];
    store.assessment.questionHistory[historyQuestion.id] = {
      questionId: historyQuestion.id,
      version: historyQuestion.version,
      attemptCount: 1,
      correctCount: 1,
      encounterCount: 1,
      responseCount: 1,
      lastStatus: 'correct',
    };
    const before = structuredClone(store.assessment);

    vi.stubEnv('NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION', 'false');
    vi.resetModules();
    const disabledCatalog = await import('@/content/legacy/moduleCatalog');
    expect(disabledCatalog.moduleMap.has(moduleId)).toBe(false);
    expect(store.assessment).toEqual(before);

    vi.stubEnv('NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION', 'true');
    vi.resetModules();
    const enabledCatalog = await import('@/content/legacy/moduleCatalog');
    expect(enabledCatalog.moduleMap.has(moduleId)).toBe(true);
    expect(store.assessment).toEqual(before);
    expect(experience.definition.validateAttempt(attempt.value, registry.value).ok)
      .toBe(true);
  });
});
