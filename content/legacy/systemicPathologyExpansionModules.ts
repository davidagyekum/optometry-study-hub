import femaleObjectives from '@/content/question-bank/systemic-pathology-expansion/female-genital-pregnancy-breast-pathology/objectives.json';
import lymphObjectives from '@/content/question-bank/systemic-pathology-expansion/lymphoreticular-pathology/objectives.json';
import maleObjectives from '@/content/question-bank/systemic-pathology-expansion/male-genital-urinary-sti-pathology/objectives.json';
import nervousObjectives from '@/content/question-bank/systemic-pathology-expansion/nervous-system-pathology/objectives.json';
import renalObjectives from '@/content/question-bank/systemic-pathology-expansion/renal-urinary-pathology/objectives.json';
import type { Figure, Module, Section } from '@/lib/legacy/types';

const imageRoot = '/images/courses/systemic-pathology/expansion';

function figure(file: string, alt: string, caption: string): Figure {
  return {
    src: `${imageRoot}/${file}`,
    width: 800,
    height: 450,
    alt,
    caption,
    credit: 'Original answer-neutral diagram supplied with the Systemic Pathology expansion package',
  };
}

function section(id: string, title: string, image: Figure): Section {
  return {
    id,
    title,
    summary: 'Use the authored Notes V3 section for the full source-grounded explanation.',
    bullets: [
      'Normal structure and source-defined disease mechanisms',
      'Lecture-aligned morphology, presentation and complications',
      'Visible qualifications where the supplied source is ambiguous or dated',
    ],
    terms: ['See Notes V3 key terms'],
    clinical:
      'This draft extension follows the supplied lecture wording and does not add unsupported treatment, staging or classification claims.',
    image,
  };
}

