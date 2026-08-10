import markdown from '@/content/notes-v3/sources/lymphoreticular-pathology.md?raw';
import { compileAuthoredNotesV3 } from '@/content/notes-v3/compiler';
import { moduleMap } from '@/content/legacy/moduleCatalog';
import type { StudySource } from '@/content/notes-v2/types';

const studyModule = moduleMap.get('lymphoreticular-pathology');
if (!studyModule) throw new Error('Lymphoreticular Pathology module is not registered.');

const sources: StudySource[] = [{
  id: 'lymphoreticular-pathology-lecture',
  title: 'Lymphoreticular pathology',
  citation: 'Supplied 73-slide teaching presentation; source ambiguities are preserved in the package register.',
}];

export const lymphoreticularPathologyNotesV3 = compileAuthoredNotesV3({
  markdown,
  module: studyModule,
  sources,
  sectionSourceIds: Object.fromEntries(studyModule.sections.map((section) => [section.id, ['lymphoreticular-pathology-lecture']])),
});
