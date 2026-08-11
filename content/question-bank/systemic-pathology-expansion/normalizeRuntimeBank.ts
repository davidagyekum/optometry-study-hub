import { normalizeShortAnswer } from '@/lib/assessment/grading/normalizeShortAnswer';

type RuntimeBank = {
  objectives: Array<{
    id: string;
    targetBloomLevels: string[];
  }>;
  questions: Array<{
    objectiveId: string;
    bloomLevel: string;
    format?: string;
    acceptedAnswers?: string[];
    normalization?: Parameters<typeof normalizeShortAnswer>[1];
  }>;
};

function stableSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function collectIdAliases(value: unknown, aliases: Map<string, string>): void {
  if (Array.isArray(value)) {
    value.forEach((entry) => collectIdAliases(entry, aliases));
    return;
  }
  if (!value || typeof value !== 'object') return;

  Object.entries(value).forEach(([key, entry]) => {
    if (key === 'id' && typeof entry === 'string') {
      const normalized = stableSlug(entry);
      if (normalized && normalized !== entry) aliases.set(entry, normalized);
    }
    collectIdAliases(entry, aliases);
  });
}

function replaceAliasedIds(value: unknown, aliases: Map<string, string>): unknown {
  if (typeof value === 'string') return aliases.get(value) ?? value;
  if (Array.isArray(value)) {
    return value.map((entry) => replaceAliasedIds(entry, aliases));
  }
  if (!value || typeof value !== 'object') return value;

  return Object.fromEntries(Object.entries(value).map(([key, entry]) => [
    aliases.get(key) ?? key,
    replaceAliasedIds(entry, aliases),
  ]));
}

/**
 * Preserve every supplied bank JSON file byte-for-byte while making its
 * objective-to-question Bloom links and truncated option-ID references explicit
 * for the strict runtime schema.
 * The package audit intentionally stays bound to the unmodified raw JSON.
 */
export function normalizeSystemicPathologyExpansionRuntimeBank<
  T extends RuntimeBank,
>(bank: T): T {
  const aliases = new Map<string, string>();
  collectIdAliases(bank, aliases);
  const normalizedBank = replaceAliasedIds(bank, aliases) as T;
  normalizedBank.questions = normalizedBank.questions.map((question) => {
    if (
      question.format !== 'short_answer'
      || !question.acceptedAnswers
      || !question.normalization
    ) return question;

    const seen = new Set<string>();
    return {
      ...question,
      acceptedAnswers: question.acceptedAnswers.filter((answer) => {
        const normalized = normalizeShortAnswer(answer, question.normalization!);
        if (seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
      }),
    };
  }) as T['questions'];
  const linkedBloomLevels = new Map<string, Set<string>>();
  normalizedBank.questions.forEach((question) => {
    const levels = linkedBloomLevels.get(question.objectiveId) ?? new Set<string>();
    levels.add(question.bloomLevel);
    linkedBloomLevels.set(question.objectiveId, levels);
  });

  return {
    ...normalizedBank,
    objectives: normalizedBank.objectives.map((objective) => ({
      ...objective,
      targetBloomLevels: [
        ...objective.targetBloomLevels,
        ...[...(linkedBloomLevels.get(objective.id) ?? [])]
          .filter((level) => !objective.targetBloomLevels.includes(level)),
      ],
    })),
  } as T;
}
