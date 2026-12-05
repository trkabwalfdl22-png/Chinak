import { LithologyPattern, LithologySubgroup } from '../types/stratigraphy';

export interface RawExpandedPattern {
  id: string;
  nameEn: string;
  nameFa: string;
  category: string;
  subgroup: string;
  subgroupFa: string;
  defaultColor?: string;
  strokeColor?: string;
  description: string;
  descriptionFa: string;
  synonyms?: string[];
  isCustom?: boolean;
  isActive?: boolean;
  usableInColumn?: boolean;
  svgPatternDef: string;
}

const CATEGORY_MAP: Record<string, LithologyPattern['category']> = {
  clastic: 'sedimentary_clastic',
  sedimentary_clastic: 'sedimentary_clastic',
  carbonate: 'sedimentary_carbonate',
  sedimentary_carbonate: 'sedimentary_carbonate',
  evaporite: 'sedimentary_chemical',
  sedimentary_chemical: 'sedimentary_chemical',
  unconsolidated: 'sedimentary_clastic',
  igneous: 'igneous',
  metamorphic: 'metamorphic',
  other: 'other'
};

const SUBGROUP_MAP: Record<string, LithologySubgroup> = {
  clastic_sedimentary: 'clastic',
  clastic: 'clastic',
  carbonate: 'carbonate',
  evaporite_chemical: 'evaporite_chemical',
  coal_organic: 'coal_organic',
  unconsolidated_sediment: 'unconsolidated',
  unconsolidated: 'unconsolidated',
  igneous_plutonic: 'igneous_plutonic',
  volcanic_pyroclastic: 'igneous_volcanic',
  igneous_volcanic: 'igneous_volcanic',
  metamorphic: 'metamorphic',
  interbedded_mixed: 'mixed_alternation',
  mixed_alternation: 'mixed_alternation'
};

/**
 * Converts a RawExpandedPattern into a strict LithologyPattern compatible with
 * generateSvgDefs, PatternLibrary, LayerManager, and SVG/PDF exporters.
 */
export function normalizeExpandedPatterns(rawList: RawExpandedPattern[]): LithologyPattern[] {
  return rawList.map((raw) => {
    const widthMatch = raw.svgPatternDef.match(/<pattern[^>]*\bwidth="(\d+(?:\.\d+)?)"/i);
    const heightMatch = raw.svgPatternDef.match(/<pattern[^>]*\bheight="(\d+(?:\.\d+)?)"/i);
    const width = widthMatch ? Number(widthMatch[1]) : 32;
    const height = heightMatch ? Number(heightMatch[1]) : 20;

    // Strip outer <pattern ...> and </pattern> tags so svgPatternDef contains only inner vector primitives
    const innerSvg = raw.svgPatternDef
      .replace(/^\s*<pattern[^>]*>/i, '')
      .replace(/<\/pattern>\s*$/i, '')
      .trim();

    return {
      id: raw.id,
      nameEn: raw.nameEn,
      nameFa: raw.nameFa,
      category: CATEGORY_MAP[raw.category] || 'other',
      subgroup: SUBGROUP_MAP[raw.subgroup] || 'clastic',
      subgroupFa: raw.subgroupFa,
      svgPatternDef: innerSvg,
      width,
      height,
      defaultBgColor: '#ffffff',
      defaultStrokeColor: raw.strokeColor || '#0f172a',
      defaultStrokeWidth: 1.2,
      description: raw.description,
      descriptionFa: raw.descriptionFa,
      synonyms: raw.synonyms || [],
      isActive: raw.isActive ?? true,
      usableInColumn: raw.usableInColumn ?? true,
      isCustom: false
    };
  });
}

/**
 * Returns the subgroup key for any pattern (including the original 21 patterns without modifying them).
 */
export function getPatternSubgroup(pat: LithologyPattern): LithologySubgroup {
  if (pat.subgroup) return pat.subgroup;
  switch (pat.id) {
    case 'siltstone':
    case 'calcareous_shale':
    case 'calcareous_siltstone':
    case 'calcareous_sandstone':
    case 'shale':
    case 'sandstone':
    case 'mudstone':
    case 'claystone':
    case 'conglomerate':
    case 'breccia':
      return 'clastic';
    case 'marl':
    case 'limestone':
    case 'silty_marl':
    case 'calcareous_marl':
    case 'cherty_limestone':
    case 'argillaceous_limestone':
    case 'dolostone':
      return 'carbonate';
    case 'evaporites':
      return 'evaporite_chemical';
    case 'unconsolidated':
      return 'unconsolidated';
    case 'igneous':
      return 'igneous_plutonic';
    case 'metamorphic':
      return 'metamorphic';
    default:
      if (pat.category === 'sedimentary_carbonate') return 'carbonate';
      if (pat.category === 'sedimentary_chemical') return 'evaporite_chemical';
      if (pat.category === 'igneous') return 'igneous_plutonic';
      if (pat.category === 'metamorphic') return 'metamorphic';
      return 'clastic';
  }
}

export const SUBGROUP_LABELS: Record<
  LithologySubgroup | 'all',
  { en: string; fa: string }
> = {
  all: { en: 'All Lithologies (187)', fa: 'همه سنگ‌ها و رسوبات (۱۸۷)' },
  clastic: { en: '1. Clastic Sedimentary Rocks', fa: '۱. سنگ‌های رسوبی آواری' },
  carbonate: { en: '2. Carbonate Rocks', fa: '۲. سنگ‌های کربناته' },
  evaporite_chemical: { en: '3. Evaporite & Chemical Rocks', fa: '۳. سنگ‌های تبخیری و شیمیایی' },
  coal_organic: { en: '4. Coal & Organic-Rich Rocks', fa: '۴. زغال‌سنگ و سنگ‌های آلی' },
  unconsolidated: { en: '5. Unconsolidated & Alluvial Sediments', fa: '۵. رسوبات سست و آبرفتی' },
  igneous_plutonic: { en: '6. Plutonic Igneous Rocks', fa: '۶. سنگ‌های آذرین درونی' },
  igneous_volcanic: { en: '7. Volcanic & Pyroclastic Rocks', fa: '۷. سنگ‌های آتشفشانی و آذرآواری' },
  metamorphic: { en: '8. Metamorphic Rocks', fa: '۸. سنگ‌های دگرگونی' },
  mixed_alternation: { en: '9. Interbeds & Alternations', fa: '۹. تناوب‌ها و سنگ‌های ترکیبی' },
  custom: { en: 'Custom User Patterns', fa: 'الگوهای سفارشی کاربر' }
};
