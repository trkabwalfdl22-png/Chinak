import { LithologyPattern } from '../types/stratigraphy';
import { normalizeExpandedPatterns } from './patternNormalizer';

/**
 * بخش‌های ششم تا نهم کتابخانه توسعه‌یافته سنگ‌شناسی:
 * ۶. سنگ‌های آذرین درونی (۱۵ مورد جدید)
 * ۷. سنگ‌های آتشفشانی و آذرآواری (۲۰ مورد جدید)
 * ۸. سنگ‌های دگرگونی (۲۰ مورد جدید)
 * ۹. تناوب‌ها و سنگ‌های ترکیبی (۱۱ مورد جدید؛ مورد اول این بخش با مورد ۲۰ بخش اول یکسان بود و ادغام شد)
 */
export const EXPANDED_PATTERNS_PART2: LithologyPattern[] = normalizeExpandedPatterns([
  // ============================================================================
  // بخش ششم: سنگ‌های آذرین درونی (Plutonic / Intrusive Igneous Rocks) — ۱۵ مورد جدید
  // ============================================================================
  {
    id: 'granite',
    nameEn: 'Granite',
    nameFa: 'گرانیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#fecdd3',
    strokeColor: '#0f172a',
    description: 'Felsic plutonic igneous rock represented by standard uniform plus (+) symbols.',
    descriptionFa: 'سنگ آذرین درونی اسیدی (فلسیک) با نماد استاندارد علامت جمع (+).',
    synonyms: ['Granitic Rock', 'سنگ گرانیت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_granite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M6,3 L6,9 M3,6 L9,6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M18,15 L18,21 M15,18 L21,18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'granodiorite',
    nameEn: 'Granodiorite',
    nameFa: 'گرانودیوریت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Intermediate-felsic plutonic rock with plus (+) and diagonal cross (×) symbols.',
    descriptionFa: 'سنگ آذرین درونی حد واسط گرانیت و دیوریت.',
    synonyms: ['Granodioritic Intrusive'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_granodiorite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M6,3 L6,9 M3,6 L9,6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M15,15 L21,21 M21,15 L15,21" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'diorite',
    nameEn: 'Diorite',
    nameFa: 'دیوریت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#f9a8d4',
    strokeColor: '#0f172a',
    description: 'Intermediate plutonic rock composed of plagioclase and hornblende (salt-and-pepper texture).',
    descriptionFa: 'سنگ آذرین درونی حد واسط متشکل از پلاژیوکلاز و آمفیبول.',
    synonyms: ['Dioritic Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_diorite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M4,4 L10,10 M10,4 L4,10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M16,16 L22,22 M22,16 L16,22" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="18" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="6" cy="18" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'gabbro',
    nameEn: 'Gabbro',
    nameFa: 'گابرو',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Mafic coarse-grained plutonic rock with bold interlocking L/chevron crystal laths.',
    descriptionFa: 'سنگ آذرین درونی مافیک (بازیک) درشت‌بلور متشکل از پلاژیوکلاز کلسیک و پیروکسن.',
    synonyms: ['Gabbroic Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_gabbro" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="4,4 4,10 10,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <polyline points="20,14 14,14 14,20" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="15" y1="4" x2="20" y2="9" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
    </pattern>`
  },
  {
    id: 'syenite',
    nameEn: 'Syenite',
    nameFa: 'سینیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#fbcfe8',
    strokeColor: '#0f172a',
    description: 'Alkali-feldspar-rich plutonic rock with low quartz content.',
    descriptionFa: 'سنگ آذرین درونی غنی از فلدسپات قلیایی و فقیر از کوارتز.',
    synonyms: ['Alkali Syenite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_syenite" width="28" height="24" patternUnits="userSpaceOnUse">
      <rect width="28" height="24" fill="var(--pat-bg, #ffffff)"/>
      <rect x="3" y="4" width="8" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M20,3 L20,9 M17,6 L23,6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="15" y="15" width="8" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M7,14 L7,20 M4,17 L10,17" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'monzonite',
    nameEn: 'Monzonite',
    nameFa: 'مونزونیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#f9a8d4',
    strokeColor: '#0f172a',
    description: 'Intermediate plutonic rock with subequal alkali feldspar and plagioclase.',
    descriptionFa: 'سنگ آذرین درونی حد واسط دارای مقادیر تقریباً برابر پلاژیوکلاز و فلدسپات قلیایی.',
    synonyms: ['Quartz Monzonite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_monzonite" width="28" height="24" patternUnits="userSpaceOnUse">
      <rect width="28" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M6,3 L6,9 M3,6 L9,6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="16" y="4" width="7" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M17,15 L23,21 M23,15 L17,21" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="4" y="15" width="7" height="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'tonalite',
    nameEn: 'Tonalite',
    nameFa: 'تونالیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#fed7aa',
    strokeColor: '#0f172a',
    description: 'Plagioclase-quartz plutonic rock (>20% quartz, minimal alkali feldspar).',
    descriptionFa: 'سنگ آذرین درونی غنی از پلاژیوکلاز و کوارتز.',
    synonyms: ['Trondhjemite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_tonalite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M6,3 L6,9 M3,6 L9,6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="18" cy="6" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M18,15 L18,21 M15,18 L21,18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="6" cy="18" r="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'peridotite',
    nameEn: 'Peridotite',
    nameFa: 'پریدوتیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#bbf7d0',
    strokeColor: '#0f172a',
    description: 'Coarse-grained ultramafic mantle rock rich in olivine and pyroxene.',
    descriptionFa: 'سنگ آذرین درونی اولترامافیک غنی از الیوین و پیروکسن.',
    synonyms: ['Lherzolite', 'Harzburgite', 'اولترامافیک پریدوتیتی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_peridotite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="6,2 10,6 6,10 2,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polygon points="18,14 22,18 18,22 14,18" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="18" cy="6" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="6" cy="18" r="1.4" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'dunite',
    nameEn: 'Dunite',
    nameFa: 'دونیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#86efac',
    strokeColor: '#0f172a',
    description: 'Ultramafic plutonic rock composed of >90% equigranular olivine.',
    descriptionFa: 'سنگ آذرین درونی اولترامافیک متشکل از بیش از ۹۰ درصد کانی الیوین.',
    synonyms: ['Olivinite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_dunite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="6,2 11,4 11,9 6,11 2,9 2,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="18,13 23,15 23,20 18,22 14,20 14,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'pyroxenite',
    nameEn: 'Pyroxenite',
    nameFa: 'پیروکسنیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#a7f3d0',
    strokeColor: '#0f172a',
    description: 'Ultramafic plutonic rock composed predominantly of pyroxene crystals with ~90° cleavage motif.',
    descriptionFa: 'سنگ آذرین درونی اولترامافیک متشکل از بلورهای پیروکسن.',
    synonyms: ['Clinopyroxenite', 'Orthopyroxenite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pyroxenite" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <rect x="3" y="3" width="7" height="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="3" y1="3" x2="10" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="14" y="14" width="7" height="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="14" y1="14" x2="21" y2="21" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'anorthosite',
    nameEn: 'Anorthosite',
    nameFa: 'آنورتوزیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#f1f5f9',
    strokeColor: '#0f172a',
    description: 'Plutonic igneous rock composed of >90% twinned plagioclase feldspar laths.',
    descriptionFa: 'سنگ آذرین درونی متشکل از بیش از ۹۰ درصد بلورهای پلاژیوکلاز.',
    synonyms: ['Plagioclasite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_anorthosite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <rect x="2" y="3" width="10" height="5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="2" y1="5.5" x2="12" y2="5.5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <rect x="15" y="12" width="10" height="5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="15" y1="14.5" x2="25" y2="14.5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    </pattern>`
  },
  {
    id: 'pegmatite',
    nameEn: 'Pegmatite',
    nameFa: 'پگماتیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#ffe4e6',
    strokeColor: '#0f172a',
    description: 'Extremely coarse-grained intrusive igneous rock with graphic/giant crystal symbols.',
    descriptionFa: 'سنگ آذرین نفوذی بسیار درشت‌بلور (پگماتیت).',
    synonyms: ['Granitic Pegmatite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pegmatite" width="32" height="32" patternUnits="userSpaceOnUse">
      <rect width="32" height="32" fill="var(--pat-bg, #ffffff)"/>
      <path d="M8,3 L8,13 M3,8 L13,8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.6"/>
      <polygon points="22,16 28,22 22,28 16,22" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <path d="M24,4 L24,10 M21,7 L27,7" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'aplite',
    nameEn: 'Aplite',
    nameFa: 'آپلیت',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#fff1f2',
    strokeColor: '#0f172a',
    description: 'Fine-grained sugary-textured felsic dike rock composed of quartz and feldspar.',
    descriptionFa: 'سنگ آذرین نفوذی ریزبلور با بافت قندی متشکل از کوارتز و فلدسپات.',
    synonyms: ['Aplitic Dike Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_aplite" width="20" height="20" patternUnits="userSpaceOnUse">
      <rect width="20" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M5,3 L5,7 M3,5 L7,5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="15" cy="5" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <path d="M15,13 L15,17 M13,15 L17,15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="5" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'dolerite_diabase',
    nameEn: 'Dolerite / Diabase',
    nameFa: 'دولریت / دیاباز',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Subvolcanic / hypabyssal mafic rock with ophitic interlocking plagioclase laths.',
    descriptionFa: 'سنگ آذرین نیمه‌عمیق مافیک با بافت افیتیک (دولریت / دیاباز).',
    synonyms: ['Dolerite', 'Diabase', 'Microgabbro', 'دولریت', 'دیاباز'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_dolerite_diabase" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="3" y1="5" x2="11" y2="9" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="9" y1="3" x2="5" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="14" y1="16" x2="22" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="20" y1="14" x2="16" y2="22" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
    </pattern>`
  },
  {
    id: 'lamprophyre',
    nameEn: 'Lamprophyre',
    nameFa: 'لامپروفیر',
    category: 'igneous',
    subgroup: 'igneous_plutonic',
    subgroupFa: 'سنگ‌های آذرین درونی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Porphyritic hypabyssal dike rock rich in dark mica/amphibole phenocrysts.',
    descriptionFa: 'سنگ آذرین نیمه‌عمیق پورفیری غنی از درشت‌بلورهای بیوتیت و آمفیبول.',
    synonyms: ['Lamprophyric Dike'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_lamprophyre" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <rect x="4" y="4" width="6" height="3" fill="var(--pat-stroke, #0f172a)"/>
      <rect x="18" y="13" width="6" height="3" fill="var(--pat-stroke, #0f172a)"/>
      <path d="M20,4 L20,8 M18,6 L22,6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M7,13 L7,17 M5,15 L9,15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },

  // ============================================================================
  // بخش هفتم: سنگ‌های آتشفشانی و آذرآواری (Volcanic & Pyroclastic Rocks) — ۲۰ مورد جدید
  // ============================================================================
  {
    id: 'basalt',
    nameEn: 'Basalt',
    nameFa: 'بازالت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Mafic extrusive volcanic rock with standard V-motifs and columnar/flow ticks.',
    descriptionFa: 'سنگ آتشفشانی مافیک (بازیک) ریزبلور و تیره.',
    synonyms: ['Basaltic Rock', 'سنگ بازالت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_basalt" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="3,4 6,9 9,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <polyline points="15,13 18,18 21,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="14" y1="6" x2="21" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="3" y1="15" x2="10" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'andesite',
    nameEn: 'Andesite',
    nameFa: 'آندزیت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Intermediate volcanic rock with V-symbols and plagioclase phenocryst laths.',
    descriptionFa: 'سنگ آتشفشانی حد واسط اغلب با بافت پورفیری.',
    synonyms: ['Andesitic Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_andesite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="4,4 7,9 10,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <rect x="17" y="4" width="6" height="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="18,13 21,18 24,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <rect x="4" y="13" width="6" height="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'dacite',
    nameEn: 'Dacite',
    nameFa: 'داسیت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fecdd3',
    strokeColor: '#0f172a',
    description: 'Felsic-intermediate volcanic rock between andesite and rhyolite with quartz eyes and V-ticks.',
    descriptionFa: 'سنگ آتشفشانی حد واسط تا اسیدی در مرز آندزیت و ریولیت.',
    synonyms: ['Dacitic Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_dacite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="4,4 7,9 10,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="20" cy="6" r="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="17,13 20,18 23,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="7" cy="15" r="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'rhyolite',
    nameEn: 'Rhyolite',
    nameFa: 'ریولیت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#ffe4e6',
    strokeColor: '#0f172a',
    description: 'Felsic volcanic rock with wavy flow banding and V-symbols.',
    descriptionFa: 'سنگ آتشفشانی اسیدی (فلسیک) هم‌ارز گرانیت با نوارهای جریان.',
    synonyms: ['Rhyolitic Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_rhyolite" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,6 Q8,2 16,6 T32,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="8,12 11,17 14,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="22,12 25,17 28,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'trachyte',
    nameEn: 'Trachyte',
    nameFa: 'تراکیت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fbcfe8',
    strokeColor: '#0f172a',
    description: 'Alkali volcanic rock with subparallel trachytic flow-aligned feldspar microlites.',
    descriptionFa: 'سنگ آتشفشانی قلیایی هم‌ارز سینیت با بافت جریانی تراکیتی.',
    synonyms: ['Trachytic Volcanic'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_trachyte" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="3" y1="5" x2="11" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="17,4 20,8 23,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="16" y1="15" x2="24" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="4,13 7,17 10,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'phonolite',
    nameEn: 'Phonolite',
    nameFa: 'فونولیت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#f5d0fe',
    strokeColor: '#0f172a',
    description: 'Undersaturated alkaline volcanic rock containing nepheline/feldspathoid hexagons and V-ticks.',
    descriptionFa: 'سنگ آتشفشانی قلیایی غیراشباع از سیلیس حاوی فلدسپاتوئید.',
    synonyms: ['Nepheline Phonolite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_phonolite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="7,3 11,5 11,9 7,11 3,9 3,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="18,12 21,17 24,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'obsidian',
    nameEn: 'Obsidian',
    nameFa: 'ابسیدین',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#334155',
    strokeColor: '#0f172a',
    description: 'Felsic volcanic glass displaying curved conchoidal fracture arcs.',
    descriptionFa: 'شیشه آتشفشانی سیاه با شکستگی‌های صدفی منحنی.',
    synonyms: ['Volcanic Glass', 'شیشه آتشفشانی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_obsidian" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M4,9 A6,6 0 0,1 14,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <path d="M6,11 A6,6 0 0,1 13,7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <path d="M16,18 A6,6 0 0,1 26,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
    </pattern>`
  },
  {
    id: 'pumice',
    nameEn: 'Pumice',
    nameFa: 'پومیس',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#f8fafc',
    strokeColor: '#0f172a',
    description: 'Highly vesicular frothy felsic volcanic rock.',
    descriptionFa: 'سنگ آتشفشانی بسیار متخلخل و سبک اسیدی (سنگ پا).',
    synonyms: ['Pumice Rock', 'سنگ پا'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pumice" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="6" cy="6" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9" stroke-dasharray="2,1"/>
      <ellipse cx="17" cy="6" rx="3" ry="1.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="11" cy="14" r="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="20" cy="15" r="1.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'scoria',
    nameEn: 'Scoria',
    nameFa: 'اسکوریا',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Dark vesicular mafic volcanic cinder rock with thick-walled vesicles and V-symbols.',
    descriptionFa: 'سنگ آتشفشانی مافیک حفره‌دار و تیره (تفاله آتشفشانی / پوکه معدنی تیره).',
    synonyms: ['Volcanic Cinder'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_scoria" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="7" cy="6" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <polyline points="17,4 20,9 23,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="20" cy="15" r="2.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <polyline points="5,13 8,18 11,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'volcanic_tuff',
    nameEn: 'Tuff',
    nameFa: 'توف آتشفشانی',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fecdd3',
    strokeColor: '#0f172a',
    description: 'Consolidated volcanic ash rock with cuspate glass shards and carets.',
    descriptionFa: 'سنگ آذرآواری حاصل از تراکم و سیمانی‌شدن خاکستر آتشفشانی.',
    synonyms: ['Ash Tuff', 'Volcanic Tuff', 'توف'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_volcanic_tuff" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="4,8 7,3 10,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="20" cy="6" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <polyline points="18,17 21,12 24,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'welded_tuff',
    nameEn: 'Welded Tuff',
    nameFa: 'توف جوش‌خورده',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Pyroclastic tuff with flattened welded pumice fiamme lenses (eutaxitic texture).',
    descriptionFa: 'توف آتشفشانی جوش‌خورده با عدسی‌های کشیده فیامه (بافت اتاکسیتیک).',
    synonyms: ['Eutaxitic Tuff'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_welded_tuff" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M3,6 Q9,3.5 15,6 Q9,8.5 3,6 Z" fill="var(--pat-stroke, #0f172a)"/>
      <polyline points="21,8 24,3 27,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M17,15 Q23,12.5 29,15 Q23,17.5 17,15 Z" fill="var(--pat-stroke, #0f172a)"/>
      <polyline points="6,17 9,12 12,17" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'lapilli_tuff',
    nameEn: 'Lapilli Tuff',
    nameFa: 'لاپیلی توف',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Pyroclastic rock dominated by lapilli-sized (2–64 mm) tephra fragments in ash matrix.',
    descriptionFa: 'توف آذرآواری حاوی قطعات لاپیلی (۲ تا ۶۴ میلی‌متر) در زمینه خاکستر.',
    synonyms: ['Lapillistone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_lapilli_tuff" width="32" height="22" patternUnits="userSpaceOnUse">
      <rect width="32" height="22" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="5,9 9,4 13,9 9,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="20,9 23,4 26,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="18,19 22,14 26,19 22,21" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="17" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'volcanic_breccia',
    nameEn: 'Volcanic Breccia',
    nameFa: 'برش آتشفشانی',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fb7185',
    strokeColor: '#0f172a',
    description: 'Coarse volcanic rock composed of angular lava blocks (>64 mm) and volcanic V-matrix.',
    descriptionFa: 'سنگ آتشفشانی درشت‌دانه متشکل از قطعات زاویه‌دار گدازه در زمینه آتشفشانی.',
    synonyms: ['Pyroclastic Breccia', 'Autobreccia'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_volcanic_breccia" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,11 11,3 16,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="23,5 26,10 29,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="18,21 26,13 32,21" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="6,15 9,20 12,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'agglomerate',
    nameEn: 'Agglomerate',
    nameFa: 'آگلومرا',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#f43f5e',
    strokeColor: '#0f172a',
    description: 'Coarse proximal pyroclastic accumulation of rounded/fusiform volcanic bombs.',
    descriptionFa: 'سنگ آذرآواری درشت‌دانه غنی از بمب‌های آتشفشانی گردشده و دوکی‌شکل.',
    synonyms: ['Volcanic Agglomerate', 'آگلومرای آتشفشانی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_agglomerate" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M4,8 Q10,2 16,8 Q10,14 4,8 Z" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="24,5 27,10 30,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M18,18 Q24,12 30,18 Q24,24 18,18 Z" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="9" cy="18" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'ignimbrite',
    nameEn: 'Ignimbrite',
    nameFa: 'ایگنیمبریت',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Pumice-rich pyroclastic density current deposit with welded fiamme and Y-shards.',
    descriptionFa: 'نهشته جریان آذرآواری غنی از پومیس و شاردهای شیشه‌ای جوش‌خورده.',
    synonyms: ['Ash-Flow Tuff'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_ignimbrite" width="36" height="22" patternUnits="userSpaceOnUse">
      <rect width="36" height="22" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="10" cy="6" rx="5.5" ry="1.8" fill="var(--pat-stroke, #0f172a)"/>
      <path d="M23,4 L26,7 L29,4 M26,7 L26,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="25" cy="16" rx="5.5" ry="1.8" fill="var(--pat-stroke, #0f172a)"/>
      <path d="M7,13 L10,16 L13,13 M10,16 L10,19" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'basaltic_lava',
    nameEn: 'Basaltic Lava',
    nameFa: 'گدازه بازالتی',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Effusive basaltic lava flow unit with flow lines and V-symbols.',
    descriptionFa: 'جریان گدازه بازالتی با خطوط روانه و نمادهای آتشفشانی.',
    synonyms: ['Basalt Flow'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_basaltic_lava" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,10 Q8,7 16,10 T32,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="6,3 9,7 12,3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="20,13 23,17 26,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'andesitic_lava',
    nameEn: 'Andesitic Lava',
    nameFa: 'گدازه آندزیتی',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Blocky / porphyritic intermediate lava flow unit.',
    descriptionFa: 'روانه گدازه آندزیتی با خطوط جریان و بلورهای پلاژیوکلاز.',
    synonyms: ['Andesite Flow'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_andesitic_lava" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,10 Q8,8 16,10 T32,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="5,3 8,7 11,3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="20" y="3" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="19,13 22,17 25,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'rhyolitic_lava',
    nameEn: 'Rhyolitic Lava',
    nameFa: 'گدازه ریولیتی',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#fecdd3',
    strokeColor: '#0f172a',
    description: 'Viscous contorted flow-banded felsic lava flow.',
    descriptionFa: 'روانه گدازه اسیدی و گرانرو ریولیتی با نواربندی جریانی.',
    synonyms: ['Rhyolite Flow'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_rhyolitic_lava" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,5 Q8,1 16,5 T32,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M0,15 Q8,11 16,15 T32,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="13,8 16,12 19,8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'pillow_lava',
    nameEn: 'Pillow Lava',
    nameFa: 'گدازه بالشی',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Subaqueous basaltic lava with characteristic convex pillow lobes and cuspate bases.',
    descriptionFa: 'گدازه بازالتی زیردریایی با ساختارهای بالشی محدب.',
    synonyms: ['Pillow Basalt', 'بازالت بالشی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_pillow_lava" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,11 C2,3 16,3 16,11 C12,11 9,14 9,14 C9,14 6,11 2,11 Z" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M18,11 C18,3 34,3 34,11 C30,11 26,14 26,14 C26,14 22,11 18,11 Z" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M10,22 C10,14 26,14 26,22 Z" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'scoriaceous_basalt',
    nameEn: 'Scoriaceous Basalt',
    nameFa: 'بازالت حفره‌دار',
    category: 'igneous',
    subgroup: 'volcanic_pyroclastic',
    subgroupFa: 'سنگ‌های آتشفشانی و آذرآواری',
    defaultColor: '#94a3b8',
    strokeColor: '#0f172a',
    description: 'Vesicular basalt containing abundant gas vesicles and amygdales.',
    descriptionFa: 'بازالت پرحفره حاوی حفرات گازی فراوان در بخش بالایی جریان گدازه.',
    synonyms: ['Vesicular Basalt', 'Amygdaloidal Basalt'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_scoriaceous_basalt" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polyline points="4,4 7,9 10,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="20" cy="6" rx="3" ry="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="8" cy="15" rx="3" ry="2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="18,13 21,18 24,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },

  // ============================================================================
  // بخش هشتم: سنگ‌های دگرگونی (Metamorphic Rocks) — ۲۰ مورد جدید
  // ============================================================================
  {
    id: 'slate',
    nameEn: 'Slate',
    nameFa: 'اسلیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Low-grade foliated metamorphic rock with planar slaty cleavage lines and cross-ticks.',
    descriptionFa: 'سنگ دگرگونی درجه‌پایین با کلیواژ صفحه‌ای و منظم (اسلیت).',
    synonyms: ['Metamorphic Slate'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_slate" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="5" x2="32" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="10" y1="2" x2="7" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="26" y1="2" x2="23" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="0" y1="13" x2="32" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="18" y1="10" x2="15" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'phyllite',
    nameEn: 'Phyllite',
    nameFa: 'فیلیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#d8b4fe',
    strokeColor: '#0f172a',
    description: 'Foliated metamorphic rock with gently undulatory silky phyllitic cleavage.',
    descriptionFa: 'سنگ دگرگونی ورقه‌ای با جلای ابریشمی و تورق کمی مواج.',
    synonyms: ['Sericite Phyllite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_phyllite" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,4 Q8,1 16,4 T32,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M0,12 Q8,9 16,12 T32,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="8" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="24" cy="8" r="0.8" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'schist',
    nameEn: 'Schist',
    nameFa: 'شیست',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#e9d5ff',
    strokeColor: '#0f172a',
    description: 'Medium-grade strongly foliated metamorphic rock with wavy mica-schistose foliation and porphyroblasts.',
    descriptionFa: 'سنگ دگرگونی با شیستوزیته مشخص و بلورهای ورقه‌ای میکا.',
    synonyms: ['Mica Schist', 'میکاشیست'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_schist" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,5 Q8,0 16,5 T32,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M0,15 Q8,10 16,15 T32,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="16" cy="10" rx="3.5" ry="1.8" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'gneiss',
    nameEn: 'Gneiss',
    nameFa: 'گنیس',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#c084fc',
    strokeColor: '#0f172a',
    description: 'High-grade banded metamorphic rock with alternating felsic augen/bands and mafic folia.',
    descriptionFa: 'سنگ دگرگونی درجه‌بالا با نواربندی گنیسی (تناوب باندهای روشن و تیره).',
    synonyms: ['Augen Gneiss', 'گنایس'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_gneiss" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,4 Q9,1 18,4 T36,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.6"/>
      <ellipse cx="12" cy="10" rx="4" ry="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M24,8 L24,12 M22,10 L26,10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M0,16 Q9,13 18,16 T36,16" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.6"/>
    </pattern>`
  },
  {
    id: 'migmatite',
    nameEn: 'Migmatite',
    nameFa: 'میگماتیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#f0abfc',
    strokeColor: '#0f172a',
    description: 'Composite high-grade metamorphic/anatectic rock with ptygmatic folds and granitic leucosome.',
    descriptionFa: 'سنگ دگرگونی بسیار درجه‌بالا در مرز ذوب بخشی با چین‌های پتیگماتیک.',
    synonyms: ['Anatectic Gneiss'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_migmatite" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,6 C10,0 12,14 20,6 C26,0 30,12 34,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <path d="M8,15 L8,21 M5,18 L11,18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M24,15 L24,21 M21,18 L27,18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'quartzite',
    nameEn: 'Quartzite',
    nameFa: 'کوارتزیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Non-foliated metamorphosed quartz sandstone with interlocking sutured quartz grains.',
    descriptionFa: 'سنگ دگرگونی حاصل از دگرگونی ماسه‌سنگ کوارتزی با بلورهای درهم‌قفل‌شده.',
    synonyms: ['Metaquartzite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_quartzite" width="24" height="20" patternUnits="userSpaceOnUse">
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="2,5 8,2 14,6 11,12 4,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="14,6 22,3 23,12 16,15 11,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="7" cy="7" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="17" cy="9" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'marble',
    nameEn: 'Marble',
    nameFa: 'مرمر',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Metamorphosed crystalline carbonate rock with wavy interlocking brickwork.',
    descriptionFa: 'سنگ دگرگونی بلورین حاصل از دگرگونی سنگ آهک یا دولومیت.',
    synonyms: ['Crystalline Marble', 'سنگ مرمر'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_marble" width="40" height="20" patternUnits="userSpaceOnUse">
      <rect width="40" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,4 Q10,1 20,4 T40,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <path d="M0,14 Q10,11 20,14 T40,14" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="12" y1="3" x2="12" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="30" y1="13" x2="30" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'amphibolite',
    nameEn: 'Amphibolite',
    nameFa: 'آمفیبولیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#86efac',
    strokeColor: '#0f172a',
    description: 'Metamorphic rock composed mainly of hornblende amphibole prisms and plagioclase.',
    descriptionFa: 'سنگ دگرگونی متشکل از بلورهای منشوری آمفیبول (هورنبلند) و پلاژیوکلاز.',
    synonyms: ['Hornblende Amphibolite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_amphibolite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,6 9,3 14,6 9,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="16,15 21,12 26,15 21,18" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="18" y1="6" x2="25" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="3" y1="15" x2="10" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'hornfels',
    nameEn: 'Hornfels',
    nameFa: 'هورنفلس',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Hard non-foliated contact-metamorphic rock with decussate/granoblastic mosaic.',
    descriptionFa: 'سنگ دگرگونی مجاورتی سخت و بدون تورق (هورنفلس).',
    synonyms: ['Contact Hornfels'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_hornfels" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="6,3 10,8 4,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="16,4 21,6 18,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="10,14 16,15 13,20" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="5" cy="18" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="18" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'serpentinite',
    nameEn: 'Serpentinite',
    nameFa: 'سرپانتینیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#4ade80',
    strokeColor: '#0f172a',
    description: 'Hydrated ultramafic metamorphic rock with mesh/sigmoidal serpentine vein network.',
    descriptionFa: 'سنگ دگرگونی حاصل از دگرسانی سنگ‌های اولترامافیک با بافت مشبک سرپانتینی.',
    synonyms: ['Serpentine Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_serpentinite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M2,6 C7,1 9,11 14,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <path d="M14,15 C19,10 21,20 26,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <path d="M16,6 C20,3 22,9 26,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'metaconglomerate',
    nameEn: 'Metaconglomerate',
    nameFa: 'متاکنگلومرا',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#fde68a',
    strokeColor: '#0f172a',
    description: 'Metamorphosed conglomerate with stretched, flattened pebbles parallel to foliation.',
    descriptionFa: 'کنگلومرای دگرگون‌شده با قلوه‌سنگ‌های کشیده در امتداد برگوارگی.',
    synonyms: ['Deformed Conglomerate'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_metaconglomerate" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,10 Q9,7 18,10 T36,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <ellipse cx="10" cy="5" rx="6" ry="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <ellipse cx="26" cy="15" rx="6" ry="2.2" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'metasandstone',
    nameEn: 'Metasandstone',
    nameFa: 'متاماسه‌سنگ',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Weakly to moderately metamorphosed sandstone preserving relict sand grains and foliation.',
    descriptionFa: 'ماسه‌سنگ دگرگون‌شده با حفظ بافت بقایایی دانه‌های ماسه و برگوارگی ضعیف.',
    synonyms: ['Psammite', 'سمیت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_metasandstone" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,10 Q7,7 14,10 T28,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="6" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="13" cy="15" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="25" cy="15" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'metashale',
    nameEn: 'Metashale',
    nameFa: 'متاشیل',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#cbd5e1',
    strokeColor: '#0f172a',
    description: 'Weakly metamorphosed shale (metapelite) with incipient cleavage.',
    descriptionFa: 'شیل دگرگون‌شده (متاپلیت) با کلیواژ و برگوارگی اولیه.',
    synonyms: ['Metapelite', 'Pelite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_metashale" width="32" height="16" patternUnits="userSpaceOnUse">
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="2" y1="4" x2="14" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M18,4 Q24,2 30,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M2,12 Q8,10 14,12" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="12" x2="30" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'metabasalt',
    nameEn: 'Metabasalt',
    nameFa: 'متابازالت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#86efac',
    strokeColor: '#0f172a',
    description: 'Metamorphosed basalt (greenstone) with relict volcanic V-motifs and metamorphic foliation.',
    descriptionFa: 'بازالت دگرگون‌شده (گرین‌استون) با حفظ آثار آتشفشانی و برگوارگی دگرگونی.',
    synonyms: ['Greenstone', 'گرین‌استون'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_metabasalt" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,10 Q7,7 14,10 T28,10" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="5,3 8,7 11,3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="19,13 22,17 25,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'greenschist',
    nameEn: 'Greenschist',
    nameFa: 'گرین‌شیست',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#86efac',
    strokeColor: '#0f172a',
    description: 'Chlorite-actinolite-epidote foliated metabasic schist.',
    descriptionFa: 'شیست سبز غنی از کلریت، اکتینولیت و اپیدوت.',
    synonyms: ['Chlorite Schist', 'شیست سبز'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_greenschist" width="32" height="18" patternUnits="userSpaceOnUse">
      <rect width="32" height="18" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,5 Q8,1 16,5 T32,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M0,14 Q8,10 16,14 T32,14" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="12" y1="8" x2="20" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'blueschist',
    nameEn: 'Blueschist',
    nameFa: 'بلوشیست',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#93c5fd',
    strokeColor: '#0f172a',
    description: 'High-pressure, low-temperature glaucophane-bearing subduction zone schist.',
    descriptionFa: 'شیست آبی فشار بالا و دمای پایین حاوی گلوکوفان.',
    synonyms: ['Glaucophane Schist', 'شیست آبی'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_blueschist" width="32" height="18" patternUnits="userSpaceOnUse">
      <rect width="32" height="18" fill="var(--pat-bg, #ffffff)"/>
      <path d="M0,5 Q8,1 16,5 T32,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <path d="M0,14 Q8,10 16,14 T32,14" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="13,9 16,7 19,9 16,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'eclogite',
    nameEn: 'Eclogite',
    nameFa: 'اکلوژیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Ultra-high-pressure metamorphic rock composed of garnet porphyroblasts and omphacite.',
    descriptionFa: 'سنگ دگرگونی فشار بسیار بالا متشکل از گارنت و پیروکسن اُمفاسیت.',
    synonyms: ['Garnet-Omphacite Rock'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_eclogite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="7,2 11,4 11,8 7,10 3,8 3,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="7" cy="6" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="21,11 25,13 25,17 21,19 17,17 17,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <circle cx="21" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'granulite',
    nameEn: 'Granulite',
    nameFa: 'گرانولیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#d8b4fe',
    strokeColor: '#0f172a',
    description: 'High-temperature deep-crustal metamorphic rock with granoblastic polygonal texture.',
    descriptionFa: 'سنگ دگرگونی دمای بسیار بالا با بافت گرانوبلاستیک چندضلعی.',
    synonyms: ['Granulitic Gneiss'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_granulite" width="28" height="20" patternUnits="userSpaceOnUse">
      <rect width="28" height="20" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,3 12,3 14,10 6,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="14,10 24,8 26,17 16,18" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="16" y1="4" x2="24" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'soapstone',
    nameEn: 'Soapstone',
    nameFa: 'سنگ صابون',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#d1fae5',
    strokeColor: '#0f172a',
    description: 'Talc-rich metamorphic rock (steatite) with soft fibrous/flaky talc curves.',
    descriptionFa: 'سنگ دگرگونی غنی از تالک (استئاتیت / سنگ صابون).',
    synonyms: ['Steatite', 'Talc Schist', 'استئاتیت'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_soapstone" width="28" height="18" patternUnits="userSpaceOnUse">
      <rect width="28" height="18" fill="var(--pat-bg, #ffffff)"/>
      <path d="M3,5 Q8,2 13,5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M16,6 Q21,3 26,6" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <path d="M8,13 Q14,10 20,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'mylonite',
    nameEn: 'Mylonite',
    nameFa: 'میلونیت',
    category: 'metamorphic',
    subgroup: 'metamorphic',
    subgroupFa: 'سنگ‌های دگرگونی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Ductile shear-zone fault rock with ribbon foliation and rotated sigma porphyroclasts.',
    descriptionFa: 'سنگ دگرگونی دینامیکی پهنه‌های برشی شکل‌پذیر با پورفیروکلاست‌های چرخیده.',
    synonyms: ['Shear Zone Mylonite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_mylonite" width="36" height="20" patternUnits="userSpaceOnUse">
      <rect width="36" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="4" x2="36" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <path d="M6,11 Q12,11 14,8 A3,3 0 1,1 20,12 Q22,9 28,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="16" x2="36" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },

  // ============================================================================
  // بخش نهم: تناوب‌ها و سنگ‌های ترکیبی (Alternations & Mixed Sequences) — ۱۱ مورد جدید
  // (توجه: مورد ۱ این بخش یعنی Sandstone-Shale Alternation با مورد ۲۰ بخش اول یکسان بود و ادغام شد)
  // ============================================================================
  {
    id: 'limestone_marl_alternation',
    nameEn: 'Limestone-Marl Alternation',
    nameFa: 'تناوب سنگ آهک و مارن',
    category: 'carbonate',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Rhythmic pelagic/hemipelagic alternation of limestone brickwork and marl beds.',
    descriptionFa: 'تناوب ریتمیک لایه‌های سنگ آهک و مارن.',
    synonyms: ['Interbedded Limestone and Marl'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_limestone_marl_alternation" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="4" y1="18" x2="14" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="24" y1="18" x2="34" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="19" y1="15" x2="19" y2="21" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    </pattern>`
  },
  {
    id: 'limestone_shale_alternation',
    nameEn: 'Limestone-Shale Alternation',
    nameFa: 'تناوب سنگ آهک و شیل',
    category: 'carbonate',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Alternating beds of limestone brickwork and fissile shale.',
    descriptionFa: 'تناوب لایه‌های سنگ آهک و شیل ورقه‌ای.',
    synonyms: ['Interbedded Limestone and Shale'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_limestone_shale_alternation" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="2" y1="16" x2="16" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="22" y1="16" x2="36" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="10" y1="20" x2="28" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'sandstone_limestone_alternation',
    nameEn: 'Sandstone-Limestone Alternation',
    nameFa: 'تناوب ماسه‌سنگ و سنگ آهک',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#fef08a',
    strokeColor: '#0f172a',
    description: 'Mixed siliciclastic-carbonate alternation of dotted sandstone and brick limestone.',
    descriptionFa: 'تناوب لایه‌های ماسه‌سنگ و سنگ آهک.',
    synonyms: ['Interbedded Sandstone and Limestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sandstone_limestone_alternation" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="32" cy="6" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="20" y1="12" x2="20" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'conglomerate_sandstone_alternation',
    nameEn: 'Conglomerate-Sandstone Alternation',
    nameFa: 'تناوب کنگلومرا و ماسه‌سنگ',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#fde047',
    strokeColor: '#0f172a',
    description: 'Alternating coarse conglomerate horizons and dotted sandstone beds.',
    descriptionFa: 'تناوب لایه‌های کنگلومرا و ماسه‌سنگ.',
    synonyms: ['Interbedded Conglomerate and Sandstone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_conglomerate_sandstone_alternation" width="40" height="26" patternUnits="userSpaceOnUse">
      <rect width="40" height="26" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="13" x2="40" y2="13" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="26" x2="40" y2="26" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="10" cy="6.5" rx="4.5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <ellipse cx="28" cy="6.5" rx="4.5" ry="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="8" cy="19" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="19" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="32" cy="19" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'siltstone_shale_alternation',
    nameEn: 'Siltstone-Shale Alternation',
    nameFa: 'تناوب سیلت‌سنگ و شیل',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#e2e8f0',
    strokeColor: '#0f172a',
    description: 'Fine-grained alternation of siltstone and fissile shale.',
    descriptionFa: 'تناوب لایه‌های نازک سیلت‌سنگ و شیل.',
    synonyms: ['Interbedded Siltstone and Shale'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_siltstone_shale_alternation" width="36" height="22" patternUnits="userSpaceOnUse">
      <rect width="36" height="22" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="11" x2="36" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="0" y1="22" x2="36" y2="22" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="4" y1="5.5" x2="10" y2="5.5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="15" cy="5.5" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="20" y1="5.5" x2="26" y2="5.5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="31" cy="5.5" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="3" y1="15" x2="15" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="20" y1="15" x2="32" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="10" y1="19" x2="26" y2="19" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'coal_shale_alternation',
    nameEn: 'Coal-Shale Alternation',
    nameFa: 'تناوب زغال‌سنگ و شیل',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#64748b',
    strokeColor: '#0f172a',
    description: 'Cyclothemic alternation of black coal seams and fissile shale.',
    descriptionFa: 'تناوب لایه‌های زغال‌سنگ و شیل زغال‌دار.',
    synonyms: ['Interbedded Coal and Shale'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_coal_shale_alternation" width="32" height="20" patternUnits="userSpaceOnUse">
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <rect x="0" y="0" width="32" height="7" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="2" y1="12" x2="14" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="18" y1="12" x2="30" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="8" y1="16" x2="24" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  },
  {
    id: 'gypsum_marl_alternation',
    nameEn: 'Gypsum-Marl Alternation',
    nameFa: 'تناوب ژیپس و مارن',
    category: 'evaporite',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#f5d0fe',
    strokeColor: '#0f172a',
    description: 'Evaporitic-lagoonal alternation of gypsum beds and marl.',
    descriptionFa: 'تناوب لایه‌های تبخیری ژیپس و مارن (تیپ سازند گچساران).',
    synonyms: ['Interbedded Gypsum and Marl'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_gypsum_marl_alternation" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="36" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="24" x2="36" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="8" y1="0" x2="14" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="22" y1="0" x2="28" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="6" y1="18" x2="16" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="22" y1="18" x2="32" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1" stroke-dasharray="3,2"/>
    </pattern>`
  },
  {
    id: 'dolostone_limestone_alternation',
    nameEn: 'Dolostone-Limestone Alternation',
    nameFa: 'تناوب دولومیت‌سنگ و سنگ آهک',
    category: 'carbonate',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#bae6fd',
    strokeColor: '#0f172a',
    description: 'Alternating beds of inclined-joint dolostone and vertical-joint limestone.',
    descriptionFa: 'تناوب لایه‌ای دولومیت‌سنگ و سنگ آهک.',
    synonyms: ['Interbedded Dolostone and Limestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_dolostone_limestone_alternation" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="15" y1="0" x2="10" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="35" y1="0" x2="30" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="12" x2="20" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
    </pattern>`
  },
  {
    id: 'tuff_lava_alternation',
    nameEn: 'Tuff-Lava Alternation',
    nameFa: 'تناوب توف و گدازه',
    category: 'igneous',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#fda4af',
    strokeColor: '#0f172a',
    description: 'Volcano-stratigraphic alternation of pyroclastic tuff and effusive lava flows.',
    descriptionFa: 'تناوب لایه‌های توف آذرآواری و روانه‌های گدازه آتشفشانی.',
    synonyms: ['Interbedded Tuff and Lava'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_tuff_lava_alternation" width="36" height="24" patternUnits="userSpaceOnUse">
      <rect width="36" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="12" x2="36" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="0" y1="24" x2="36" y2="24" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polyline points="6,9 9,4 12,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="22,9 25,4 28,9" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polyline points="8,15 11,20 14,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <polyline points="24,15 27,20 30,15" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    </pattern>`
  },
  {
    id: 'chert_limestone_alternation',
    nameEn: 'Chert-Limestone Alternation',
    nameFa: 'تناوب چرت و سنگ آهک',
    category: 'carbonate',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#7dd3fc',
    strokeColor: '#0f172a',
    description: 'Deep-marine rhythmic alternation of ribbon chert beds and pelagic limestone.',
    descriptionFa: 'تناوب لایه‌های چرت نواری و سنگ آهک (متمایز از سنگ آهک چرت‌دار گرهکی).',
    synonyms: ['Interbedded Chert and Limestone'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_chert_limestone_alternation" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect width="40" height="24" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="0" x2="40" y2="0" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="40" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="20" y1="0" x2="20" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <polygon points="8,20 12,14 16,20" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="26,20 30,14 34,20" fill="var(--pat-stroke, #0f172a)"/>
    </pattern>`
  },
  {
    id: 'sandstone_mudstone_siltstone_sequence',
    nameEn: 'Sandstone-Mudstone-Siltstone Sequence',
    nameFa: 'توالی ترکیبی ماسه‌سنگ، گل‌سنگ و سیلت‌سنگ',
    category: 'clastic',
    subgroup: 'interbedded_mixed',
    subgroupFa: 'تناوب‌ها و سنگ‌های ترکیبی',
    defaultColor: '#fef3c7',
    strokeColor: '#0f172a',
    description: 'Tripartite siliciclastic turbiditic/deltaic rhythmite of sandstone, siltstone, and mudstone.',
    descriptionFa: 'توالی سه‌بخشی متناوب از ماسه‌سنگ، سیلت‌سنگ و گل‌سنگ (توربیدیتی / دلتایی).',
    synonyms: ['Sandstone-Siltstone-Mudstone Rhythmite'],
    isCustom: false,
    isActive: true,
    usableInColumn: true,
    svgPatternDef: `<pattern id="pat_sandstone_mudstone_siltstone_sequence" width="36" height="30" patternUnits="userSpaceOnUse">
      <rect width="36" height="30" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="10" x2="36" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="0" y1="20" x2="36" y2="20" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="0" y1="30" x2="36" y2="30" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="7" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="18" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="29" cy="5" r="1.2" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="5" y1="15" x2="11" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="17" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="23" y1="15" x2="29" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="4" y1="25" x2="15" y2="25" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="21" y1="25" x2="32" y2="25" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    </pattern>`
  }
]);

