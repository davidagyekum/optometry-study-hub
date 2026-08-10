export const SYSTEMIC_PATHOLOGY_EXPANSION_COURSE_ID = 'systemic-pathology' as const;
export const SYSTEMIC_PATHOLOGY_EXPANSION_FLAG =
  'NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION' as const;

const fullDifficultyTargetsAdvancedEight = {
  foundation: 13,
  intermediate: 29,
  advanced: 8,
} as const;

const fullDifficultyTargetsIntermediateThirty = {
  foundation: 13,
  intermediate: 30,
  advanced: 7,
} as const;

export const SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS = {
  'lymphoreticular-pathology': {
    moduleId: 'lymphoreticular-pathology',
    experienceId: 'lymphoreticular-pathology-extension',
    routeSegment: 'lymphoreticular-pathology-practice',
    automaticBlueprintId: 'lymphoreticular-pathology-practice-50-v1',
    writtenBlueprintId: 'lymphoreticular-pathology-written-v1',
    practiceFamilyId: 'lymphoreticular-pathology-practice',
    title: 'Lymphoreticular Pathology',
    shortTitle: 'Lymphoreticular Pathology',
    fullDifficultyTargets: fullDifficultyTargetsAdvancedEight,
    sectionLabels: {
      'lymph-system-overview': 'Lymphoreticular system overview',
      'lymph-node-architecture': 'Normal lymph-node architecture and flow',
      'spleen-thymus-normal': 'Normal spleen and thymus',
      'reactive-lymphadenitis': 'Reactive and acute nonspecific lymphadenitis',
      'chronic-lymphadenitis-patterns': 'Chronic lymphadenitis patterns',
      'hiv-lymphadenopathy': 'HIV/AIDS-related lymphadenopathy',
      'hodgkin-lymphoma': 'Hodgkin lymphoma',
      'non-hodgkin-lymphoma': 'Non-Hodgkin lymphomas',
      'burkitt-lymphoma': 'Burkitt lymphoma',
      'spleen-thymus-disorders': 'Disorders of spleen and thymus',
    },
  },
  'female-genital-pregnancy-breast-pathology': {
    moduleId: 'female-genital-pregnancy-breast-pathology',
    experienceId: 'female-genital-pregnancy-breast-pathology-extension',
    routeSegment: 'female-genital-pregnancy-breast-pathology-practice',
    automaticBlueprintId: 'female-genital-pregnancy-breast-pathology-practice-50-v1',
    writtenBlueprintId: 'female-genital-pregnancy-breast-pathology-written-v1',
    practiceFamilyId: 'female-genital-pregnancy-breast-pathology-practice',
    title: 'Female Genital, Pregnancy and Breast Pathology',
    shortTitle: 'Female Genital & Breast',
    fullDifficultyTargets: fullDifficultyTargetsIntermediateThirty,
    sectionLabels: {
      'vulvar-pathology': 'Vulvar inflammation and neoplasia',
      'vaginal-pathology': 'Vaginal inflammation and tumours',
      'cervical-pathology': 'Cervicitis, HPV and cervical carcinoma',
      'uterine-pathology': 'Endometrial and myometrial pathology',
      'fallopian-tube-ectopic': 'Fallopian-tube inflammation and ectopic pregnancy',
      'ovarian-pathology': 'Ovarian cysts and tumours',
      'pregnancy-trophoblastic-pathology': 'Placental infection and gestational trophoblastic disease',
      'benign-breast-pathology': 'Benign and inflammatory breast disease',
      'breast-carcinoma': 'Breast carcinoma',
    },
  },
  'male-genital-urinary-sti-pathology': {
    moduleId: 'male-genital-urinary-sti-pathology',
    experienceId: 'male-genital-urinary-sti-pathology-extension',
    routeSegment: 'male-genital-urinary-sti-pathology-practice',
    automaticBlueprintId: 'male-genital-urinary-sti-pathology-practice-50-v1',
    writtenBlueprintId: 'male-genital-urinary-sti-pathology-written-v1',
    practiceFamilyId: 'male-genital-urinary-sti-pathology-practice',
    title: 'Male Genital, Lower Urinary and STI Pathology',
    shortTitle: 'Male Genital, Urinary & STI',
    fullDifficultyTargets: fullDifficultyTargetsIntermediateThirty,
    sectionLabels: {
      'penile-pathology': 'Penile malformations, inflammation and carcinoma',
      'scrotal-disorders': 'Non-neoplastic scrotal enlargement',
      'testis-inflammation-vascular': 'Cryptorchidism, orchitis and torsion',
      'testicular-neoplasms': 'Testicular neoplasms',
      'prostatic-pathology': 'Prostatitis, BPH and prostate carcinoma',
      'lower-urinary-pathology': 'Ureter, bladder and urethral pathology',
      'sti-overview': 'Sexually transmitted infections overview',
      syphilis: 'Syphilis and congenital syphilis',
      gonorrhoea: 'Gonorrhoea',
    },
  },
  'nervous-system-pathology': {
    moduleId: 'nervous-system-pathology',
    experienceId: 'nervous-system-pathology-extension',
    routeSegment: 'nervous-system-pathology-practice',
    automaticBlueprintId: 'nervous-system-pathology-practice-50-v1',
    writtenBlueprintId: 'nervous-system-pathology-written-v1',
    practiceFamilyId: 'nervous-system-pathology-practice',
    title: 'Pathology of the Nervous System',
    shortTitle: 'Nervous System Pathology',
    fullDifficultyTargets: fullDifficultyTargetsAdvancedEight,
    sectionLabels: {
      'cns-supporting-cells-meninges': 'Supporting cells and meningeal context',
      hydrocephalus: 'Hydrocephalus',
      'cns-infection-routes': 'Routes and patterns of CNS infection',
      meningitis: 'Acute and chronic meningitis',
      'encephalitis-brain-abscess': 'Parenchymal infection and brain abscess',
      'cerebrovascular-disease': 'Ischaemic cerebrovascular disease',
      'intracranial-haemorrhage': 'Spontaneous intracranial haemorrhage',
      'traumatic-brain-injury': 'Traumatic haemorrhage and parenchymal injury',
      'gliomas-medulloblastoma': 'Gliomas and medulloblastoma',
      'other-cns-tumours': 'Other primary and metastatic CNS tumours',
    },
  },
  'renal-urinary-pathology': {
    moduleId: 'renal-urinary-pathology',
    experienceId: 'renal-urinary-pathology-extension',
    routeSegment: 'renal-urinary-pathology-practice',
    automaticBlueprintId: 'renal-urinary-pathology-practice-50-v1',
    writtenBlueprintId: 'renal-urinary-pathology-written-v1',
    practiceFamilyId: 'renal-urinary-pathology-practice',
    title: 'Renal and Urinary Tract Pathology',
    shortTitle: 'Renal & Urinary Pathology',
    fullDifficultyTargets: fullDifficultyTargetsAdvancedEight,
    sectionLabels: {
      'renal-congenital-anomalies': 'Congenital renal anomalies',
      'renal-cystic-disease': 'Renal cystic diseases',
      'glomerular-syndromes-biopsy': 'Glomerular syndromes and renal biopsy',
      'immune-nephritic-disease': 'Postinfectious, crescentic and IgA nephritis',
      'mpgn-alport': 'MPGN and Alport syndrome',
      'nephrotic-glomerulopathies': 'Primary nephrotic glomerulopathies',
      'secondary-chronic-glomerular': 'Secondary and chronic glomerular disease',
      'tubulointerstitial-disease': 'Tubulointerstitial nephritis and pyelonephritis',
      'acute-tubular-injury': 'Acute tubular injury',
      'urolithiasis-obstruction': 'Urolithiasis and urinary obstruction',
      'renal-vascular-disease': 'Renal vascular disease',
      'renal-tumours': 'Renal tumours',
      'ureter-bladder-pathology': 'Ureter and bladder pathology',
    },
  },
} as const;

export type SystemicPathologyExpansionModuleId =
  keyof typeof SYSTEMIC_PATHOLOGY_EXPANSION_MODULE_CONFIGS;

export function isSystemicPathologyExpansionEnabled(
  rawValue = process.env.NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION,
): boolean {
  return rawValue === 'true';
}
