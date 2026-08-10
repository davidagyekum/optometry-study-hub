import markdown from '@/content/notes-v3/sources/female-genital-pregnancy-breast-pathology.md?raw';
import { compileAuthoredNotesV3 } from '@/content/notes-v3/compiler';
import { moduleMap } from '@/content/legacy/moduleCatalog';
import type { StudySource } from '@/content/notes-v2/types';

const studyModule = moduleMap.get('female-genital-pregnancy-breast-pathology');
if (!studyModule) throw new Error('Female Genital, Pregnancy and Breast Pathology module is not registered.');

const sources: StudySource[] = [{
  id: 'genital-pathology-lecture',
  title: 'Female and male Genital Pathology',
  citation: 'Supplied 110-slide teaching presentation; source ambiguities are preserved in the package register.',
}];

export const femaleGenitalPregnancyBreastPathologyNotesV3 = compileAuthoredNotesV3({
  markdown,
  module: studyModule,
  sources,
  sectionSourceIds: Object.fromEntries(studyModule.sections.map((section) => [section.id, ['genital-pathology-lecture']])),
});
