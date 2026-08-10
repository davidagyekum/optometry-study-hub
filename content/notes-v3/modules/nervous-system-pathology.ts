import markdown from '@/content/notes-v3/sources/nervous-system-pathology.md?raw';
import { compileAuthoredNotesV3 } from '@/content/notes-v3/compiler';
import { moduleMap } from '@/content/legacy/moduleCatalog';
import type { StudySource } from '@/content/notes-v2/types';

const studyModule = moduleMap.get('nervous-system-pathology');
if (!studyModule) throw new Error('Pathology of the Nervous System module is not registered.');

const sources: StudySource[] = [{
  id: 'nervous-system-pathology-lecture',
  title: 'Pathology of the nervous system',
  citation: 'Supplied 59-slide teaching presentation; source ambiguities are preserved in the package register.',
}];

export const nervousSystemPathologyNotesV3 = compileAuthoredNotesV3({
  markdown,
  module: studyModule,
  sources,
  sectionSourceIds: Object.fromEntries(studyModule.sections.map((section) => [section.id, ['nervous-system-pathology-lecture']])),
});
