import { LithologyPattern } from '../types/stratigraphy';
import { normalizeExpandedPatterns } from './patternNormalizer';

/**
 * بخش‌های اول تا پنجم کتابخانه توسعه‌یافته سنگ‌شناسی:
 * ۱. سنگ‌های رسوبی آواری (۲۱ مورد جدید)
 * ۲. سنگ‌های کربناته (۲۵ مورد جدید)
 * ۳. سنگ‌های تبخیری و شیمیایی (۱۵ مورد جدید)
 * ۴. زغال‌سنگ و سنگ‌های غنی از مواد آلی (۱۰ مورد جدید)
 * ۵. رسوبات سست و آبرفتی (۲۹ مورد جدید)
 */
export const EXPANDED_PATTERNS_PART1: LithologyPattern[] = normalizeExpandedPatterns([
  // ============================================================================
  // بخش اول: سنگ‌های رسوبی آواری (Clastic Sedimentary Rocks) — ۲۱ مورد جدید
  // ============================================================================
  {
    id: 'quartz_arenite',
    nameEn: 'Quartz Arenite',
    nameFa: 'کوارتز آرنایت',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#fef9c3',
    strokeColor: '#0f172a',
    description: 'Mature sandstone composed of >95% well-sorted, well-rounded quartz grains.',
    descriptionFa: 'ماسه‌سنگ بالغ متشکل از بیش از ۹۵ درصد دانه‌های کوارتز خوب‌جوریده و گردشده.',
    synonyms: ['Orthoquartzite', 'Pure Quartz Sandstone', 'ارتوکوارتزیت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_quartz_arenite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="4" cy="4" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="12" cy="4" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="20" cy="4" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="8" cy="12" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="16" cy="12" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="4" cy="20" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="12" cy="20" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="20" cy="20" r="1.4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'arkose',
    nameEn: 'Arkose',
    nameFa: 'آرکوز',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#fde68a',
    strokeColor: '#0f172a',
    description: 'Feldspar-rich sandstone (>25% feldspar) with sand dots and tabular feldspar grains.',
    descriptionFa: 'ماسه‌سنگ غنی از فلدسپات (بیش از ۲۵ درصد فلدسپات) همراه با دانه‌های کوارتز و بلورهای لوحی.',
    synonyms: ['Arkosic Sandstone', 'ماسه‌سنگ آرکوزی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_arkose" width="32" height="24" patternUnits="userSpaceOnUse">
      <rect width="32" height="24" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="5" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="27" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="16" cy="18" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="6" cy="19" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <rect x="11" y="3" width="8" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="21" y="14" width="8" height="4" transform="rotate(-12 25 16)" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="4,11 9,9 10,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'greywacke',
    nameEn: 'Greywacke',
    nameFa: 'گری‌وکی',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Immature dark sandstone with angular grains, lithic fragments, and >15% clay matrix.',
    descriptionFa: 'ماسه‌سنگ نابالغ با قطعات زاویه‌دار سنگی و بیش از ۱۵ درصد زمینه رسی و گلی.',
    synonyms: ['Graywacke', 'گری‌واک'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_greywacke" width="32" height="24" patternUnits="userSpaceOnUse">
      <rect width="32" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,6 9,4 7,9" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="20,5 26,4 24,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="10,16 15,14 14,20" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="2" y1="12" x2="10" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="13" x2="28" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="20" y1="21" x2="30" y2="21" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="14" cy="6" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="27" cy="17" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'laminated_shale',
    nameEn: 'Laminated Shale',
    nameFa: 'شیل لایه‌نازک',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Finely laminated fissile shale with closely spaced parallel laminae.',
    descriptionFa: 'شیل ورقه‌ای با لایه‌بندی بسیار نازک و موازی.',
    synonyms: ['Fissile Laminated Shale', 'شیل لامینه‌ای'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_laminated_shale" width="32" height="12" patternUnits="userSpaceOnUse">
      <rect width="32" height="12" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="2" x2="32" y2="2" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="2" y1="5" x2="14" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="18" y1="5" x2="30" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="8" x2="32" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="6" y1="11" x2="26" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },
  {
    id: 'organic_rich_shale',
    nameEn: 'Organic-Rich Shale',
    nameFa: 'شیل غنی از مواد آلی',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Dark shale rich in organic matter (kerogen/bitumen streaks) with dense fissile lines.',
    descriptionFa: 'شیل تیره غنی از مواد آلی با رگه‌ها و عدسی‌های کربنی.',
    synonyms: ['Black Shale', 'شیل سیاه آلی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_organic_rich_shale" width="36" height="16" patternUnits="userSpaceOnUse">
      <rect width="36" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="3" x2="36" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M4,7 Q10,5.5 16,7 Q10,8.5 4,7 Z" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="20" y1="7" x2="34" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="11" x2="36" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M18,14 Q24,12.5 30,14 Q24,15.5 18,14 Z" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="2" y1="14" x2="14" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'sandy_shale',
    nameEn: 'Sandy Shale',
    nameFa: 'شیل ماسه‌ای',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Shale containing dispersed sand-sized quartz grains between fissile clay laminae.',
    descriptionFa: 'شیل حاوی دانه‌های پراکنده ماسه در میان ورقه‌های رسی.',
    synonyms: ['Arenaceous Shale', 'شیل ماسه‌دار'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sandy_shale" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="2" y1="3" x2="14" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="3" x2="30" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="8" cy="7" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="7" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="0" y1="11" x2="12" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="16" y1="11" x2="28" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="16" cy="14" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'silty_shale',
    nameEn: 'Silty Shale',
    nameFa: 'شیل سیلتی',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Shale with abundant silt-sized particles and fine discontinuous silt laminae.',
    descriptionFa: 'شیل حاوی ذرات سیلت فراوان و رگه‌های نازک سیلتی.',
    synonyms: ['Silt-rich Shale'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_silty_shale" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="2" y1="4" x2="16" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="20" y1="4" x2="30" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="4" y1="8" x2="9" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="13" cy="8" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="18" y1="8" x2="23" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="27" cy="8" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="0" y1="13" x2="14" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="13" x2="32" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'argillite',
    nameEn: 'Argillite',
    nameFa: 'آرژیلیت',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Highly indurated, weakly recrystallized mudrock intermediate between shale and slate.',
    descriptionFa: 'سنگ رسی بسیار متراکم و سخت‌شده در حد واسط شیل و اسلیت.',
    synonyms: ['Indurated Mudstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_argillite" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="4" x2="32" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="8" y1="1" x2="11" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="24" y1="1" x2="27" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="12" x2="32" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="16" y1="9" x2="19" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },
  {
    id: 'diamictite',
    nameEn: 'Diamictite',
    nameFa: 'دیامیکتیت',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#d6d3d1',
    strokeColor: '#0f172a',
    description: 'Unsorted, matrix-supported terrigenous sedimentary rock containing clasts in mud/sand matrix.',
    descriptionFa: 'سنگ رسوبی آواری بدون جورشدگی با زمینه گلی و ماسه‌ای و قطعات درشت پراکنده.',
    synonyms: ['Mixtite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_diamictite" width="36" height="36" patternUnits="userSpaceOnUse">
      <rect width="36" height="36" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="5,8 12,5 14,12 7,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="26" cy="11" r="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="14,24 22,22 20,30 13,29" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="2" y1="18" x2="12" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="22" y1="20" x2="34" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="3" y1="32" x2="12" y2="32" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="18" cy="8" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="8" cy="24" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="28" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'tillite',
    nameEn: 'Tillite',
    nameFa: 'تیلیت',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Lithified glacial till containing angular dropstones and striated clasts in fine matrix.',
    descriptionFa: 'تیل یخچالی سنگ‌شده حاوی قطعات زاویه‌دار و خش‌دار در زمینه ریزدانه.',
    synonyms: ['Lithified Glacial Till', 'تیل سنگ‌شده'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_tillite" width="36" height="36" patternUnits="userSpaceOnUse">
      <rect width="36" height="36" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="6,10 15,6 13,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="22,22 31,19 29,29 21,28" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="23" y1="24" x2="28" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="18" y1="10" x2="32" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="3,2"/>
      <line x1="4" y1="24" x2="18" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="3,2"/>
      <circle cx="10" cy="31" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="26" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'sandstone_mudstone_interbeds',
    nameEn: 'Sandstone-Mudstone Interbeds',
    nameFa: 'تناوب ماسه‌سنگ و گل‌سنگ',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#fef3c7',
    strokeColor: '#0f172a',
    description: 'Rhythmic interbedding of dotted sandstone beds and massive/blocky mudstone intervals.',
    descriptionFa: 'تناوب لایه‌های ماسه‌سنگ نقطه‌دار و گل‌سنگ.',
    synonyms: ['Interbedded Sandstone and Mudstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sandstone_mudstone_interbeds" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="36" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="24" x2="36" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="6" cy="4" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="18" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="4" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="12" cy="9" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="9" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="4" y1="18" x2="14" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="9" y1="15" x2="9" y2="21" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="22" y1="18" x2="32" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="27" y1="15" x2="27" y2="21" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'sandstone_shale_interbeds',
    nameEn: 'Sandstone-Shale Interbeds',
    nameFa: 'تناوب ماسه‌سنگ و شیل',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#fef3c7',
    strokeColor: '#0f172a',
    description: 'Alternating beds of sandstone and fissile shale (heterolithic / flysch-like bedding).',
    descriptionFa: 'تناوب لایه‌های ماسه‌سنگ و شیل ورقه‌ای (فلیش‌مانند).',
    synonyms: ['Sandstone-Shale Alternation', 'Heterolithic Sandstone-Shale', 'تناوب شیل و ماسه‌سنگ'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sandstone_shale_interbeds" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="36" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="24" x2="36" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="6" cy="4" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="18" cy="4" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="4" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="12" cy="8.5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="8.5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="2" y1="16" x2="14" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="20" y1="16" x2="32" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="8" y1="20" x2="22" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'siltstone_mudstone_interbeds',
    nameEn: 'Siltstone-Mudstone Interbeds',
    nameFa: 'تناوب سیلت‌سنگ و گل‌سنگ',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Alternating thin beds of siltstone (dashed/dotted) and mudstone.',
    descriptionFa: 'تناوب لایه‌های نازک سیلت‌سنگ و گل‌سنگ.',
    synonyms: ['Siltstone-Mudstone Alternation'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_siltstone_mudstone_interbeds" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="36" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="24" x2="36" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="3" y1="6" x2="9" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="14" cy="6" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="19" y1="6" x2="25" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="30" cy="6" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="6" y1="18" x2="16" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="22" y1="18" x2="32" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'conglomeratic_sandstone',
    nameEn: 'Conglomeratic Sandstone',
    nameFa: 'ماسه‌سنگ کنگلومرایی',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#fde047',
    strokeColor: '#0f172a',
    description: 'Sandstone containing significant gravel/conglomerate lenses and clasts (10–30% gravel).',
    descriptionFa: 'ماسه‌سنگ حاوی عدسی‌ها و قطعات درشت کنگلومرایی (۱۰ تا ۳۰ درصد گراول).',
    synonyms: ['Gravelly Sandstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_conglomeratic_sandstone" width="36" height="28" patternUnits="userSpaceOnUse">
      <rect width="36" height="28" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="10" cy="10" r="4.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="26" cy="20" rx="5.5" ry="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="22" cy="7" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="9" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="6" cy="21" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="14" cy="23" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="18" cy="14" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'pebbly_sandstone',
    nameEn: 'Pebbly Sandstone',
    nameFa: 'ماسه‌سنگ قلوه‌دار',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Sandstone with scattered floating rounded pebbles in a dominant sand matrix.',
    descriptionFa: 'ماسه‌سنگ با قلوه‌سنگ‌های گردشده پراکنده در زمینه غالب ماسه‌ای.',
    synonyms: ['Pebble-bearing Sandstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pebbly_sandstone" width="32" height="24" patternUnits="userSpaceOnUse">
      <rect width="32" height="24" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="16" cy="12" r="3.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="5" cy="5" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="13" cy="4" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="25" cy="5" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="6" cy="14" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="27" cy="13" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="9" cy="20" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="22" cy="20" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'feldspathic_sandstone',
    nameEn: 'Feldspathic Sandstone',
    nameFa: 'ماسه‌سنگ فلدسپاتی',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#fde68a',
    strokeColor: '#0f172a',
    description: 'Sandstone with noticeable feldspar grains (10–25%) alongside quartz sand.',
    descriptionFa: 'ماسه‌سنگ حاوی مقدار قابل توجه کانی‌های فلدسپات در کنار دانه‌های کوارتز.',
    synonyms: ['Feldspathic Arenite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_feldspathic_sandstone" width="28" height="24" patternUnits="userSpaceOnUse">
      <rect width="28" height="24" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="5" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="14" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <rect x="20" y="3" width="5" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="5" y="14" width="5" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="16" cy="16" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="18" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'lithic_sandstone',
    nameEn: 'Lithic Sandstone',
    nameFa: 'ماسه‌سنگ لیتیک',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Sandstone rich in rock fragments (lithic clasts) exceeding feldspar content.',
    descriptionFa: 'ماسه‌سنگ غنی از خرده‌سنگ‌ها (قطعات لیتیک) بیشتر از فلدسپات.',
    synonyms: ['Litharenite', 'Lithic Arenite', 'لیت‌آرنایت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_lithic_sandstone" width="28" height="24" patternUnits="userSpaceOnUse">
      <rect width="28" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="5,8 9,4 11,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="18,19 22,14 25,19" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="18" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="9" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="7" cy="17" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="13" cy="20" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'subarkose',
    nameEn: 'Subarkose',
    nameFa: 'ساب‌آرکوز',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Sandstone intermediate between quartz arenite and arkose (5–25% feldspar).',
    descriptionFa: 'ماسه‌سنگ حد واسط کوارتز آرنایت و آرکوز (دارای ۵ تا ۲۵ درصد فلدسپات).',
    synonyms: ['Subarkosic Sandstone', 'ماسه‌سنگ ساب‌آرکوزی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_subarkose" width="28" height="24" patternUnits="userSpaceOnUse">
      <rect width="28" height="24" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="5" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="14" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="23" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <rect x="9" y="13" width="5" height="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="21" cy="15" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="5" cy="20" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="16" cy="21" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'wacke',
    nameEn: 'Wacke',
    nameFa: 'واکه',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#d6d3d1',
    strokeColor: '#0f172a',
    description: 'Matrix-rich sandstone containing 15–75% fine clay and silt matrix between sand grains.',
    descriptionFa: 'ماسه‌سنگ زمینه‌دار حاوی ۱۵ تا ۷۵ درصد ماتریکس رسی و سیلتی.',
    synonyms: ['Argillaceous Sandstone', 'Quartz Wacke', 'Lithic Wacke'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_wacke" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="6" cy="5" r="1.3" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="5" r="1.3" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="10" y1="5" x2="16" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="13" cy="14" r="1.3" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="2" y1="14" x2="8" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="18" y1="14" x2="26" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'laminated_siltstone',
    nameEn: 'Laminated Siltstone',
    nameFa: 'سیلت‌سنگ لایه‌نازک',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#f1f5f9',
    strokeColor: '#0f172a',
    description: 'Siltstone with distinct fine planar horizontal laminae.',
    descriptionFa: 'سیلت‌سنگ دارای لامیناسیون موازی و ظریف.',
    synonyms: ['Planar Laminated Siltstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_laminated_siltstone" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="4" x2="32" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="3" y1="8" x2="9" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="14" cy="8" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="19" y1="8" x2="25" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="29" cy="8" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="0" y1="12" x2="32" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },
  {
    id: 'laminated_mudstone',
    nameEn: 'Laminated Mudstone',
    nameFa: 'گل‌سنگ لایه‌نازک',
    category: 'clastic',
    subgroup: 'clastic_sedimentary',
    subgroupFa: 'سنگ‌های رسوبی آواری',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Non-fissile mudstone displaying subtle fine parallel lamination.',
    descriptionFa: 'گل‌سنگ دارای لایه‌بندی نازک و ظریف.',
    synonyms: ['Banded Mudstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_laminated_mudstone" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="5" x2="32" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="8" y1="2" x2="8" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="24" y1="2" x2="24" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="13" x2="32" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="16" y1="10" x2="16" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },

  // ============================================================================
  // بخش دوم: سنگ‌های کربناته (Carbonate Rocks) — ۲۵ مورد جدید
  // ============================================================================
  {
    id: 'dolomitic_limestone',
    nameEn: 'Dolomitic Limestone',
    nameFa: 'سنگ آهک دولومیتی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Limestone partially replaced by dolomite (10–50% dolomite) with alternating vertical and tilted joints.',
    descriptionFa: 'سنگ آهک با جانشینی بخشی از دولومیت (۱۰ تا ۵۰ درصد دولومیت).',
    synonyms: ['Dolomitized Limestone', 'آهک دولومیتی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_dolomitic_limestone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="10" y1="0" x2="10" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="30" y1="0" x2="25" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="20" y1="10" x2="20" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="38" y1="10" x2="33" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'calcareous_dolostone',
    nameEn: 'Calcareous Dolostone',
    nameFa: 'دولومیت‌سنگ آهکی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#fed7aa',
    strokeColor: '#0f172a',
    description: 'Dolostone containing 10–50% calcite with dominant inclined dolomite bricks and minor vertical calcite joints.',
    descriptionFa: 'دولومیت‌سنگ حاوی ۱۰ تا ۵۰ درصد کلسیت.',
    synonyms: ['Calcirich Dolostone', 'Calcitic Dolomite', 'دولومیت آهکی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_calcareous_dolostone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="12" y1="0" x2="7" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="26" y1="0" x2="21" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="35" y1="0" x2="35" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="18" y1="10" x2="13" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="32" y1="10" x2="27" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'fossiliferous_limestone',
    nameEn: 'Fossiliferous Limestone',
    nameFa: 'سنگ آهک فسیل‌دار',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Limestone brickwork containing curved shell and fossil symbols.',
    descriptionFa: 'سنگ آهک حاوی بقایای صدف و فسیل‌های فراوان.',
    synonyms: ['Shelly Limestone', 'آهک فسیل‌دار'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_fossiliferous_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="12" x2="40" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M6,8 A4,4 0 0,1 14,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M26,20 A4,4 0 0,1 34,20" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'oolitic_limestone',
    nameEn: 'Oolitic Limestone',
    nameFa: 'سنگ آهک اُولیتی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Limestone composed of concentric spherical ooids inside carbonate brickwork.',
    descriptionFa: 'سنگ آهک متشکل از دانه‌های کروی متحدالمرکز اُولیت.',
    synonyms: ['Oolite', 'Ooid Limestone', 'آهک ابولیتی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_oolitic_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="12" x2="40" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="10" cy="6" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="10" cy="6" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="18" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="30" cy="18" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'peloidal_limestone',
    nameEn: 'Peloidal Limestone',
    nameFa: 'سنگ آهک پلوئیدی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Limestone containing structureless micritic peloid ovals within brickwork.',
    descriptionFa: 'سنگ آهک حاوی دانه‌های بیضوی بدون ساختار داخلی (پلوئید).',
    synonyms: ['Pelsparite', 'Pelmicrite', 'آهک پلوئیدی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_peloidal_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="12" x2="40" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="10" cy="6" rx="2.6" ry="1.6" fill="var(--pat-stroke, #0f172a)"/>
      <ellipse cx="29" cy="18" rx="2.6" ry="1.6" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'intraclastic_limestone',
    nameEn: 'Intraclastic Limestone',
    nameFa: 'سنگ آهک اینتراکلستی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Limestone containing reworked tabular/subangular carbonate intraclasts.',
    descriptionFa: 'سنگ آهک حاوی قطعات کربناته درون‌حوضه‌ای (اینتراکلست).',
    synonyms: ['Intrasparite', 'Intramicrite', 'آهک اینتراکلستی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_intraclastic_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="12" x2="40" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="6" y="4" width="8" height="3.5" rx="1" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="25" y="16" width="8" height="3.5" rx="1" transform="rotate(-10 29 18)" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'bioclastic_limestone',
    nameEn: 'Bioclastic Limestone',
    nameFa: 'سنگ آهک زیست‌آواری',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#38bdf8',
    strokeColor: '#0f172a',
    description: 'Limestone rich in fragmented skeletal debris and bioclasts.',
    descriptionFa: 'سنگ آهک غنی از خرده‌های اسکلتی و قطعات زیستی شکسته (بیوکلست).',
    synonyms: ['Biosparite', 'Biomicrite', 'آهک بیوکلستی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_bioclastic_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="12" x2="40" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M5,7 Q10,3 15,7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="30" cy="6" r="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M24,19 Q29,15 34,19" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="7" y1="18" x2="13" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'micritic_limestone',
    nameEn: 'Micritic Limestone',
    nameFa: 'سنگ آهک میکریتی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Fine-grained microcrystalline calcite (micrite) limestone with fine lime mud ticks.',
    descriptionFa: 'سنگ آهک ریزبلور و همگن تشکیل‌شده از گل آهکی (میکریت).',
    synonyms: ['Micrite', 'Calcilutite', 'میکریت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_micritic_limestone" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="32" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="8" x2="32" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="16" y1="0" x2="16" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="32" y1="8" x2="32" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="6" y1="4" x2="10" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="22" y1="12" x2="26" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },
  {
    id: 'sparitic_limestone',
    nameEn: 'Sparitic Limestone',
    nameFa: 'سنگ آهک اسپارایتی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#e0f2fe',
    strokeColor: '#0f172a',
    description: 'Crystalline limestone cemented by coarse sparry calcite crystals.',
    descriptionFa: 'سنگ آهک بلورین سیمانی‌شده با بلورهای درشت کلسیت اسپاری.',
    synonyms: ['Sparite', 'Crystalline Limestone', 'اسپارایت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sparitic_limestone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="10,2 13,5 10,8 7,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <polygon points="30,12 33,15 30,18 27,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'chalk',
    nameEn: 'Chalk',
    nameFa: 'چاک',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#f8fafc',
    strokeColor: '#0f172a',
    description: 'Soft, white, porous pelagic limestone composed of coccolithophore microfossils.',
    descriptionFa: 'سنگ آهک نرم، متخلخل و سفید پلاژیک (گچ فرنگی / آهک نانوپلانکتونی).',
    synonyms: ['Pelagic Chalk', 'آهک گچی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_chalk" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="6,3"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="6,3"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="10" cy="5" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="30" cy="15" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'calcareous_mudstone',
    nameEn: 'Calcareous Mudstone',
    nameFa: 'گل‌سنگ آهکی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Siliciclastic mudstone containing minor carbonate cement/components.',
    descriptionFa: 'گل‌سنگ آواری حاوی سیمان یا اجزای آهکی.',
    synonyms: ['Lime-bearing Mudstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_calcareous_mudstone" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="2" y1="4" x2="14" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="8" y1="1" x2="8" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="12" x2="30" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="24" y1="9" x2="24" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="20" y1="4" x2="28" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="4" y1="12" x2="12" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'limestone_breccia',
    nameEn: 'Limestone Breccia',
    nameFa: 'برش آهکی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Carbonate breccia composed of angular limestone clasts in a carbonate matrix.',
    descriptionFa: 'برش کربناته متشکل از قطعات زاویه‌دار سنگ آهک در زمینه آهکی.',
    synonyms: ['Carbonate Breccia', 'Calcirudite Breccia'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_limestone_breccia" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="4,3"/>
      <polygon points="5,9 12,3 16,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="24,10 31,4 35,9 29,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="14,21 20,14 26,21" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'stromatolitic_limestone',
    nameEn: 'Stromatolitic Limestone',
    nameFa: 'سنگ آهک استروماتولیتی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#38bdf8',
    strokeColor: '#0f172a',
    description: 'Limestone displaying laminated microbial domal stromatolite structures.',
    descriptionFa: 'سنگ آهک دارای ساختارهای گنبدی و لایه‌ای استروماتولیت (میکروبی).',
    synonyms: ['Microbialite Limestone', 'Algal Laminated Limestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_stromatolitic_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M3,10 Q10,2 17,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M5,10 Q10,5 15,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <path d="M23,22 Q30,14 37,22" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M25,22 Q30,17 35,22" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'reef_limestone',
    nameEn: 'Reef Limestone',
    nameFa: 'سنگ آهک ریفی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#0284c7',
    strokeColor: '#0f172a',
    description: 'Bioconstructed reefal limestone with branching coral and framework builder motifs.',
    descriptionFa: 'سنگ آهک ریفی ساخته‌شده توسط موجودات مرجانی و چارچوب‌ساز.',
    synonyms: ['Bioherm Limestone', 'Coral Reef Limestone', 'آهک مرجانی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_reef_limestone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="4,2"/>
      <path d="M10,11 L10,4 M10,7 L6,4 M10,7 L14,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M30,23 L30,16 M30,19 L26,16 M30,19 L34,16" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'boundstone',
    nameEn: 'Boundstone',
    nameFa: 'باندستون',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#38bdf8',
    strokeColor: '#0f172a',
    description: 'Dunham carbonate class where original components were bound together during deposition.',
    descriptionFa: 'سنگ کربناته (طبقه‌بندی دانهام) که اجزای آن حین رسوب‌گذاری به هم متصل بوده‌اند.',
    synonyms: ['Framestone', 'Bindstone', 'Bafflestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_boundstone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M4,12 Q10,3 16,12 Q22,3 28,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M12,24 Q18,15 24,24 Q30,15 36,24" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'floatstone',
    nameEn: 'Floatstone',
    nameFa: 'فلوتستون',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Matrix-supported carbonate rock with >10% coarse (>2 mm) bioclasts floating in micrite.',
    descriptionFa: 'سنگ کربناته زمینه‌پشتیبان با بیش از ۱۰ درصد قطعات درشت‌تر از ۲ میلی‌متر شناور در میکریت.',
    synonyms: ['Carbonate Floatstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_floatstone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="10" cy="6" rx="5" ry="2.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="28" cy="18" rx="5" ry="2.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'rudstone',
    nameEn: 'Rudstone',
    nameFa: 'رودستون',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#38bdf8',
    strokeColor: '#0f172a',
    description: 'Grain-supported coarse carbonate rock where clasts >2 mm are in contact.',
    descriptionFa: 'سنگ کربناته دانه‌پشتیبان با قطعات اسکلتی یا کربناته درشت‌تر از ۲ میلی‌متر.',
    synonyms: ['Carbonate Rudstone', 'Calcirudite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_rudstone" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="8" cy="6" rx="5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="19" cy="6" rx="5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="31" cy="6" rx="5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="14" cy="18" rx="5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="26" cy="18" rx="5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'packstone',
    nameEn: 'Packstone',
    nameFa: 'پکستون',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Grain-supported carbonate rock containing interstitial lime mud (micrite).',
    descriptionFa: 'سنگ کربناته دانه‌پشتیبان حاوی ماتریکس گل آهکی (میکریت).',
    synonyms: ['Carbonate Packstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_packstone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="6" cy="5" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="13" cy="5" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="26" cy="15" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="33" cy="15" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'grainstone',
    nameEn: 'Grainstone',
    nameFa: 'گرینستون',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Mud-free, grain-supported carbonate rock cemented by sparite.',
    descriptionFa: 'سنگ کربناته دانه‌پشتیبان و فاقد گل آهکی (ته‌نشست محیط پرانرژی).',
    synonyms: ['Carbonate Grainstone', 'Calcarenite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_grainstone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="5" cy="5" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="10" cy="5" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="15" cy="5" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="25" cy="15" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="15" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="35" cy="15" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'wackestone',
    nameEn: 'Wackestone',
    nameFa: 'واکستون',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Mud-supported carbonate rock containing >10% carbonate grains.',
    descriptionFa: 'سنگ کربناته گل‌پشتیبان حاوی بیش از ۱۰ درصد دانه (آلوکم).',
    synonyms: ['Carbonate Wackestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_wackestone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="10" cy="5" r="1.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="30" cy="15" r="1.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'carbonate_mudstone',
    nameEn: 'Mudstone (Carbonate Classification)',
    nameFa: 'مودستون (طبقه‌بندی کربناته)',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#e0f2fe',
    strokeColor: '#0f172a',
    description: 'Dunham mud-supported carbonate rock containing <10% allochem grains (distinct from clastic mudstone).',
    descriptionFa: 'سنگ آهک گل‌پشتیبان در طبقه‌بندی کربناته دانهام با کمتر از ۱۰ درصد دانه (متمایز از گل‌سنگ آواری).',
    synonyms: ['Lime Mudstone', 'Dunham Mudstone', 'آهک مودستون'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_carbonate_mudstone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="10" cy="5" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="27" y1="15" x2="33" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'travertine',
    nameEn: 'Travertine',
    nameFa: 'تراورتن',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#fef3c7',
    strokeColor: '#0f172a',
    description: 'Banded, porous continental spring carbonate with wavy crusts and fenestral vugs.',
    descriptionFa: 'سنگ آهک متخلخل و نواری حاصل از چشمه‌های آب گرم کارستی.',
    synonyms: ['Travertine Limestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_travertine" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,5 Q10,2 20,5 T40,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M0,15 Q10,12 20,15 T40,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="14" cy="10" rx="3" ry="1.3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <ellipse cx="32" cy="10" rx="2.5" ry="1.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'calcareous_tufa',
    nameEn: 'Calcareous Tufa',
    nameFa: 'توف آهکی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#fef9c3',
    strokeColor: '#0f172a',
    description: 'Spongy, highly porous ambient-temperature freshwater carbonate precipitate.',
    descriptionFa: 'رسوب آهکی اسفنجی و بسیار متخلخل آب‌های شیرین (توفا).',
    synonyms: ['Tufa', 'توفا'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_calcareous_tufa" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="36" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="5,3"/>
      <path d="M6,7 C6,3 12,3 12,7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M22,17 C22,13 28,13 28,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="26" cy="5" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="10" cy="15" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'siliceous_limestone',
    nameEn: 'Siliceous Limestone',
    nameFa: 'سنگ آهک سیلیسی',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Limestone with disseminated silica cement/spicules (distinct from nodular cherty limestone).',
    descriptionFa: 'سنگ آهک حاوی سیلیس پراکنده در متن سنگ (متمایز از آهک چرت‌دار گرهکی).',
    synonyms: ['Silicified Limestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_siliceous_limestone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="8,7 10,3 12,7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="28,17 30,13 32,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'bituminous_limestone',
    nameEn: 'Bituminous Limestone',
    nameFa: 'سنگ آهک بیتومینه',
    category: 'carbonate',
    subgroup: 'carbonate',
    subgroupFa: 'سنگ‌های کربناته',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Dark organic/bitumen-impregnated limestone with solid bituminous streaks.',
    descriptionFa: 'سنگ آهک تیره آغشته به مواد قیری و بیتومین.',
    synonyms: ['Asphaltic Limestone', 'Organic Limestone', 'آهک قیری'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_bituminous_limestone" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="10" x2="40" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="40" y1="10" x2="40" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="6" y="4" width="8" height="2.5" rx="1" fill="var(--pat-stroke, #0f172a)"/>
      <rect x="26" y="14" width="8" height="2.5" rx="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },

  // ============================================================================
  // بخش سوم: سنگ‌های تبخیری و شیمیایی (Evaporite & Chemical Rocks) — ۱۵ مورد جدید
  // ============================================================================
  {
    id: 'rock_salt',
    nameEn: 'Rock Salt',
    nameFa: 'سنگ نمک',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f5d0fe',
    strokeColor: '#0f172a',
    description: 'Massive halite rock represented by standard cubic crystal grid.',
    descriptionFa: 'سنگ نمک (هالیت) با الگوی بلورهای مکعبی استاندارد.',
    synonyms: ['Halite Rock', 'هالیت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_rock_salt" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <rect x="3" y="3" width="7" height="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="14" y="14" width="7" height="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="16" y1="6" x2="20" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="4" x2="18" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'gypsum_rock',
    nameEn: 'Gypsum Rock',
    nameFa: 'سنگ ژیپس',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#fae8ff',
    strokeColor: '#0f172a',
    description: 'Evaporitic gypsum rock with herringbone / swallowtail twin crystal motif.',
    descriptionFa: 'سنگ تبخیری ژیپس (سنگ گچ) با الگوی بلورهای زاویه‌دار.',
    synonyms: ['Gypsum', 'سنگ گچ'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_gypsum_rock" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="24" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="6" y1="0" x2="12" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="18" y1="0" x2="24" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="12" y1="10" x2="6" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="24" y1="10" x2="18" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'anhydrite_rock',
    nameEn: 'Anhydrite Rock',
    nameFa: 'سنگ انیدریت',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f3e8ff',
    strokeColor: '#0f172a',
    description: 'Anhydrous calcium sulfate rock with inverted-V / chevron crystal symbols.',
    descriptionFa: 'سنگ تبخیری انیدریت با نمادهای بلوری هشتی (˄).',
    synonyms: ['Anhydrite', 'انیدریت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_anhydrite_rock" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="4,8 8,3 12,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="16,18 20,13 24,18" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'halite_bearing_rock',
    nameEn: 'Halite-Bearing Rock',
    nameFa: 'سنگ هالیت‌دار',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f5d0fe',
    strokeColor: '#0f172a',
    description: 'Sedimentary rock containing scattered halite hopper crystal cubes and casts.',
    descriptionFa: 'سنگ رسوبی حاوی بلورها و قالب‌های مکعبی نمک (هالیت).',
    synonyms: ['Saliferous Rock', 'Halitic Mudstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_halite_bearing_rock" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="32" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="4,2"/>
      <rect x="6" y="2" width="5" height="5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="20" y="12" width="5" height="5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'gypsum_anhydrite_interbeds',
    nameEn: 'Gypsum-Anhydrite Interbeds',
    nameFa: 'تناوب ژیپس و انیدریت',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f5d0fe',
    strokeColor: '#0f172a',
    description: 'Alternating layers of gypsum and anhydrite.',
    descriptionFa: 'تناوب لایه‌های سنگی ژیپس و انیدریت.',
    synonyms: ['Interbedded Gypsum and Anhydrite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_gypsum_anhydrite_interbeds" width="32" height="24" patternUnits="userSpaceOnUse">
      <rect width="32" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="32" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="24" x2="32" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="8" y1="0" x2="14" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="22" y1="0" x2="28" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="6,20 10,15 14,20" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="20,20 24,15 28,20" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'banded_gypsum',
    nameEn: 'Banded Gypsum',
    nameFa: 'ژیپس نواری',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#fae8ff',
    strokeColor: '#0f172a',
    description: 'Rhythmically banded / laminated evaporitic gypsum.',
    descriptionFa: 'ژیپس لایه‌لایه و نواری.',
    synonyms: ['Laminated Gypsum'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_banded_gypsum" width="28" height="16" patternUnits="userSpaceOnUse">
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="28" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="16" x2="28" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="6" y1="0" x2="10" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="0" x2="22" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="12" y1="8" x2="8" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="24" y1="8" x2="20" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'banded_anhydrite',
    nameEn: 'Banded Anhydrite',
    nameFa: 'انیدریت نواری',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f3e8ff',
    strokeColor: '#0f172a',
    description: 'Banded and chicken-wire / laminated anhydrite.',
    descriptionFa: 'انیدریت دارای ساختار نواری و لایه‌ای.',
    synonyms: ['Laminated Anhydrite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_banded_anhydrite" width="28" height="16" patternUnits="userSpaceOnUse">
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="28" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="16" x2="28" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="5,6 8,2 11,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="17,6 20,2 23,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="11,14 14,10 17,14" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'chert',
    nameEn: 'Chert',
    nameFa: 'چرت',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Cryptocrystalline siliceous rock represented by standard dark/light triangles and lenses.',
    descriptionFa: 'سنگ سیلیسی نهان‌بلور با نماد مثلث‌ها و عدسی‌های چرتی استاندارد.',
    synonyms: ['Bedded Chert', 'Radiolarite', 'سنگ چرت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_chert" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,8 8,2 12,8" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="18,18 22,12 26,18" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="14" y1="5" x2="26" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="2" y1="15" x2="14" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'flint',
    nameEn: 'Flint',
    nameFa: 'فلینت',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Nodular dark microcrystalline silica typically occurring in chalk or marly limestone.',
    descriptionFa: 'سیلیس نهان‌بلور تیره و گرهکی (سنگ چخماق).',
    synonyms: ['Chert Nodule Rock', 'سنگ چخماق'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_flint" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="10" cy="6" rx="6" ry="3" fill="var(--pat-stroke, #0f172a)"/>
      <ellipse cx="24" cy="15" rx="6" ry="3" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'siliceous_rock',
    nameEn: 'Siliceous Rock',
    nameFa: 'سنگ سیلیسی',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Chemical/biogenic siliceous sedimentary rock (siliceous ooze/porcelanite/novaculite).',
    descriptionFa: 'سنگ رسوبی شیمیایی یا زیست‌شیمیایی غنی از سیلیس.',
    synonyms: ['Porcelanite', 'Siliceous Lutite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_siliceous_rock" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,8 8,3 12,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="18,17 22,12 26,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="20" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="8" cy="15" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'phosphorite',
    nameEn: 'Phosphorite',
    nameFa: 'فسفریت',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Phosphate-rich sedimentary rock containing peloids, nodules, and bone/P symbols.',
    descriptionFa: 'سنگ رسوبی شیمیایی غنی از فسفات (دارای گرهک‌ها و پلوئیدهای فسفاتی).',
    synonyms: ['Phosphate Rock', 'سنگ فسفات'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_phosphorite" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="32" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <ellipse cx="9" cy="5" rx="3.5" ry="2" fill="var(--pat-stroke, #0f172a)"/>
      <ellipse cx="23" cy="15" rx="3.5" ry="2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="22" cy="5" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="10" cy="15" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'ironstone',
    nameEn: 'Ironstone',
    nameFa: 'آهن‌سنگ',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#fca5a5',
    strokeColor: '#0f172a',
    description: 'Iron-rich sedimentary rock (>15% Fe) with cross-hatched ferruginous bands.',
    descriptionFa: 'سنگ رسوبی غنی از آهن (بیش از ۱۵ درصد آهن).',
    synonyms: ['Ferruginous Rock', 'سنگ آهن رسوبی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_ironstone" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="24" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="0" y1="20" x2="24" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="4" y1="2" x2="8" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="8" y1="2" x2="4" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="16" y1="12" x2="20" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="12" x2="16" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'oolitic_ironstone',
    nameEn: 'Oolitic Ironstone',
    nameFa: 'آهن‌سنگ اُولیتی',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f87171',
    strokeColor: '#0f172a',
    description: 'Ironstone composed of hematitic/chamositic concentric ooids.',
    descriptionFa: 'آهن‌سنگ متشکل از اُولیت‌های هماتیتی یا شاموزیتی.',
    synonyms: ['Ferruginous Oolite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_oolitic_ironstone" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="28" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="8" cy="5" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="5" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="15" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="20" cy="15" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'banded_iron_formation',
    nameEn: 'Banded Iron Formation',
    nameFa: 'سازند آهن نواری',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#ef4444',
    strokeColor: '#0f172a',
    description: 'Alternating thin bands of dark iron oxides (magnetite/hematite) and chert.',
    descriptionFa: 'تناوب نوارهای نازک اکسید آهن و لایه‌های چرت (BIF).',
    synonyms: ['BIF', 'آهن نواری'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_banded_iron_formation" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="32" height="4" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="6,10 9,6 12,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="20,10 23,6 26,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="0" y="12" width="32" height="2.5" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'siliceous_sinter',
    nameEn: 'Siliceous Sinter',
    nameFa: 'زینتر سیلیسی',
    category: 'evaporite',
    subgroup: 'evaporite_chemical',
    subgroupFa: 'سنگ‌های تبخیری و شیمیایی',
    defaultColor: '#f1f5f9',
    strokeColor: '#0f172a',
    description: 'Banded porous opaline silica deposited around hot springs and geysers (geyserite).',
    descriptionFa: 'رسوب سیلیسی متخلخل و نواری حاصل از چشمه‌های آب گرم و آبفشان‌ها (گیزریت).',
    synonyms: ['Geyserite', 'گیزریت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_siliceous_sinter" width="36" height="18" patternUnits="userSpaceOnUse">
      <rect width="36" height="18" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,5 Q9,2 18,5 T36,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M0,14 Q9,11 18,14 T36,14" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="10,11 12,7 14,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <polygon points="26,11 28,7 30,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },

  // ============================================================================
  // بخش چهارم: زغال‌سنگ و سنگ‌های غنی از مواد آلی (Coal & Organic-Rich Rocks) — ۱۰ مورد جدید
  // ============================================================================
  {
    id: 'coal',
    nameEn: 'Coal',
    nameFa: 'زغال‌سنگ',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#334155',
    strokeColor: '#0f172a',
    description: 'Standard black/cross-hatched coal seam with cleat joints.',
    descriptionFa: 'لایه زغال‌سنگ استاندارد با بلوک‌های تیره و درزه‌های عمودی.',
    synonyms: ['Coal Seam', 'لایه زغال‌سنگ'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_coal" width="24" height="16" patternUnits="userSpaceOnUse">
      <rect width="24" height="16" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="11" height="7" fill="var(--pat-stroke, #0f172a)"/>
      <rect x="12" y="8" width="11" height="7" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="0" y1="8" x2="24" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="16" x2="24" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'lignite',
    nameEn: 'Lignite',
    nameFa: 'لیگنیت',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#78350f',
    strokeColor: '#0f172a',
    description: 'Low-rank brown coal containing recognizable woody plant fragments and horizontal bands.',
    descriptionFa: 'زغال‌سنگ قهوه‌ای با درجه بلوغ پایین و بقایای چوبی مشخص.',
    synonyms: ['Brown Coal', 'زغال‌سنگ قهوه‌ای'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_lignite" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="2" width="32" height="3" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="4" y1="9" x2="16" y2="9" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="8" y1="9" x2="11" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="20" y1="10" x2="30" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <rect x="0" y="13" width="32" height="2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'sub_bituminous_coal',
    nameEn: 'Sub-bituminous Coal',
    nameFa: 'زغال‌سنگ نیمه‌بیتومینه',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#475569',
    strokeColor: '#0f172a',
    description: 'Intermediate-rank coal between lignite and bituminous coal with banded vitrain/clarain layers.',
    descriptionFa: 'زغال‌سنگ حد واسط لیگنیت و زغال‌سنگ بیتومینه.',
    synonyms: ['Subbituminous Coal'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sub_bituminous_coal" width="28" height="16" patternUnits="userSpaceOnUse">
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="28" height="4" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="0" y1="8" x2="28" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2" stroke-dasharray="6,3"/>
      <rect x="0" y="11" width="28" height="3" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'bituminous_coal',
    nameEn: 'Bituminous Coal',
    nameFa: 'زغال‌سنگ بیتومینه',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#334155',
    strokeColor: '#0f172a',
    description: 'Dense banded humic coal with well-developed orthogonal cleat fractures.',
    descriptionFa: 'زغال‌سنگ بیتومینه نواری با سیستم درزه‌های متعامد.',
    synonyms: ['Humic Bituminous Coal'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_bituminous_coal" width="24" height="16" patternUnits="userSpaceOnUse">
      <rect width="24" height="16" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="24" height="5" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="6" y1="5" x2="6" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="18" y1="5" x2="18" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <rect x="0" y="11" width="24" height="5" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'anthracite',
    nameEn: 'Anthracite',
    nameFa: 'آنتراسیت',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#1e293b',
    strokeColor: '#0f172a',
    description: 'High-rank, hard,glossy metamorphosed coal with conchoidal/diagonal fracture lines.',
    descriptionFa: 'زغال‌سنگ با بالاترین درجه تکامل و شکستگی صدفی و مورب.',
    synonyms: ['Hard Coal', 'Anthracite Coal'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_anthracite" width="24" height="16" patternUnits="userSpaceOnUse">
      <rect width="24" height="16" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="24" height="6" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="4" y1="6" x2="10" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="16" y1="6" x2="22" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <rect x="0" y="11" width="24" height="3" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'carbonaceous_shale',
    nameEn: 'Carbonaceous Shale',
    nameFa: 'شیل کربن‌دار',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Fissile shale rich in coaly plant debris and carbonaceous coaly laminae.',
    descriptionFa: 'شیل ورقه‌ای حاوی بقایای گیاهی زغالی و رگه‌های کربنی.',
    synonyms: ['Coaly Shale', 'شیل زغالی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_carbonaceous_shale" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="3" x2="32" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <rect x="4" y="6" width="12" height="2.2" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="20" y1="7" x2="30" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="0" y1="11" x2="32" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <rect x="16" y="13" width="12" height="2.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'organic_rich_mudstone',
    nameEn: 'Organic-Rich Mudstone',
    nameFa: 'گل‌سنگ غنی از مواد آلی',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Non-fissile dark mudstone containing abundant organic matter and kerogen.',
    descriptionFa: 'گل‌سنگ تیره و بدون تورق، غنی از مواد آلی و کروژن.',
    synonyms: ['Carbonaceous Mudstone', 'Black Mudstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_organic_rich_mudstone" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <path d="M4,5 Q10,3 16,5 Q10,7 4,5 Z" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="20" y1="5" x2="30" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="25" y1="2" x2="25" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <path d="M16,13 Q22,11 28,13 Q22,15 16,13 Z" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="4" y1="13" x2="12" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'oil_shale',
    nameEn: 'Oil Shale',
    nameFa: 'شیل نفتی',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#475569',
    strokeColor: '#0f172a',
    description: 'Kerogen-rich fine-grained sedimentary rock with wavy bituminous laminae.',
    descriptionFa: 'سنگ رسوبی ریزدانه غنی از کروژن (شیل نفتی) با لامیناسیون مواج آلی.',
    synonyms: ['Kerogen Shale', 'کروژن شیل'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_oil_shale" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,4 Q8,1 16,4 T32,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="2" y1="8" x2="14" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="18" y1="8" x2="30" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <path d="M0,12 Q8,9 16,12 T32,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
    </pattern>`
  },
  {
    id: 'peat',
    nameEn: 'Peat',
    nameFa: 'پیت',
    category: 'unconsolidated',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#a16207',
    strokeColor: '#0f172a',
    description: 'Unconsolidated accumulation of partially decayed plant material and rootlets (distinct from consolidated coal).',
    descriptionFa: 'انباشت سست و تحکیم‌نیافته بقایای گیاهی و الیاف آلی (تورب / نهشته پیت).',
    synonyms: ['Peat Deposit', 'نهشته پیت', 'تورب'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_peat" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="3" y1="6" x2="13" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M8,6 L8,11 L6,14 M8,10 L10,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="19" y1="12" x2="29" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M24,12 L24,17 L22,19 M24,15 L26,18" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="18" y1="4" x2="26" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="2,2"/>
    </pattern>`
  },
  {
    id: 'coal_clay_interbeds',
    nameEn: 'Coal-Clay Interbeds',
    nameFa: 'تناوب زغال‌سنگ و رس‌سنگ',
    category: 'clastic',
    subgroup: 'coal_organic',
    subgroupFa: 'زغال‌سنگ و سنگ‌های غنی از مواد آلی',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Alternating thin seams of black coal and underclay / claystone.',
    descriptionFa: 'تناوب لایه‌های زغال‌سنگ و رس‌سنگ.',
    synonyms: ['Interbedded Coal and Claystone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_coal_clay_interbeds" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="32" height="6" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="2" y1="11" x2="12" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="18" y1="11" x2="28" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="8" y1="16" x2="24" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },

  // ============================================================================
  // بخش پنجم: رسوبات سست و آبرفتی (Unconsolidated & Alluvial Sediments) — ۲۹ مورد جدید
  // ============================================================================
  {
    id: 'gravel_deposit',
    nameEn: 'Gravel',
    nameFa: 'شن درشت و قلوه‌سنگ سست',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef9c3',
    strokeColor: '#0f172a',
    description: 'Unconsolidated gravel deposit with open rounded clasts and loose matrix.',
    descriptionFa: 'رسوبات گراول و شن درشت سست و تحکیم‌نیافته.',
    synonyms: ['Unconsolidated Gravel', 'گراول سست'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_gravel_deposit" width="32" height="24" patternUnits="userSpaceOnUse">
      <rect width="32" height="24" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="8" cy="8" r="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="4,1.5"/>
      <ellipse cx="22" cy="9" rx="5" ry="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="15" cy="18" r="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="27" cy="19" r="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'pebble_gravel',
    nameEn: 'Pebble Gravel',
    nameFa: 'رسوبات قلوه‌سنگی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef9c3',
    strokeColor: '#0f172a',
    description: 'Unconsolidated pebble-sized (4–64 mm) rounded gravel.',
    descriptionFa: 'رسوبات سست متشکل از قلوه‌سنگ‌های گردشده (۴ تا ۶۴ میلی‌متر).',
    synonyms: ['Pebble Deposit'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pebble_gravel" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="7" cy="6" rx="4" ry="2.6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="20" cy="6" rx="4" ry="2.6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="14" cy="15" rx="4" ry="2.6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'cobble_gravel',
    nameEn: 'Cobble Gravel',
    nameFa: 'رسوبات دارای قطعات درشت‌تر',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fde68a',
    strokeColor: '#0f172a',
    description: 'Unconsolidated coarse cobble-dominated gravel (64–256 mm).',
    descriptionFa: 'رسوبات سست حاوی قلوه‌سنگ‌های درشت (کابل: ۶۴ تا ۲۵۶ میلی‌متر).',
    synonyms: ['Cobble Deposit'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_cobble_gravel" width="36" height="26" patternUnits="userSpaceOnUse">
      <rect width="36" height="26" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="10" cy="9" rx="6.5" ry="4.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="26" cy="17" rx="6.5" ry="4.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="26" cy="6" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="10" cy="20" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'boulder_deposit',
    nameEn: 'Boulder Deposit',
    nameFa: 'رسوبات تخته‌سنگی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fcd34d',
    strokeColor: '#0f172a',
    description: 'Very coarse unconsolidated boulder deposit (>256 mm clasts).',
    descriptionFa: 'نهشته‌های بسیار درشت‌دانه در حد تخته‌سنگ (بولدر: بزرگ‌تر از ۲۵۶ میلی‌متر).',
    synonyms: ['Boulder Gravel'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_boulder_deposit" width="40" height="32" patternUnits="userSpaceOnUse">
      <rect width="40" height="32" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="14" cy="14" rx="9" ry="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <ellipse cx="31" cy="23" rx="6" ry="4.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="31" cy="8" r="2.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="8" cy="26" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'unconsolidated_sand',
    nameEn: 'Sand',
    nameFa: 'ماسه',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef9c3',
    strokeColor: '#0f172a',
    description: 'Loose unconsolidated sand grains (distinct from lithified sandstone).',
    descriptionFa: 'ماسه سست و تحکیم‌نیافته (متمایز از ماسه‌سنگ تحکیم‌یافته).',
    synonyms: ['Loose Sand', 'ماسه سست'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_unconsolidated_sand" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="4" cy="5" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="12" cy="3" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="6" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="8" cy="13" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="16" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'unconsolidated_silt',
    nameEn: 'Silt',
    nameFa: 'سیلت',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#f8fafc',
    strokeColor: '#0f172a',
    description: 'Unconsolidated silt sediment with fine short dotted dashes.',
    descriptionFa: 'رسوب سست سیلت (لای) تحکیم‌نیافته.',
    synonyms: ['Loose Silt', 'لای سست'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_unconsolidated_silt" width="28" height="16" patternUnits="userSpaceOnUse">
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="3" y1="5" x2="7" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <circle cx="11" cy="5" r="0.7" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="17" y1="12" x2="21" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <circle cx="25" cy="12" r="0.7" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'unconsolidated_clay',
    nameEn: 'Clay',
    nameFa: 'رس',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#f1f5f9',
    strokeColor: '#0f172a',
    description: 'Unconsolidated plastic clay sediment (distinct from indurated claystone).',
    descriptionFa: 'رس سست و تحکیم‌نیافته (متمایز از رس‌سنگ).',
    synonyms: ['Soft Clay', 'رس سست'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_unconsolidated_clay" width="28" height="16" patternUnits="userSpaceOnUse">
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="3" y1="5" x2="11" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8" stroke-dasharray="2,2"/>
      <line x1="16" y1="12" x2="24" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8" stroke-dasharray="2,2"/>
    </pattern>`
  },
  {
    id: 'unconsolidated_mud',
    nameEn: 'Mud',
    nameFa: 'گل',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Unconsolidated wet mixture of silt and clay (distinct from lithified mudstone).',
    descriptionFa: 'گل سست و تحکیم‌نیافته (مخلوط آب، سیلت و رس — متمایز از گل‌سنگ).',
    synonyms: ['Soft Mud', 'گل سست'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_unconsolidated_mud" width="28" height="16" patternUnits="userSpaceOnUse">
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <path d="M3,5 Q7,3 11,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="20" cy="5" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
      <path d="M15,12 Q19,10 23,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="7" cy="12" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'alluvium',
    nameEn: 'Alluvium',
    nameFa: 'آبرفت',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef3c7',
    strokeColor: '#0f172a',
    description: 'Fluvial unconsolidated sand, gravel, and silt deposited by rivers.',
    descriptionFa: 'نهشته‌های آبرفتی سست شامل شن، ماسه و سیلت رودخانه‌ای.',
    synonyms: ['Alluvial Deposit', 'نهشته آبرفتی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_alluvium" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="8" cy="7" rx="3.5" ry="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="18" cy="6" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="26" cy="8" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <path d="M4,15 Q12,12 20,15 T34,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'colluvium',
    nameEn: 'Colluvium',
    nameFa: 'کولویوم',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fed7aa',
    strokeColor: '#0f172a',
    description: 'Unsorted slope-wash and gravity-transported angular fragments at hillslope bases.',
    descriptionFa: 'رسوبات واریزه‌ای و دامنه‌ای بدون جورشدگی با قطعات زاویه‌دار.',
    synonyms: ['Slope Deposit', 'واریزه دامنه‌ای'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_colluvium" width="32" height="22" patternUnits="userSpaceOnUse">
      <rect width="32" height="22" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="5,10 10,4 13,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="20,18 25,12 29,18" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="22" cy="6" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="6" y1="16" x2="14" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'alluvial_fan_deposits',
    nameEn: 'Alluvial Fan Deposits',
    nameFa: 'رسوبات مخروط‌افکنه',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fde68a',
    strokeColor: '#0f172a',
    description: 'Poorly sorted gravel, cobbles, and sand wedges typical of alluvial fans.',
    descriptionFa: 'رسوبات مخروط‌افکنه‌ای شامل قلوه‌سنگ، گراول و ماسه با جورشدگی ضعیف.',
    synonyms: ['Fanglomerate (Unconsolidated)'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_alluvial_fan_deposits" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="20" x2="36" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="4,2"/>
      <ellipse cx="9" cy="8" rx="4.5" ry="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="22,10 27,5 30,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="16" cy="18" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="28" cy="19" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'river_channel_deposits',
    nameEn: 'River Channel Deposits',
    nameFa: 'رسوبات کانال رودخانه',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Trough-cross-bedded sand and basal lag gravel of fluvial channels.',
    descriptionFa: 'رسوبات کانال رودخانه‌ای با قاعده قلوه‌سنگی و ماسه.',
    synonyms: ['Fluvial Channel Deposit'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_river_channel_deposits" width="36" height="22" patternUnits="userSpaceOnUse">
      <rect width="36" height="22" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,14 Q18,22 34,14" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="14" cy="15" rx="2.5" ry="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="22" cy="15" rx="2.5" ry="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="10" cy="7" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="26" cy="7" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'floodplain_deposits',
    nameEn: 'Floodplain Deposits',
    nameFa: 'رسوبات دشت سیلابی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Fine overbank silt and clay with rootlet traces and desiccation features.',
    descriptionFa: 'رسوبات ریزدانه دشت سیلابی (سیلت و رس سرریز طغیان همراه با آثار ریشه).',
    synonyms: ['Overbank Deposits'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_floodplain_deposits" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="2" y1="5" x2="14" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="18" y1="5" x2="30" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <path d="M12,7 L12,15 L10,18 M12,13 L14,16" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="20" y1="14" x2="28" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'lacustrine_deposits',
    nameEn: 'Lacustrine Deposits',
    nameFa: 'رسوبات دریاچه‌ای',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#e0f2fe',
    strokeColor: '#0f172a',
    description: 'Finely laminated varve-like lake muds and silts.',
    descriptionFa: 'رسوبات ریزدانه و لامینه‌ای محیط‌های دریاچه‌ای.',
    synonyms: ['Lake Sediments'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_lacustrine_deposits" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="4" x2="32" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <path d="M6,8 Q10,6 14,8 T22,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="0" y1="12" x2="32" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },
  {
    id: 'marine_sediments',
    nameEn: 'Marine Sediments',
    nameFa: 'رسوبات دریایی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Unconsolidated marine mud and sand with wave ripples and shell fragments.',
    descriptionFa: 'رسوبات سست دریایی شامل گل، ماسه و بقایای صدف.',
    synonyms: ['Seafloor Sediments'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_marine_sediments" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,7 Q8,3 14,7 T26,7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M18,16 A4,4 0 0,1 26,16" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'coastal_deposits',
    nameEn: 'Coastal Deposits',
    nameFa: 'رسوبات ساحلی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Littoral sand, pebbles, and wave-rippled nearshore deposits.',
    descriptionFa: 'رسوبات ساحلی متشکل از ماسه، قلوه‌سنگ‌های ساحلی و موج‌نقش.',
    synonyms: ['Littoral Deposits'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_coastal_deposits" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,10 Q9,6 18,10 T36,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="8" cy="4" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="4" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <ellipse cx="16" cy="15" rx="3" ry="1.6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'beach_sand',
    nameEn: 'Beach Sand',
    nameFa: 'ماسه ساحلی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef9c3',
    strokeColor: '#0f172a',
    description: 'Well-sorted swash-laminated beach sand with low-angle planar laminae.',
    descriptionFa: 'ماسه ساحلی بسیار خوب‌جوریده با لایه‌بندی کم‌زاویه.',
    synonyms: ['Shoreface Sand'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_beach_sand" width="32" height="18" patternUnits="userSpaceOnUse">
      <rect width="32" height="18" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="32" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="16" x2="32" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <circle cx="8" cy="11" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="22" cy="9" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'aeolian_sand',
    nameEn: 'Aeolian Sand',
    nameFa: 'ماسه بادی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fde047',
    strokeColor: '#0f172a',
    description: 'Dune sand with high-angle sweeping aeolian cross-strata.',
    descriptionFa: 'ماسه بادی تپه‌های شنی با طبقه‌بندی مورب زاویه‌بلند.',
    synonyms: ['Dune Sand', 'Eolian Sand', 'ماسه تپه‌های شنی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_aeolian_sand" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,18 Q12,14 22,2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M10,18 Q22,14 32,2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="6" cy="7" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="14" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'loess',
    nameEn: 'Loess',
    nameFa: 'لُس',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fef3c7',
    strokeColor: '#0f172a',
    description: 'Wind-blown homogeneous silt deposit with vertical rootlet tubules / cleavage.',
    descriptionFa: 'نهشته سیلتی بادی همگن (لُس) با مجاری قائم ریشه.',
    synonyms: ['Aeolian Silt', 'نهشته لسی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_loess" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="7" y1="3" x2="7" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="21" y1="10" x2="21" y2="17" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="14" cy="6" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="14" cy="14" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'glacial_till',
    nameEn: 'Glacial Till',
    nameFa: 'تیل یخچالی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Unconsolidated, unsorted glacial drift with angular clasts in fine matrix (distinct from lithified tillite).',
    descriptionFa: 'رسوب یخچالی سست و بدون جورشدگی (متمایز از تیلیت سنگ‌شده).',
    synonyms: ['Unconsolidated Till', 'Boulder Clay'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_glacial_till" width="32" height="24" patternUnits="userSpaceOnUse">
      <rect width="32" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="5,10 11,4 13,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="3,1"/>
      <polygon points="19,20 25,14 28,21" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="22" cy="7" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="9" cy="18" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'glaciofluvial_deposits',
    nameEn: 'Glaciofluvial Deposits',
    nameFa: 'رسوبات یخچالی ـ رودخانه‌ای',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#e0f2fe',
    strokeColor: '#0f172a',
    description: 'Stratified outwash sand and gravel deposited by glacial meltwater streams.',
    descriptionFa: 'رسوبات لایه‌بندی‌شده ماسه و گراول حاصل از آب‌های ذوب یخچالی.',
    synonyms: ['Outwash Deposits'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_glaciofluvial_deposits" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="36" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8" stroke-dasharray="5,2"/>
      <ellipse cx="9" cy="5" rx="3.2" ry="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="22" cy="5" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="14" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <ellipse cx="26" cy="15" rx="3.2" ry="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'glaciolacustrine_deposits',
    nameEn: 'Glaciolacustrine Deposits',
    nameFa: 'رسوبات یخچالی ـ دریاچه‌ای',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#dbeafe',
    strokeColor: '#0f172a',
    description: 'Varved glacial lake clay/silt containing isolated ice-rafted dropstones.',
    descriptionFa: 'رسوبات واروی (فصلی) دریاچه‌های یخچالی همراه با قطعات دراپ‌استون.',
    synonyms: ['Glacial Varves'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_glaciolacustrine_deposits" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="6" x2="36" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="14" x2="36" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <polygon points="15,12 19,7 22,13" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'talus_deposits',
    nameEn: 'Talus Deposits',
    nameFa: 'رسوبات پای دامنه',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#e7e5e4',
    strokeColor: '#0f172a',
    description: 'Coarse angular rockfall blocks accumulated at cliff bases.',
    descriptionFa: 'قطعات سنگی درشت و زاویه‌دار انباشته‌شده در پای پرتگاه‌ها (تالوس).',
    synonyms: ['Talus Cone Deposit', 'واریزه پای دامنه'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_talus_deposits" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,12 11,3 17,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="20,10 28,4 33,12 24,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="12,22 18,14 26,21" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'scree_deposits',
    nameEn: 'Scree Deposits',
    nameFa: 'رسوبات سنگریزه‌ای دامنه',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#d6d3d1',
    strokeColor: '#0f172a',
    description: 'Loose small angular rock fragments mantling mountain slopes.',
    descriptionFa: 'خرده‌سنگ‌های ریز و زاویه‌دار سست در سطح دامنه‌های کوهستانی.',
    synonyms: ['Slope Scree'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_scree_deposits" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,8 7,4 10,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="16,8 19,4 22,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="10,17 13,13 16,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="22,17 25,13 27,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'volcaniclastic_sediments',
    nameEn: 'Volcaniclastic Sediments',
    nameFa: 'رسوبات آتشفشانی ـ آواری',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fecdd3',
    strokeColor: '#0f172a',
    description: 'Reworked volcaniclastic sand, ash, and volcanic clasts.',
    descriptionFa: 'رسوبات سست حاصل از فرسایش و حمل مجدد مواد آتشفشانی (ولکانیکلاستیک).',
    synonyms: ['Epiclastic Volcanic Sediment'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_volcaniclastic_sediments" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="5,5 8,9 11,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="20" cy="7" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <polyline points="19,13 22,17 25,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="9" cy="15" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'pyroclastic_deposits',
    nameEn: 'Pyroclastic Deposits',
    nameFa: 'نهشته‌های پیروکلاستیک',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Unconsolidated tephra, ash, pumice, and pyroclastic fall/flow deposits.',
    descriptionFa: 'نهشته‌های آذرآواری سست شامل خاکستر، تفرا و قطعات پرتابی آتشفشان.',
    synonyms: ['Tephra Deposits', 'نهشته آذرآواری'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pyroclastic_deposits" width="32" height="22" patternUnits="userSpaceOnUse">
      <rect width="32" height="22" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="5,9 9,3 12,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="20,5 23,9 26,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="12" cy="16" r="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="2,1"/>
      <circle cx="24" cy="16" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'debris_flow_deposits',
    nameEn: 'Debris-Flow Deposits',
    nameFa: 'رسوبات جریان واریزه‌ای',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#fed7aa',
    strokeColor: '#0f172a',
    description: 'Matrix-supported chaotic mixture of mud, sand, and floating coarse clasts.',
    descriptionFa: 'رسوبات جریان واریزه‌ای (دبری‌فلو) شامل قطعات درشت شناور در زمینه گلی.',
    synonyms: ['Debrite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_debris_flow_deposits" width="36" height="22" patternUnits="userSpaceOnUse">
      <rect width="36" height="22" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,11 Q10,7 18,11 T34,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <polygon points="7,7 12,3 14,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="25" cy="16" rx="4" ry="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'mass_transport_deposits',
    nameEn: 'Mass-Transport Deposits',
    nameFa: 'رسوبات انتقال توده‌ای',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Slump-folded and contorted mass-transport complex (MTD) sediments.',
    descriptionFa: 'رسوبات انتقال توده‌ای (اسلامپ و لغزش زیرآبی با لایه‌بندی پیچ‌خورده).',
    synonyms: ['MTD', 'Slump Deposits'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_mass_transport_deposits" width="36" height="22" patternUnits="userSpaceOnUse">
      <rect width="36" height="22" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,8 C10,1 14,15 22,8 C28,2 32,14 35,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M4,17 C12,10 18,22 28,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'shell_bed',
    nameEn: 'Shell Bed',
    nameFa: 'لایه صدفی',
    category: 'unconsolidated',
    subgroup: 'unconsolidated_sediment',
    subgroupFa: 'رسوبات سست و آبرفتی',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Dense accumulation of whole and fragmented shells (coquina / unconsolidated shell bed).',
    descriptionFa: 'تجمع متراکم صدف‌های فسیلی و امروزی (لایه صدفی / کوکینا).',
    synonyms: ['Coquina Bed', 'کوکینا'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_shell_bed" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M3,8 A5,5 0 0,1 13,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M17,8 A5,5 0 0,1 27,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M10,17 A5,5 0 0,1 20,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  }
]);

