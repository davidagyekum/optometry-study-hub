import markdown from '@/content/notes-v3/sources/male-genital-urinary-sti-pathology.md?raw';
import { compileAuthoredNotesV3 } from '@/content/notes-v3/compiler';
import { moduleMap } from '@/content/legacy/moduleCatalog';
import type { StudySource } from '@/content/notes-v2/types';

const studyModule = moduleMap.get('male-genital-urinary-sti-pathology');
if (!studyModule) throw new Error('Male Genital, Lower Urinary and STI Pathology module is not registered.');

const sources: StudySource[] = [{
  id: 'genital-pathology-lecture',
  title: 'Female and male Genital Pathology',
  citation: 'Supplied 110-slide teaching presentation; source ambiguities are preserved in the package register.',
}];

export const maleGenitalUrinaryStiPathologyNotesV3 = compileAuthoredNotesV3({
  markdown,
  module: studyModule,
  sources,
  sectionSourceIds: Object.fromEntries(studyModule.sections.map((section) => [section.id, ['genital-pathology-lecture']])),
});
