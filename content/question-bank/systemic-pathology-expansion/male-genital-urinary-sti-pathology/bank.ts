import bankData from './bank.json';
import { questionBankSchema } from '@/lib/assessment/schemas';
import { normalizeSystemicPathologyExpansionRuntimeBank } from '@/content/question-bank/systemic-pathology-expansion/normalizeRuntimeBank';

export const maleGenitalUrinaryStiPathologyQuestionBank = questionBankSchema.parse(
  normalizeSystemicPathologyExpansionRuntimeBank(bankData),
);