function createSystemicPathologyExpansionModules(): Module[] {
const lymphNode = figure(
  'lymph-node-zones.svg',
  'Diagram of lymph-node cortex, paracortex, medulla and lymph flow.',
  'Lymph-node zones and lymph flow.',
);
const spleen = figure(
  'spleen-pulp-map.svg',
  'Diagram distinguishing splenic white pulp and red pulp.',
  'Functional zones of the spleen.',
);
const thymus = figure(
  'thymus-lobule-map.svg',
  'Diagram of a thymic lobule with cortical and medullary regions.',
  'Organisation of the thymic lobule.',
);
const lymphoma = figure(
  'lymphoma-pattern-map.svg',
  'Answer-neutral diagram comparing major lymphoma growth patterns.',
  'Pattern map for lymphoma review.',
);
const femaleTract = figure(
  'female-genital-tract-map.svg',
  'Diagram locating the major organs of the female genital tract.',
  'Female genital tract overview.',
);
const cervicalProgression = figure(
  'cervical-progression-map.svg',
  'Diagram of the lecture-described progression of cervical epithelial disease.',
  'Cervical disease progression map.',
);
const molarPregnancy = figure(
  'molar-pregnancy-map.svg',
  'Answer-neutral diagram comparing pregnancy and molar-pregnancy patterns.',
  'Gestational trophoblastic disease map.',
);
const breastLesions = figure(
  'breast-lesion-boundary-map.svg',
  'Diagram distinguishing the lecture categories of benign and malignant breast lesions.',
  'Breast lesion boundary map.',
);
const maleTract = figure(
  'male-genital-tract-map.svg',
  'Diagram locating the major organs of the male genital and lower urinary tracts.',
  'Male genital tract overview.',
);
const scrotalEnlargement = figure(
  'scrotal-enlargement-map.svg',
  'Answer-neutral map of source-described causes of scrotal enlargement.',
  'Scrotal enlargement pattern map.',
);
const prostateZones = figure(
  'prostate-zone-map.svg',
  'Diagram of prostate zones used to organise benign and malignant disease.',
  'Prostate zone map.',
);
const stiPathway = figure(
  'sti-pathway-map.svg',
  'Answer-neutral pathway diagram for sexually transmitted infection review.',
  'STI pathway map.',
);
const csfHydrocephalus = figure(
  'csf-hydrocephalus-map.svg',
  'Diagram of cerebrospinal-fluid flow and hydrocephalus pathways.',
  'CSF and hydrocephalus map.',
);
const meningitisLayers = figure(
  'meningitis-layers-map.svg',
  'Diagram of meningeal layers and source-described infection patterns.',
  'Meningeal layers and infection map.',
);
const intracranialHaemorrhage = figure(
  'intracranial-haemorrhage-map.svg',
  'Answer-neutral diagram locating major intracranial haemorrhage patterns.',
  'Intracranial haemorrhage map.',
);
const cnsTumours = figure(
  'cns-tumour-origin-map.svg',
  'Diagram grouping central nervous system tumours by source-described origin.',
  'CNS tumour origin map.',
);
const nephron = figure(
  'nephron-compartment-map.svg',
  'Diagram of nephron compartments used to organise renal pathology.',
  'Nephron compartment map.',
);
const glomerularDeposits = figure(
  'glomerular-deposit-map.svg',
  'Answer-neutral map of glomerular immune-deposit locations.',
  'Glomerular deposit map.',
);
const nephriticNephrotic = figure(
  'nephritic-nephrotic-map.svg',
  'Diagram comparing nephritic and nephrotic syndrome patterns.',
  'Nephritic and nephrotic pattern map.',
);
const renalUrinaryTumours = figure(
  'renal-tumour-urinary-map.svg',
  'Diagram locating source-described renal and urinary tract tumours.',
  'Renal tumour and urinary tract map.',
);

return [
  {
    id: 'lymphoreticular-pathology',
    courseId: 'systemic-pathology',
    number: '02',
    shortTitle: 'Lymphoreticular Pathology',
    title: 'Lymphoreticular Pathology',
    tone: 'gold',
    sourceNote:
      'Draft extension rewritten only from the supplied 73-slide lymphoreticular pathology presentation; lecturer review is pending.',
    description:
      'Lymphoid organs, reactive lymphadenitis, HIV lymphadenopathy, Hodgkin and non-Hodgkin lymphomas, and splenic and thymic disease.',
    coverImage: lymphNode,
    objectives: lymphObjectives.map((objective) => objective.statement),
    sections: [
      section('lymph-system-overview', 'Lymphoreticular system overview', lymphNode),
      section('lymph-node-architecture', 'Normal lymph-node architecture and flow', lymphNode),
      section('spleen-thymus-normal', 'Normal spleen and thymus', spleen),
      section('reactive-lymphadenitis', 'Reactive and acute nonspecific lymphadenitis', lymphNode),
      section('chronic-lymphadenitis-patterns', 'Chronic lymphadenitis patterns', lymphNode),
      section('hiv-lymphadenopathy', 'HIV/AIDS-related lymphadenopathy', lymphNode),
      section('hodgkin-lymphoma', 'Hodgkin lymphoma', lymphoma),
      section('non-hodgkin-lymphoma', 'Non-Hodgkin lymphomas', lymphoma),
      section('burkitt-lymphoma', 'Burkitt lymphoma', lymphoma),
      section('spleen-thymus-disorders', 'Disorders of spleen and thymus', thymus),
    ],
    facts: [],
  },
  {
    id: 'female-genital-pregnancy-breast-pathology',
    courseId: 'systemic-pathology',
    number: '03',
    shortTitle: 'Female Genital & Breast',
    title: 'Female Genital, Pregnancy and Breast Pathology',
    tone: 'coral',
    sourceNote:
      'Draft extension rewritten only from the supplied 110-slide genital pathology presentation; lecturer review is pending.',
    description:
      'Vulvar, vaginal, cervical, uterine, tubal and ovarian disease, pregnancy pathology, trophoblastic disease and breast pathology.',
    coverImage: femaleTract,
    objectives: femaleObjectives.map((objective) => objective.statement),
    sections: [
      section('vulvar-pathology', 'Vulvar inflammation and neoplasia', femaleTract),
      section('vaginal-pathology', 'Vaginal inflammation and tumours', femaleTract),
      section('cervical-pathology', 'Cervicitis, HPV and cervical carcinoma', cervicalProgression),
      section('uterine-pathology', 'Endometrial and myometrial pathology', femaleTract),
      section('fallopian-tube-ectopic', 'Fallopian-tube inflammation and ectopic pregnancy', femaleTract),
      section('ovarian-pathology', 'Ovarian cysts and tumours', femaleTract),
      section('pregnancy-trophoblastic-pathology', 'Placental infection and gestational trophoblastic disease', molarPregnancy),
      section('benign-breast-pathology', 'Benign and inflammatory breast disease', breastLesions),
      section('breast-carcinoma', 'Breast carcinoma', breastLesions),
    ],
    facts: [],
  },
  {
    id: 'male-genital-urinary-sti-pathology',
    courseId: 'systemic-pathology',
    number: '04',
    shortTitle: 'Male Genital, Urinary & STI',
    title: 'Male Genital, Lower Urinary and STI Pathology',
    tone: 'violet',
    sourceNote:
      'Draft extension rewritten only from the supplied 110-slide genital pathology presentation; lecturer review is pending.',
    description:
      'Penile, scrotal, testicular, prostatic and lower urinary disease together with the source-defined STI, syphilis and gonorrhoea content.',
    coverImage: maleTract,
    objectives: maleObjectives.map((objective) => objective.statement),
    sections: [
      section('penile-pathology', 'Penile malformations, inflammation and carcinoma', maleTract),
      section('scrotal-disorders', 'Non-neoplastic scrotal enlargement', scrotalEnlargement),
      section('testis-inflammation-vascular', 'Cryptorchidism, orchitis and torsion', scrotalEnlargement),
      section('testicular-neoplasms', 'Testicular neoplasms', maleTract),
      section('prostatic-pathology', 'Prostatitis, BPH and prostate carcinoma', prostateZones),
      section('lower-urinary-pathology', 'Ureter, bladder and urethral pathology', maleTract),
      section('sti-overview', 'Sexually transmitted infections overview', stiPathway),
      section('syphilis', 'Syphilis and congenital syphilis', stiPathway),
      section('gonorrhoea', 'Gonorrhoea', stiPathway),
    ],
    facts: [],
  },
  {
    id: 'nervous-system-pathology',
    courseId: 'systemic-pathology',
    number: '05',
    shortTitle: 'Nervous System Pathology',
    title: 'Pathology of the Nervous System',
    tone: 'blue',
    sourceNote:
      'Draft extension rewritten only from the supplied 59-slide nervous-system pathology presentation; lecturer review is pending.',
    description:
      'Hydrocephalus, CNS infection, cerebrovascular disease, intracranial haemorrhage, trauma and central nervous system tumours.',
    coverImage: csfHydrocephalus,
    objectives: nervousObjectives.map((objective) => objective.statement),
    sections: [
      section('cns-supporting-cells-meninges', 'Supporting cells and meningeal context', csfHydrocephalus),
      section('hydrocephalus', 'Hydrocephalus', csfHydrocephalus),
      section('cns-infection-routes', 'Routes and patterns of CNS infection', meningitisLayers),
      section('meningitis', 'Acute and chronic meningitis', meningitisLayers),
      section('encephalitis-brain-abscess', 'Parenchymal infection and brain abscess', meningitisLayers),
      section('cerebrovascular-disease', 'Ischaemic cerebrovascular disease', intracranialHaemorrhage),
      section('intracranial-haemorrhage', 'Spontaneous intracranial haemorrhage', intracranialHaemorrhage),
      section('traumatic-brain-injury', 'Traumatic haemorrhage and parenchymal injury', intracranialHaemorrhage),
      section('gliomas-medulloblastoma', 'Gliomas and medulloblastoma', cnsTumours),
      section('other-cns-tumours', 'Other primary and metastatic CNS tumours', cnsTumours),
    ],
    facts: [],
  },
  {
    id: 'renal-urinary-pathology',
    courseId: 'systemic-pathology',
    number: '06',
    shortTitle: 'Renal & Urinary Pathology',
    title: 'Renal and Urinary Tract Pathology',
    tone: 'teal',
    sourceNote:
      'Draft extension rewritten only from the supplied 86-slide renal pathology presentation; lecturer review is pending.',
    description:
      'Congenital and cystic disease, glomerular syndromes, tubular and vascular injury, obstruction, renal tumours and urinary tract pathology.',
    coverImage: nephron,
    objectives: renalObjectives.map((objective) => objective.statement),
    sections: [
      section('renal-congenital-anomalies', 'Congenital renal anomalies', nephron),
      section('renal-cystic-disease', 'Renal cystic diseases', nephron),
      section('glomerular-syndromes-biopsy', 'Glomerular syndromes and renal biopsy', glomerularDeposits),
      section('immune-nephritic-disease', 'Postinfectious, crescentic and IgA nephritis', glomerularDeposits),
      section('mpgn-alport', 'MPGN and Alport syndrome', glomerularDeposits),
      section('nephrotic-glomerulopathies', 'Primary nephrotic glomerulopathies', nephriticNephrotic),
      section('secondary-chronic-glomerular', 'Secondary and chronic glomerular disease', nephriticNephrotic),
      section('tubulointerstitial-disease', 'Tubulointerstitial nephritis and pyelonephritis', nephron),
      section('acute-tubular-injury', 'Acute tubular injury', nephron),
      section('urolithiasis-obstruction', 'Urolithiasis and urinary obstruction', nephron),
      section('renal-vascular-disease', 'Renal vascular disease', nephron),
      section('renal-tumours', 'Renal tumours', renalUrinaryTumours),
      section('ureter-bladder-pathology', 'Ureter and bladder pathology', renalUrinaryTumours),
    ],
    facts: [],
  },
];
}

export const systemicPathologyExpansionModules = /* @__PURE__ */
  createSystemicPathologyExpansionModules();
