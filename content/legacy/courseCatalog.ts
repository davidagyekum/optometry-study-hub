import { isHvpDepthColourExpansionEnabled } from '@/lib/assessment/hvp-depth-colour/config';
import { isSystemicPathologyExpansionEnabled } from '@/lib/assessment/systemic-pathology-expansion/config';
import type { CourseSummary } from '@/lib/legacy/types';

export const courses: CourseSummary[] = [
  {
    id: 'environmental-vision',
    code: 'OPT 508',
    title: 'Environmental Vision',
    description: 'Light, visual task analysis, ergonomics, ocular hazards, protection and workplace illumination.',
    lecturers: ['Dr David Ben Kumah'],
    moduleIds: ['environmental-vision'],
    tone: 'teal',
    coverImage: { src: '/images/courses/environmental/physical-optics.webp', width: 1263, height: 735 },
  },
  {
    id: 'human-visual-perception',
    code: 'OPT 374',
    title: 'Human Visual Perception',
    description: 'From sensation and retinal coding to the LGN, visual cortex and higher perceptual streams.',
    lecturers: ['Emmanuel Owusu, OD, MSc, M.Optom, PhD'],
    moduleIds: [
      'human-visual-perception',
      ...(isHvpDepthColourExpansionEnabled()
        ? ['hvp-depth-perception', 'hvp-colour-perception']
        : []),
    ],
    tone: 'blue',
    coverImage: { src: '/images/courses/visual-perception/foundations.webp', width: 1400, height: 788 },
  },
  {
    id: 'neuro-anatomy',
    code: 'OPT 376',
    title: 'Neuro Anatomy & Ocular Anatomy',
    description: 'Nervous and supporting tissues, ocular adnexa, transparent media and ocular circulation.',
    lecturers: ['Clement Afari, OD, MOptom, PhD', 'Chris Hudson, PhD, MCOptom, FAAO', 'Additional supplied course decks'],
    moduleIds: ['tissue-foundations', 'ocular-adnexa', 'aqueous-vitreous', 'blood-supply'],
    tone: 'coral',
    coverImage: { src: '/images/courses/neuro-tissues/nervous-tissue.webp', width: 1400, height: 788 },
  },
  {
    id: 'pharmacology',
    code: 'OPT III',
    title: 'Ocular Pharmacology',
    description: 'Autonomic foundations and the adrenergic and cholinergic medicines most relevant to eye care.',
    lecturers: ['Newman Osafo, BPharm, PhD', 'Prof Priscilla K. Mante'],
    moduleIds: ['autonomic-pharmacology'],
    tone: 'violet',
    coverImage: { src: '/images/courses/pharmacology/cholinergic.webp', width: 1400, height: 788 },
  },
  {
    id: 'systemic-pathology',
    code: 'PATHOLOGY',
    title: 'Systemic Pathology',
    description: 'High-yield breast, cardiovascular, gastrointestinal, lymphoid, renal and respiratory pathology.',
    lecturers: ['Dr Bernard Petershie', 'Dr Mataji Arthur', 'Additional supplied course decks'],
    moduleIds: [
      'systemic-pathology',
      ...(isSystemicPathologyExpansionEnabled()
        ? [
            'lymphoreticular-pathology',
            'female-genital-pregnancy-breast-pathology',
            'male-genital-urinary-sti-pathology',
            'nervous-system-pathology',
            'renal-urinary-pathology',
          ]
        : []),
    ],
    tone: 'gold',
    coverImage: { src: '/images/courses/systemic-pathology/cardiovascular.webp', width: 1400, height: 802 },
  },
  {
    id: 'dispensing-optics-ii',
    code: 'OPT 370',
    title: 'Dispensing Optics II',
    description: 'Schematic-eye optics, multifocals, progressive fitting, PD and specialised ophthalmic lenses.',
    lecturers: [],
    moduleIds: [
      'schematic-eye-refractive-states',
      'multifocal-foundations',
      'progressive-addition-lenses',
      'pd-and-dispensing',
      'special-lenses',
    ],
    tone: 'blue',
    coverImage: {
      src: '/images/courses/opt370/dispensing-optics-ii-cover.svg',
      width: 1200,
      height: 675,
    },
  },
];
