import { additionalModules } from '@/content/legacy/additionalModules';
import { hvpDepthColourModules } from '@/content/legacy/hvpDepthColourModules';
import { opt370Modules } from '@/content/legacy/opt370Modules';
import { opt376Modules } from '@/content/legacy/opt376Modules';
import { systemicPathologyExpansionModules } from '@/content/legacy/systemicPathologyExpansionModules';
import { isHvpDepthColourExpansionEnabled } from '@/lib/assessment/hvp-depth-colour/config';
import { isSystemicPathologyExpansionEnabled } from '@/lib/assessment/systemic-pathology-expansion/config';
import type { Module } from '@/lib/legacy/types';

const systemicPathologyExpansionArtifacts = (
  process.env.NODE_ENV === 'test'
  || process.env.NEXT_PUBLIC_ENABLE_SYSTEMIC_PATHOLOGY_EXPANSION === 'true'
)
  ? systemicPathologyExpansionModules
  : [];

export const modules: Module[] = [
  ...additionalModules,
  ...(isSystemicPathologyExpansionEnabled()
    ? systemicPathologyExpansionArtifacts
    : []),
  ...(isHvpDepthColourExpansionEnabled() ? hvpDepthColourModules : []),
  ...opt376Modules,
  ...opt370Modules,
];

export const moduleMap = new Map(modules.map((module) => [module.id, module]));
