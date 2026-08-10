import markdown from '@/content/notes-v3/sources/renal-urinary-pathology.md?raw';
import { compileAuthoredNotesV3 } from '@/content/notes-v3/compiler';
import { moduleMap } from '@/content/legacy/moduleCatalog';
import type { StudySource } from '@/content/notes-v2/types';

const studyModule = moduleMap.get('renal-urinary-pathology');
if (!studyModule) throw new Error('Renal and Urinary Tract Pathology module is not registered.');

const sources: StudySource[] = [{
  id: 'renal-pathology-lecture',
  title: 'Renal Pathology',
  citation: 'Supplied 86-slide teaching presentation; source ambiguities are preserved in the package register.',
}];

export const renalUrinaryPathologyNotesV3 = compileAuthoredNotesV3({
  markdown,
  module: studyModule,
  sources,
  sectionSourceIds: Object.fromEntries(studyModule.sections.map((section) => [section.id, ['renal-pathology-lecture']])),
});
