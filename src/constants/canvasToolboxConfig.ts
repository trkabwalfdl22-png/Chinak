/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Modular Stratigraphic Canvas Toolbox Definitions & State Reducers
 */

import {
  CanvasComponentCategory,
  CanvasComponentInstance,
  CanvasComponentType,
  ChronoUnit,
  StratProject
} from '../types/stratigraphy';

export interface ToolboxItemDefinition {
  type: CanvasComponentType;
  category: CanvasComponentCategory;
  titleEn: string;
  titleFa: string;
  descEn: string;
  descFa: string;
  defaultWidth: number;
  isSingleton: boolean;
}

export const CANVAS_TOOLBOX_CATEGORIES: {
  id: CanvasComponentCategory;
  titleFa: string;
  titleEn: string;
}[] = [
  {
    id: 'columns_axes',
    titleFa: 'دسته اول: ستون‌ها و محورهای چینه‌شناسی',
    titleEn: '1. Stratigraphic Columns & Axes'
  },
  {
    id: 'biostrat',
    titleFa: 'دسته دوم: زیست‌چینه‌شناسی',
    titleEn: '2. Biostratigraphy'
  },
  {
    id: 'supplementary',
    titleFa: 'دسته سوم: اجزای تکمیلی',
    titleEn: '3. Supplementary Components'
  }
];

export const CANVAS_TOOLBOX_ITEMS: ToolboxItemDefinition[] = [
  // Category 1: Columns & Axes
  {
    type: 'thickness_axis',
    category: 'columns_axes',
    titleEn: 'Thickness Axis',
    titleFa: 'محور ضخامت (Thickness Axis)',
    descEn: 'Graduated vertical meter/cm scale axis with major and minor ticks',
    descFa: 'محور مدرج ضخامت عمودی با تقسیمات اصلی و فرعی',
    defaultWidth: 58,
    isSingleton: true
  },
  {
    type: 'lithology_column',
    category: 'columns_axes',
    titleEn: 'Lithology Column',
    titleFa: 'ستون لیتولوژی (Lithology Column)',
    descEn: 'Main graphic lithology column with patterns, contacts & weathering profile',
    descFa: 'ستون اصلی سنگ‌شناسی با پترن، مرزها و نیمرخ هوازدگی',
    defaultWidth: 135,
    isSingleton: true
  },
  {
    type: 'rock_unit_column',
    category: 'columns_axes',
    titleEn: 'Rock Unit / Formation',
    titleFa: 'ستون واحدهای سنگی و سازندها (Rock Unit / Formation)',
    descEn: 'Lithostratigraphic Formation and Member track',
    descFa: 'ستون نمایش نام سازندها، اعضا و واحدهای سنگی',
    defaultWidth: 44,
    isSingleton: true
  },
  {
    type: 'era_column',
    category: 'columns_axes',
    titleEn: 'Era Column',
    titleFa: 'ستون دوران زمین‌شناسی (Era)',
    descEn: 'Geological Era column (Mesozoic, Cenozoic, Paleozoic) — subdivisible into custom boxes',
    descFa: 'ستون دوران زمین‌شناسی (مزوزوئیک، سنوزوئیک، پالئوزوئیک) — قابل بخش‌بندی به چند مستطیل مستقل',
    defaultWidth: 38,
    isSingleton: true
  },
  {
    type: 'period_column',
    category: 'columns_axes',
    titleEn: 'Period Column',
    titleFa: 'ستون دوره‌های زمانی (Period)',
    descEn: 'Geological Period column (e.g. Jurassic, Cretaceous) — subdivisible into custom boxes',
    descFa: 'ستون دوره زمین‌شناسی (مانند ژوراسیک، کرتاسه) — قابل بخش‌بندی به چند مستطیل مستقل',
    defaultWidth: 38,
    isSingleton: true
  },
  {
    type: 'series_column',
    category: 'columns_axes',
    titleEn: 'Series / Epoch Column',
    titleFa: 'ستون اپوچ و سری‌های زمانی (Epoch / Series)',
    descEn: 'Chronostratigraphic Epoch / Series track — subdivisible into custom independent boxes',
    descFa: 'ستون اپوچ (دور) یا ردیف زمانی — قابل بخش‌بندی به چند مستطیل مستقل با سایز دلخواه',
    defaultWidth: 40,
    isSingleton: true
  },
  {
    type: 'stage_age_column',
    category: 'columns_axes',
    titleEn: 'Stage / Age Column',
    titleFa: 'ستون سن و اشکوب (Age / Stage)',
    descEn: 'Chronostratigraphic Age / Stage track — subdivisible into multiple independent rectangles',
    descFa: 'ستون سن و اشکوب زمین‌شناسی (مانند باژوسین، باتونین) — قابل بخش‌بندی به چند مستطیل مستقل',
    defaultWidth: 42,
    isSingleton: true
  },
  {
    type: 'sample_column',
    category: 'columns_axes',
    titleEn: 'Sample Number Column',
    titleFa: 'ستون شماره نمونه‌ها (Sample Number Column)',
    descEn: 'Stratigraphic sample position markers and sample numbers',
    descFa: 'ستون موقعیت و شماره نمونه‌های برداشت‌شده',
    defaultWidth: 48,
    isSingleton: true
  },
  {
    type: 'depth_axis',
    category: 'columns_axes',
    titleEn: 'Depth / Elevation Axis',
    titleFa: 'ستون عمق یا ارتفاع (Depth / Elevation)',
    descEn: 'Secondary elevation or subsurface depth axis',
    descFa: 'ستون عمق حفاری یا ارتفاع از سطح مبنا',
    defaultWidth: 56,
    isSingleton: true
  },

  // Category 2: Biostratigraphy
  {
    type: 'fossil_chart',
    category: 'biostrat',
    titleEn: 'Fossil Range Chart',
    titleFa: 'نمودار بازه حضور فسیل‌ها (Fossil Range Chart)',
    descEn: 'Vertical range lines, occurrence dots, and taxon columns',
    descFa: 'جدول خطوط پراکندگی عمودی و نقاط حضور گونه‌های فسیلی',
    defaultWidth: 260,
    isSingleton: true
  },
  {
    type: 'taxon_labels',
    category: 'biostrat',
    titleEn: 'Taxon Labels Header',
    titleFa: 'ستون نام تاکسون‌ها (Taxon Labels)',
    descEn: 'Rotated scientific species headers (-90°, -60°, -45°) in italic serif',
    descFa: 'سرستون نام علمی تاکسون‌ها با زاویه و فونت ایتالیک استاندارد',
    defaultWidth: 260,
    isSingleton: true
  },
  {
    type: 'biozone_column',
    category: 'biostrat',
    titleEn: 'Biozone Column',
    titleFa: 'ستون زیست‌زون‌ها (Biozone Column)',
    descEn: 'Biostratigraphic Assemblage, Range, and Interval zones track',
    descFa: 'ستون زیست‌زون‌ها، زیرزون‌ها و نواحی بدون زون (Not zoned)',
    defaultWidth: 85,
    isSingleton: true
  },
  {
    type: 'fad_lad_marker',
    category: 'biostrat',
    titleEn: 'FAD / LAD Datum Marker',
    titleFa: 'محدوده اولین و آخرین مشاهده فسیل (FAD / LAD)',
    descEn: 'Biohorizon marker line for First (FAD) or Last (LAD) Appearance Datum',
    descFa: 'خط و نشانگر افق اولین ظهور (FAD) یا آخرین حضور (LAD) گونه شاخص',
    defaultWidth: 160,
    isSingleton: false
  },
  {
    type: 'species_guide_lines',
    category: 'biostrat',
    titleEn: 'Species Guide Lines',
    titleFa: 'خطوط اتصال و راهنمای گونه‌ها',
    descEn: 'Vertical and horizontal guide grid connecting samples to fossil ranges',
    descFa: 'خطوط راهنمای عمودی و افقی برای اتصال نمونه‌ها به ستون گونه‌ها',
    defaultWidth: 260,
    isSingleton: true
  },

  // Category 3: Supplementary Components
  {
    type: 'lithology_legend',
    category: 'supplementary',
    titleEn: 'Lithology Legend',
    titleFa: 'راهنمای لیتولوژی (Lithology Legend)',
    descEn: 'Graphical key of lithology patterns, contacts, and symbols',
    descFa: 'کادر راهنمای پترن‌های سنگ‌شناسی، مرزها و نمادهای نمودار',
    defaultWidth: 230,
    isSingleton: true
  },
  {
    type: 'scale_bar',
    category: 'supplementary',
    titleEn: 'Graphic Scale Bar',
    titleFa: 'مقیاس گرافیکی (Scale Bar)',
    descEn: 'Alternating black/white metric graphic scale bar synced to vertical scale',
    descFa: 'خط‌کش مقیاس گرافیکی سیاه‌وسفید هماهنگ با مقیاس عمودی نمودار',
    defaultWidth: 34,
    isSingleton: true
  },
  {
    type: 'chart_title',
    category: 'supplementary',
    titleEn: 'Chart Title',
    titleFa: 'عنوان نمودار (Chart Title)',
    descEn: 'Main publication figure header title',
    descFa: 'عنوان اصلی بالای نمودار چینه‌شناسی',
    defaultWidth: 420,
    isSingleton: true
  },
  {
    type: 'subtitle_notes',
    category: 'supplementary',
    titleEn: 'Subtitle & Notes',
    titleFa: 'زیرعنوان و توضیحات',
    descEn: 'Subtitle, geological notes, and figure caption block',
    descFa: 'زیرعنوان، یادداشت‌های زمین‌شناسی و توضیحات تکمیلی نمودار',
    defaultWidth: 420,
    isSingleton: true
  },
  {
    type: 'project_info_box',
    category: 'supplementary',
    titleEn: 'Project Info Box',
    titleFa: 'کادر اطلاعات پروژه',
    descEn: 'Structured metadata table (Section, Formation, Locality, Author, Scale)',
    descFa: 'جدول شناسنامه برداشت (نام برش، سازند، موقعیت، نگارنده و مقیاس)',
    defaultWidth: 230,
    isSingleton: true
  },
  {
    type: 'highlight_box',
    category: 'supplementary',
    titleEn: 'Interval Highlight Box',
    titleFa: 'کادرهای محدوده‌ای و پس‌زمینه‌های رنگی',
    descEn: 'Colored stratigraphic interval highlight band (e.g. Anoxic Event / Key Bed)',
    descFa: 'کادر رنگی نیمه‌شفاف برای برجسته‌سازی یک بازه ارتفاعی یا رخداد خاص',
    defaultWidth: 300,
    isSingleton: false
  },
  {
    type: 'custom_line_label',
    category: 'supplementary',
    titleEn: 'Custom Line & Label',
    titleFa: 'خطوط و برچسب‌های سفارشی',
    descEn: 'Custom horizontal datum line and scientific annotation label at a given elevation',
    descFa: 'خط افق سفارشی به همراه برچسب متنی در ارتفاع دلخواه ستون',
    defaultWidth: 220,
    isSingleton: false
  }
];

export function getToolboxItemDef(type: CanvasComponentType): ToolboxItemDefinition {
  return (
    CANVAS_TOOLBOX_ITEMS.find((i) => i.type === type) || {
      type,
      category: 'supplementary',
      titleEn: type,
      titleFa: type,
      descEn: '',
      descFa: '',
      defaultWidth: 100,
      isSingleton: false
    }
  );
}

/**
 * Derives default modular canvas components for an existing project if `project.canvasComponents` is undefined.
 * Ensures 100% backward compatibility with Dalichai Fig. 1, Fig. 2, and saved user projects.
 */
export function buildDefaultCanvasComponentsForProject(project: StratProject): CanvasComponentInstance[] {
  const sec = project.sections[0];
  if (!sec) return [];

  const hasAnyData =
    sec.layers.length > 0 ||
    sec.samples.length > 0 ||
    sec.taxa.length > 0 ||
    sec.biozones.length > 0 ||
    sec.chronoUnits.length > 0;

  // If the project is completely blank, start with an empty component list so the user can build from scratch
  if (!hasAnyData) {
    return [];
  }

  const comps: CanvasComponentInstance[] = [];
  let order = 1;

  const pushComp = (
    type: CanvasComponentType,
    overrides?: Partial<CanvasComponentInstance>
  ) => {
    const def = getToolboxItemDef(type);
    comps.push({
      id: `comp_${type}_${order}`,
      type,
      category: def.category,
      title: def.titleEn,
      titleFa: def.titleFa,
      visible: true,
      order: order++,
      width: def.defaultWidth,
      fontSize: 11,
      strokeColor: '#0f172a',
      fillColor: '#ffffff',
      strokeWidth: 1.2,
      opacity: 1,
      config: {},
      ...overrides
    });
  };

  if (project.layout.showHeader) {
    pushComp('chart_title', {
      title: project.title || sec.name,
      config: { text: project.title || sec.name, align: 'center' }
    });
  }

  // Check chrono tracks
  if (project.layout.showChronoColumn !== false && sec.chronoUnits.length > 0) {
    const headers = Array.from(
      new Set(sec.chronoUnits.map((u) => u.columnHeader || u.level))
    );
    for (const h of headers) {
      const hLower = h.toLowerCase();
      if (hLower.includes('era') || hLower.includes('erathem') || hLower.includes('دوران')) {
        pushComp('era_column', {
          title: h,
          width: project.layout.chronoColumnWidth || 38,
          config: { chronoHeader: h, chronoLevel: 'Era', textOrientation: 'vertical' }
        });
      } else if (hLower.includes('period') || hLower.includes('system') || hLower.includes('دوره')) {
        pushComp('period_column', {
          title: h,
          width: project.layout.chronoColumnWidth || 36,
          config: { chronoHeader: h, chronoLevel: 'Period', textOrientation: 'vertical' }
        });
      } else if (hLower.includes('series') || hLower.includes('epoch') || hLower.includes('اپوچ')) {
        pushComp('series_column', {
          title: h,
          width: project.layout.chronoColumnWidth || 36,
          config: { chronoHeader: h, chronoLevel: 'Epoch', textOrientation: 'vertical' }
        });
      } else if (hLower.includes('stage') || hLower.includes('age') || hLower.includes('سن') || hLower.includes('اشکوب')) {
        pushComp('stage_age_column', {
          title: h,
          width: project.layout.chronoColumnWidth || 38,
          config: { chronoHeader: h, chronoLevel: 'Age', textOrientation: 'vertical' }
        });
      } else {
        pushComp('rock_unit_column', {
          title: h,
          width: (project.layout.chronoColumnWidth || 36) + 8,
          config: { chronoHeader: h, chronoLevel: 'Formation', textOrientation: 'vertical' }
        });
      }
    }
  }

  // Thickness axis
  const maxElev =
    sec.maxScaleElevation ||
    (sec.layers.length > 0 ? Math.max(...sec.layers.map((l) => l.topElevation)) : 10);
  pushComp('thickness_axis', {
    title: `Thickness (${sec.unit})`,
    width: 58,
    config: {
      minElevation: sec.baseElevation || 0,
      maxElevation: maxElev,
      majorStep: project.layout.scaleInterval || 5,
      minorSubdivisions: 5,
      showNumbers: true,
      unit: sec.unit
    }
  });

  // Lithology column
  if (sec.layers.length > 0) {
    pushComp('lithology_column', {
      title: 'Lithology',
      width: sec.columnWidth || 135,
      config: {
        showBedNumbers: project.layout.showBedNumbersInColumn !== false,
        showContacts: true,
        showWeathering: true,
        showSedStructures: true
      }
    });
  }

  // Sample column
  if (project.layout.showSampleColumn !== false && (sec.samples.length > 0 || project.layout.showSampleColumn === true)) {
    pushComp('sample_column', {
      title: 'Sample No.',
      width: project.layout.sampleColumnWidth || 48,
      config: {
        side: project.layout.sampleColumnSide || 'right',
        showNumbers: true,
        showGuideLines: true,
        symbol: 'tick'
      }
    });
  }

  // Fossil range chart & taxon labels
  if (project.layout.showFossilChart !== false && (sec.taxa.length > 0 || project.layout.showFossilChart === true)) {
    pushComp('fossil_chart', {
      title: 'Fossil Range Chart',
      width: Math.max(180, (sec.taxa.length || 3) * 24),
      config: {
        colWidth: 24,
        headerHeight: 195,
        labelAngle: -90,
        showDots: true,
        italicNames: true,
        lineThickness: 1.8
      }
    });
    pushComp('taxon_labels', {
      title: 'Taxon Labels',
      width: Math.max(180, (sec.taxa.length || 3) * 24),
      config: {
        headerHeight: 195,
        labelAngle: -90,
        italicNames: true
      }
    });
    pushComp('species_guide_lines', {
      title: 'Species Guide Lines',
      width: Math.max(180, (sec.taxa.length || 3) * 24),
      config: {
        lineStyle: 'dotted'
      }
    });
  }

  // Biozone column
  if (project.layout.showBiozoneColumn !== false && (sec.biozones.length > 0 || project.layout.showBiozoneColumn === true)) {
    pushComp('biozone_column', {
      title: 'Biozonation',
      width: project.layout.biozoneColumnWidth || 85,
      config: {
        side: project.layout.biozoneColumnSide || 'right',
        showSubzones: true,
        textOrientation: 'vertical'
      }
    });
  }

  // Legend
  if (project.layout.showLegend) {
    pushComp('lithology_legend', {
      title: 'Legend',
      width: 230,
      config: {
        legendPosition: project.layout.legendPosition || 'bottom',
        swatchWidth: 44,
        swatchHeight: 26,
        columns: 3
      }
    });
  }

  // Scale bar
  if (project.layout.showScaleBar) {
    pushComp('scale_bar', {
      title: 'Scale Bar',
      width: 34,
      config: {
        scaleBarMeters: project.layout.scaleBarMeters || project.layout.scaleInterval || 5,
        divisions: 5
      }
    });
  }

  return comps;
}

export function createComponentInstance(
  type: CanvasComponentType,
  order: number,
  project: StratProject
): CanvasComponentInstance {
  const def = getToolboxItemDef(type);
  const sec = project.sections.find((s) => s.id === project.activeSectionId) || project.sections[0];
  const maxElev =
    sec?.maxScaleElevation ||
    (sec && sec.layers.length > 0 ? Math.max(...sec.layers.map((l) => l.topElevation)) : 10);
  const baseElev = sec?.baseElevation || 0;
  const unit = sec?.unit || project.unit || 'm';

  const baseInstance: CanvasComponentInstance = {
    id: `comp_${type}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    type,
    category: def.category,
    title: def.titleEn,
    titleFa: def.titleFa,
    visible: true,
    order,
    width: def.defaultWidth,
    fontSize: 11,
    strokeColor: '#0f172a',
    fillColor: '#ffffff',
    strokeWidth: 1.2,
    opacity: 1,
    config: {}
  };

  const existingComps = project.canvasComponents || [];
  const sameTypeCount = existingComps.filter((c) => c.type === type).length;
  const staggerFractions = [0.35, 0.65, 0.2, 0.8, 0.5];
  const staggerFrac = staggerFractions[sameTypeCount % staggerFractions.length];

  switch (type) {
    case 'thickness_axis':
      baseInstance.title = `Thickness (${unit})`;
      baseInstance.width = 52;
      baseInstance.config = {
        minElevation: baseElev,
        majorStep: project.layout.scaleInterval || 2,
        minorSubdivisions: 5,
        showNumbers: true,
        unit,
        invertDepth: false
      };
      break;
    case 'depth_axis':
      baseInstance.title = `Depth (${unit})`;
      baseInstance.width = 52;
      baseInstance.config = {
        minElevation: baseElev,
        majorStep: project.layout.scaleInterval || 2,
        minorSubdivisions: 5,
        showNumbers: true,
        unit,
        invertDepth: true
      };
      break;
    case 'lithology_column':
      baseInstance.title = 'Lithology';
      baseInstance.width = sec?.columnWidth || 120;
      baseInstance.config = {
        showBedNumbers: true,
        showContacts: true,
        showWeathering: true,
        showSedStructures: true
      };
      break;
    case 'rock_unit_column':
      baseInstance.title = 'Rock Unit';
      baseInstance.width = 46;
      baseInstance.config = {
        chronoHeader: 'Rock Unit',
        chronoLevel: 'Formation',
        textOrientation: 'vertical',
        boxText: sec?.formationName || 'Dalichai Formation'
      };
      break;
    case 'era_column':
      baseInstance.title = 'Era';
      baseInstance.width = 38;
      baseInstance.config = {
        chronoHeader: 'Era',
        chronoLevel: 'Era',
        textOrientation: 'vertical',
        boxText: 'Mesozoic'
      };
      break;
    case 'period_column':
      baseInstance.title = 'Period';
      baseInstance.width = 40;
      baseInstance.config = {
        chronoHeader: 'Period',
        chronoLevel: 'Period',
        textOrientation: 'vertical',
        boxText: 'Jurassic'
      };
      break;
    case 'series_column':
      baseInstance.title = 'Epoch';
      baseInstance.width = 42;
      baseInstance.config = {
        chronoHeader: 'Epoch',
        chronoLevel: 'Epoch',
        textOrientation: 'vertical',
        boxText: 'Middle Jurassic'
      };
      break;
    case 'stage_age_column':
      baseInstance.title = 'Age';
      baseInstance.width = 44;
      baseInstance.config = {
        chronoHeader: 'Age',
        chronoLevel: 'Age',
        textOrientation: 'vertical',
        boxText: 'Bajocian - Bathonian'
      };
      break;
    case 'sample_column':
      baseInstance.title = 'Sample No.';
      baseInstance.width = 46;
      baseInstance.config = {
        side: project.layout.sampleColumnSide || 'right',
        showNumbers: true,
        showGuideLines: true,
        symbol: 'tick'
      };
      break;
    case 'fossil_chart':
      baseInstance.title = 'Fossil Distribution';
      baseInstance.width = 165;
      baseInstance.config = {
        colWidth: 24,
        headerHeight: 195,
        labelAngle: -90,
        showDots: true,
        italicNames: true,
        lineThickness: 1.8
      };
      break;
    case 'taxon_labels':
      baseInstance.title = 'Taxon Labels';
      baseInstance.config = {
        headerHeight: 195,
        labelAngle: -90,
        italicNames: true
      };
      break;
    case 'biozone_column':
      baseInstance.title = 'Biozonation';
      baseInstance.width = 76;
      baseInstance.config = {
        side: project.layout.biozoneColumnSide || 'right',
        showSubzones: true,
        textOrientation: 'vertical'
      };
      break;
    case 'fad_lad_marker':
      baseInstance.title = sameTypeCount > 0 ? `LAD Biohorizon ${sameTypeCount + 1}` : 'FAD Biohorizon';
      baseInstance.strokeColor = sameTypeCount % 2 === 1 ? '#7c3aed' : '#dc2626';
      baseInstance.config = {
        elevation: Number((baseElev + (maxElev - baseElev) * staggerFrac).toFixed(2)),
        datumType: sameTypeCount % 2 === 1 ? 'LAD' : 'FAD',
        taxonName: sec?.taxa[sameTypeCount]?.scientificName || sec?.taxa[0]?.scientificName || 'Index Taxon sp.',
        lineStyle: 'dashed'
      };
      break;
    case 'species_guide_lines':
      baseInstance.title = 'Species Guide Grid';
      baseInstance.strokeColor = '#94a3b8';
      baseInstance.config = {
        lineStyle: 'dotted'
      };
      break;
    case 'lithology_legend':
      baseInstance.title = 'Legend';
      baseInstance.config = {
        legendPosition: project.layout.legendPosition || 'bottom',
        swatchWidth: 48,
        swatchHeight: 24,
        columns: 3
      };
      break;
    case 'scale_bar':
      baseInstance.title = 'Scale Bar';
      baseInstance.config = {
        scaleBarMeters: project.layout.scaleBarMeters || project.layout.scaleInterval || 4,
        divisions: 4
      };
      break;
    case 'chart_title':
      baseInstance.title = project.title || sec?.name || 'Stratigraphic Column & Biostratigraphy';
      baseInstance.fontSize = 17;
      baseInstance.config = {
        text: project.title || sec?.name || 'Stratigraphic Column & Biostratigraphy',
        align: 'center'
      };
      break;
    case 'subtitle_notes':
      baseInstance.title = sec?.formationName
        ? `${sec.formationName} — ${sec.region || 'Measured Section'}`
        : project.notes || 'Lithostratigraphy, Sample Horizons & Biozonation';
      baseInstance.fontSize = 12;
      baseInstance.config = {
        text: sec?.formationName
          ? `${sec.formationName} — ${sec.region || 'Measured Section'}`
          : project.notes || 'Lithostratigraphy, Sample Horizons & Biozonation',
        align: 'center'
      };
      break;
    case 'project_info_box':
      baseInstance.title = 'Project Metadata';
      baseInstance.width = 220;
      baseInstance.height = 124;
      baseInstance.config = {
        sectionName: sec?.name || 'Section A',
        formationName: sec?.formationName || 'Dalichai Formation',
        region: sec?.region || 'Central Alborz',
        geologist: sec?.geologist || project.author || 'Field Geologist',
        coordinates: sec?.coordinates || '36°05\'N, 53°30\'E',
        date: sec?.date || new Date().toISOString().slice(0, 10)
      };
      break;
    case 'highlight_box': {
      const botFrac = Math.max(0.05, staggerFrac - 0.12);
      const topFrac = Math.min(0.95, staggerFrac + 0.14);
      baseInstance.title = sameTypeCount > 0 ? `Key Interval ${sameTypeCount + 1}` : 'Key Interval Highlight';
      baseInstance.fillColor = sameTypeCount % 2 === 1 ? '#bae6fd' : '#fef08a';
      baseInstance.strokeColor = sameTypeCount % 2 === 1 ? '#0284c7' : '#ca8a04';
      baseInstance.opacity = 0.25;
      baseInstance.config = {
        bottomElevation: Number((baseElev + (maxElev - baseElev) * botFrac).toFixed(2)),
        topElevation: Number((baseElev + (maxElev - baseElev) * topFrac).toFixed(2)),
        label: sameTypeCount > 0 ? `Interval ${sameTypeCount + 1}` : 'Key Stratigraphic Interval'
      };
      break;
    }
    case 'custom_line_label': {
      const customFrac = staggerFractions[(sameTypeCount + 1) % staggerFractions.length];
      baseInstance.title = sameTypeCount > 0 ? `Marker Horizon ${sameTypeCount + 1}` : 'Sequence Boundary (SB)';
      baseInstance.strokeColor = '#0284c7';
      baseInstance.strokeWidth = 1.6;
      baseInstance.config = {
        elevation: Number((baseElev + (maxElev - baseElev) * customFrac).toFixed(2)),
        label: sameTypeCount > 0 ? `Marker Horizon ${sameTypeCount + 1}` : 'Sequence Boundary (SB)',
        lineStyle: 'dashed'
      };
      break;
    }
  }

  return baseInstance;
}

export const SCIENTIFIC_COLUMN_RANK: Record<CanvasComponentType, number> = {
  chart_title: 1,
  subtitle_notes: 2,
  era_column: 9,
  period_column: 10,
  series_column: 11,
  stage_age_column: 12,
  rock_unit_column: 13,
  thickness_axis: 20,
  depth_axis: 21,
  lithology_column: 30,
  sample_column: 40,
  fossil_chart: 50,
  taxon_labels: 51,
  species_guide_lines: 52,
  biozone_column: 60,
  fad_lad_marker: 70,
  highlight_box: 71,
  custom_line_label: 72,
  lithology_legend: 80,
  scale_bar: 81,
  project_info_box: 82
};

export function isChronoOrRockColumnType(type: CanvasComponentType): boolean {
  return (
    type === 'era_column' ||
    type === 'period_column' ||
    type === 'series_column' ||
    type === 'stage_age_column' ||
    type === 'rock_unit_column'
  );
}

/**
 * Matches ChronoUnit items belonging to a specific modular Chrono / Rock Unit column component.
 */
export function getMatchingChronoUnitsForComponent(
  comp: CanvasComponentInstance,
  chronoUnits: ChronoUnit[]
): ChronoUnit[] {
  const targetHeader = (comp.config.chronoHeader || comp.title || '').toLowerCase();
  const matched = (chronoUnits || []).filter((u) => {
    const h = (u.columnHeader || u.level || '').toLowerCase();
    if (targetHeader && h === targetHeader) return true;
    if (
      comp.type === 'era_column' &&
      (h.includes('era') || h.includes('erathem') || h.includes('دوران') || u.level === 'Era' || u.level === 'Eon')
    )
      return true;
    if (
      comp.type === 'period_column' &&
      (h.includes('period') || h.includes('system') || h.includes('دوره') || u.level === 'Period')
    )
      return true;
    if (
      comp.type === 'series_column' &&
      (h.includes('series') || h.includes('epoch') || h.includes('اپوچ') || h.includes('ردیف') || u.level === 'Epoch' || u.level === 'Series')
    )
      return true;
    if (
      comp.type === 'stage_age_column' &&
      (h.includes('stage') || h.includes('age') || h.includes('سن') || h.includes('اشکوب') || u.level === 'Age' || u.level === 'Stage')
    )
      return true;
    if (
      comp.type === 'rock_unit_column' &&
      (h.includes('rock') || h.includes('formation') || h.includes('سازند') || u.level === 'Formation' || u.level === 'RockUnit' || u.level === 'Member')
    )
      return true;
    return false;
  });
  return [...matched].sort((a, b) => a.bottomElevation - b.bottomElevation);
}

/**
 * Subdivides a single ChronoUnit rectangle into N independent rectangles of equal or custom heights/sizes.
 */
export function subdivideChronoRectangle(
  chronoUnits: ChronoUnit[],
  targetUnit: ChronoUnit,
  partsCount: number,
  customHeights?: number[]
): ChronoUnit[] {
  const count = Math.max(2, Math.min(20, Math.round(partsCount)));
  const bot = targetUnit.bottomElevation;
  const top = Math.max(bot + 0.5, targetUnit.topElevation);
  const totalSpan = top - bot;

  const defaultStageNames: Record<string, string[]> = {
    Era: ['Paleozoic', 'Mesozoic', 'Cenozoic', 'Neoproterozoic'],
    Period: ['Triassic', 'Jurassic', 'Cretaceous', 'Paleogene', 'Neogene'],
    Epoch: ['Lower / Early', 'Middle', 'Upper / Late', 'Series 4'],
    Series: ['Lower Series', 'Middle Series', 'Upper Series', 'Series 4'],
    Age: ['Bajocian', 'Bathonian', 'Callovian', 'Oxfordian', 'Kimmeridgian', 'Tithonian'],
    Stage: ['Bajocian', 'Bathonian', 'Callovian', 'Oxfordian', 'Kimmeridgian', 'Tithonian'],
    Formation: ['Lower Member', 'Middle Member', 'Upper Member', 'Unit 4']
  };

  const presetNames = defaultStageNames[targetUnit.level] || [];
  const newUnits: ChronoUnit[] = [];
  let cursor = bot;

  for (let i = 0; i < count; i++) {
    let segHeight: number;
    if (customHeights && customHeights[i] !== undefined && customHeights[i] > 0) {
      segHeight = customHeights[i];
    } else {
      segHeight = i === count - 1 ? Math.max(0.1, top - cursor) : Number((totalSpan / count).toFixed(2));
    }
    const segBot = Number(cursor.toFixed(2));
    const segTop = Number((cursor + segHeight).toFixed(2));
    cursor = segTop;

    const labelSuggestion =
      count === 2 && i === 0
        ? `${targetUnit.nameEn} (Lower)`
        : count === 2 && i === 1
        ? `${targetUnit.nameEn} (Upper)`
        : presetNames[i] || `${targetUnit.nameEn || targetUnit.level} #${i + 1}`;

    newUnits.push({
      ...targetUnit,
      id: i === 0 ? targetUnit.id : `cu_sub_${Date.now()}_${i}_${Math.floor(Math.random() * 999)}`,
      nameEn: labelSuggestion,
      nameFa: labelSuggestion,
      bottomElevation: segBot,
      topElevation: segTop
    });
  }

  const result: ChronoUnit[] = [];
  for (const u of chronoUnits) {
    if (u.id === targetUnit.id) {
      result.push(...newUnits);
    } else {
      result.push(u);
    }
  }
  return result;
}

/**
 * Replaces or initializes all rectangles inside a specific Chrono/Rock Unit column with N independent rectangles.
 */
export function subdivideChronoColumnIntoBoxes(
  chronoUnits: ChronoUnit[],
  comp: CanvasComponentInstance,
  minElev: number,
  maxElev: number,
  partsCount: number,
  customHeights?: number[]
): ChronoUnit[] {
  const count = Math.max(1, Math.min(24, Math.round(partsCount)));
  const existingMatching = getMatchingChronoUnitsForComponent(comp, chronoUnits);
  const existingIds = new Set(existingMatching.map((u) => u.id));

  const spanBot =
    existingMatching.length > 0
      ? Math.min(...existingMatching.map((u) => u.bottomElevation))
      : minElev;
  const spanTop =
    existingMatching.length > 0
      ? Math.max(...existingMatching.map((u) => u.topElevation))
      : Math.max(minElev + 2, maxElev);

  const level: ChronoUnit['level'] =
    comp.config.chronoLevel ||
    (comp.type === 'era_column'
      ? 'Era'
      : comp.type === 'period_column'
      ? 'Period'
      : comp.type === 'series_column'
      ? 'Epoch'
      : comp.type === 'stage_age_column'
      ? 'Age'
      : 'Formation');

  const seedUnit: ChronoUnit = existingMatching[0] || {
    id: `cu_${comp.type}_${Date.now()}`,
    level,
    columnHeader: comp.config.chronoHeader || comp.title,
    nameEn: comp.config.boxText || comp.title,
    nameFa: comp.config.boxText || comp.title,
    bottomElevation: spanBot,
    topElevation: spanTop,
    color: comp.fillColor || '#ffffff',
    textOrientation: comp.config.textOrientation || 'vertical'
  };

  if (count === 1) {
    const single: ChronoUnit = {
      ...seedUnit,
      bottomElevation: spanBot,
      topElevation: spanTop
    };
    return [...chronoUnits.filter((u) => !existingIds.has(u.id)), single];
  }

  const normalizedSeed: ChronoUnit = {
    ...seedUnit,
    bottomElevation: spanBot,
    topElevation: spanTop
  };

  const withoutExisting = chronoUnits.filter((u) => !existingIds.has(u.id));
  return subdivideChronoRectangle(
    [...withoutExisting, normalizedSeed],
    normalizedSeed,
    count,
    customHeights
  );
}

/**
 * Ensures all Chronostratigraphic & Rock Unit columns (Period, Series, Stage/Age, Formation)
 * are ALWAYS placed on the LEFT side before the Thickness/Depth Axis and Lithology Column.
 */
export function ensureLeftChronoColumnOrder(
  components: CanvasComponentInstance[]
): CanvasComponentInstance[] {
  const sorted = [...components].sort((a, b) => a.order - b.order);
  const headerComps = sorted.filter(
    (c) => c.type === 'chart_title' || c.type === 'subtitle_notes'
  );
  const leftChronoComps = sorted
    .filter((c) => isChronoOrRockColumnType(c.type))
    .sort((a, b) => {
      const rankDiff = (SCIENTIFIC_COLUMN_RANK[a.type] ?? 15) - (SCIENTIFIC_COLUMN_RANK[b.type] ?? 15);
      return rankDiff !== 0 ? rankDiff : a.order - b.order;
    });
  const axisAndLithoComps = sorted
    .filter(
      (c) =>
        c.type === 'thickness_axis' ||
        c.type === 'depth_axis' ||
        c.type === 'lithology_column'
    )
    .sort((a, b) => (SCIENTIFIC_COLUMN_RANK[a.type] ?? 25) - (SCIENTIFIC_COLUMN_RANK[b.type] ?? 25));
  const restComps = sorted.filter(
    (c) =>
      c.type !== 'chart_title' &&
      c.type !== 'subtitle_notes' &&
      !isChronoOrRockColumnType(c.type) &&
      c.type !== 'thickness_axis' &&
      c.type !== 'depth_axis' &&
      c.type !== 'lithology_column'
  );

  return [...headerComps, ...leftChronoComps, ...axisAndLithoComps, ...restComps].map(
    (c, idx) => ({
      ...c,
      order: idx + 1
    })
  );
}

/**
 * Syncs `project.layout` flags with `project.canvasComponents` so legacy & modular render paths stay aligned.
 */
export function syncLayoutWithCanvasComponents(
  project: StratProject,
  components: CanvasComponentInstance[]
): StratProject {
  const isVisible = (t: CanvasComponentType) =>
    components.some((c) => c.type === t && c.visible);

  const hasAnyChrono =
    isVisible('era_column') ||
    isVisible('rock_unit_column') ||
    isVisible('period_column') ||
    isVisible('series_column') ||
    isVisible('stage_age_column');

  const legendComp = components.find((c) => c.type === 'lithology_legend');
  const scaleComp = components.find((c) => c.type === 'scale_bar');
  const sampleComp = components.find((c) => c.type === 'sample_column');
  const biozoneComp = components.find((c) => c.type === 'biozone_column');
  const lithoComp = components.find((c) => c.type === 'lithology_column');
  const axisComp = components.find((c) => c.type === 'thickness_axis');
  const titleComp = components.find((c) => c.type === 'chart_title');

  const updatedSections = project.sections.map((sec) => {
    if (sec.id !== project.activeSectionId && sec !== project.sections[0]) return sec;
    return {
      ...sec,
      columnWidth: lithoComp ? lithoComp.width : sec.columnWidth,
      baseElevation:
        axisComp?.config.minElevation !== undefined
          ? axisComp.config.minElevation
          : sec.baseElevation,
      maxScaleElevation:
        axisComp?.config.maxElevation !== undefined
          ? axisComp.config.maxElevation
          : sec.maxScaleElevation
    };
  });

  return {
    ...project,
    title:
      titleComp && titleComp.config.text
        ? titleComp.config.text
        : project.title,
    sections: updatedSections,
    canvasComponents: components,
    layout: {
      ...project.layout,
      showHeader: isVisible('chart_title') || isVisible('subtitle_notes'),
      showChronoColumn: hasAnyChrono,
      showSampleColumn: isVisible('sample_column'),
      sampleColumnWidth: sampleComp ? sampleComp.width : project.layout.sampleColumnWidth,
      sampleColumnSide: sampleComp?.config.side || project.layout.sampleColumnSide,
      showFossilChart: isVisible('fossil_chart') || isVisible('taxon_labels'),
      showBiozoneColumn: isVisible('biozone_column'),
      biozoneColumnWidth: biozoneComp ? biozoneComp.width : project.layout.biozoneColumnWidth,
      biozoneColumnSide: biozoneComp?.config.side || project.layout.biozoneColumnSide,
      showLegend: isVisible('lithology_legend'),
      legendPosition: legendComp?.config.legendPosition || project.layout.legendPosition,
      showScaleBar: isVisible('scale_bar'),
      scaleBarMeters: scaleComp?.config.scaleBarMeters || project.layout.scaleBarMeters,
      scaleInterval: axisComp?.config.majorStep || project.layout.scaleInterval
    }
  };
}

/**
 * Adds a modular component to the project.
 * - Prevents accidental duplicate singletons (if hidden, re-shows it; if already visible, returns `wasExistingSingleton: true`).
 * - Places the newly added component in standard scientific left-to-right column order so components never collide.
 * - Seeds editable initial chrono unit if user adds a chrono/rock unit column and no matching unit exists yet.
 */
export function applyComponentAdditionToProject(
  project: StratProject,
  type: CanvasComponentType,
  options?: { allowDuplicate?: boolean }
): {
  updatedProject: StratProject;
  component: CanvasComponentInstance;
  wasExistingSingleton: boolean;
} {
  const currentList = project.canvasComponents
    ? [...project.canvasComponents]
    : buildDefaultCanvasComponentsForProject(project);

  const def = getToolboxItemDef(type);
  if (def.isSingleton && !options?.allowDuplicate) {
    const existing = currentList.find((c) => c.type === type);
    if (existing) {
      if (!existing.visible) {
        const updatedList = currentList.map((c) =>
          c.id === existing.id ? { ...c, visible: true } : c
        );
        const reEnabled = updatedList.find((c) => c.id === existing.id)!;
        return {
          updatedProject: syncLayoutWithCanvasComponents(project, updatedList),
          component: reEnabled,
          wasExistingSingleton: false
        };
      }
      return {
        updatedProject: { ...project, canvasComponents: currentList },
        component: existing,
        wasExistingSingleton: true
      };
    }
  }

  const newComp = createComponentInstance(type, currentList.length + 1, project);
  const targetRank = SCIENTIFIC_COLUMN_RANK[type] ?? 50;

  // Insert in scientific left-to-right column rank among existing components
  const sortedCurrent = [...currentList].sort((a, b) => a.order - b.order);
  let insertIdx = sortedCurrent.length;
  for (let i = 0; i < sortedCurrent.length; i++) {
    const r = SCIENTIFIC_COLUMN_RANK[sortedCurrent[i].type] ?? 50;
    if (r > targetRank) {
      insertIdx = i;
      break;
    }
  }
  sortedCurrent.splice(insertIdx, 0, newComp);
  const nextList = sortedCurrent.map((c, idx) => ({ ...c, order: idx + 1 }));

  // Ensure initial editable scientific unit if adding a Chrono/Rock Unit track that has no matching units yet
  let projWithData = { ...project };
  const activeSec =
    projWithData.sections.find((s) => s.id === projWithData.activeSectionId) ||
    projWithData.sections[0];

  if (
    activeSec &&
    (type === 'era_column' ||
      type === 'rock_unit_column' ||
      type === 'period_column' ||
      type === 'series_column' ||
      type === 'stage_age_column')
  ) {
    const targetHeader = newComp.config.chronoHeader || newComp.title;
    const hasMatching = activeSec.chronoUnits.some(
      (u) => (u.columnHeader || u.level) === targetHeader
    );
    if (!hasMatching) {
      const maxElev =
        activeSec.maxScaleElevation ||
        (activeSec.layers.length > 0
          ? Math.max(...activeSec.layers.map((l) => l.topElevation))
          : 10);
      const defaultNameMap: Record<string, string> = {
        era_column: 'Mesozoic',
        rock_unit_column: activeSec.formationName || 'Dalichai Formation',
        period_column: 'Jurassic',
        series_column: 'Middle Jurassic',
        stage_age_column: 'Bajocian - Bathonian'
      };
      const newChrono: ChronoUnit = {
        id: `cu_${type}_${Date.now()}`,
        level: newComp.config.chronoLevel || 'Formation',
        columnHeader: targetHeader,
        nameEn: defaultNameMap[type] || 'Unit 1',
        bottomElevation: activeSec.baseElevation || 0,
        topElevation: maxElev,
        color: '#ffffff',
        textOrientation: 'vertical'
      };
      projWithData = {
        ...projWithData,
        sections: projWithData.sections.map((s) =>
          s.id === activeSec.id
            ? { ...s, chronoUnits: [...s.chronoUnits, newChrono] }
            : s
        )
      };
    }
  }

  return {
    updatedProject: syncLayoutWithCanvasComponents(projWithData, nextList),
    component: newComp,
    wasExistingSingleton: false
  };
}

export function updateCanvasComponentInProject(
  project: StratProject,
  compId: string,
  patch: Partial<CanvasComponentInstance>
): StratProject {
  const currentList = project.canvasComponents
    ? [...project.canvasComponents]
    : buildDefaultCanvasComponentsForProject(project);

  let targetComp: CanvasComponentInstance | undefined;
  const updatedList = currentList.map((c) => {
    if (c.id !== compId) return c;
    const nextComp: CanvasComponentInstance = {
      ...c,
      ...patch,
      config: patch.config ? { ...c.config, ...patch.config } : c.config
    };
    targetComp = nextComp;
    return nextComp;
  });

  let nextProject = project;

  // If updating a Chrono / Rock Unit column's boxText or textOrientation or title, sync with activeSection.chronoUnits
  if (targetComp && isChronoOrRockColumnType(targetComp.type)) {
    const activeSec =
      project.sections.find((s) => s.id === project.activeSectionId) || project.sections[0];
    if (activeSec) {
      const matching = getMatchingChronoUnitsForComponent(targetComp, activeSec.chronoUnits);
      const newBoxText = patch.config?.boxText;
      const newOrient = patch.config?.textOrientation;

      if (newBoxText !== undefined || newOrient !== undefined) {
        if (matching.length > 0) {
          const firstMatchId = matching[0].id;
          const updatedChronoUnits = activeSec.chronoUnits.map((cu) => {
            if (cu.id === firstMatchId && newBoxText !== undefined) {
              return {
                ...cu,
                nameEn: newBoxText,
                nameFa: newBoxText,
                textOrientation: newOrient || cu.textOrientation
              };
            }
            if (matching.some((m) => m.id === cu.id) && newOrient !== undefined) {
              return { ...cu, textOrientation: newOrient };
            }
            return cu;
          });
          nextProject = {
            ...project,
            sections: project.sections.map((s) =>
              s.id === activeSec.id ? { ...s, chronoUnits: updatedChronoUnits } : s
            )
          };
        } else if (newBoxText !== undefined) {
          const maxElev =
            activeSec.maxScaleElevation ||
            (activeSec.layers.length > 0
              ? Math.max(...activeSec.layers.map((l) => l.topElevation))
              : 10);
          const createdUnit: ChronoUnit = {
            id: `cu_${targetComp.type}_${Date.now()}`,
            level: targetComp.config.chronoLevel || 'Formation',
            columnHeader: targetComp.config.chronoHeader || targetComp.title,
            nameEn: newBoxText,
            nameFa: newBoxText,
            bottomElevation: activeSec.baseElevation || 0,
            topElevation: maxElev,
            color: targetComp.fillColor || '#ffffff',
            textOrientation: newOrient || targetComp.config.textOrientation || 'vertical'
          };
          nextProject = {
            ...project,
            sections: project.sections.map((s) =>
              s.id === activeSec.id
                ? { ...s, chronoUnits: [...s.chronoUnits, createdUnit] }
                : s
            )
          };
        }
      }
    }
  }

  return syncLayoutWithCanvasComponents(nextProject, updatedList);
}

/**
 * Removes a component instance from the canvas WITHOUT deleting any underlying scientific data
 * (`layers`, `samples`, `taxa`, `biozones`, `chronoUnits` remain 100% intact).
 */
export function removeCanvasComponentFromProject(
  project: StratProject,
  compId: string
): StratProject {
  const currentList = project.canvasComponents
    ? [...project.canvasComponents]
    : buildDefaultCanvasComponentsForProject(project);

  const filtered = currentList
    .filter((c) => c.id !== compId)
    .map((c, idx) => ({ ...c, order: idx + 1 }));

  return syncLayoutWithCanvasComponents(project, filtered);
}

export function reorderCanvasComponentInProject(
  project: StratProject,
  compId: string,
  direction: 'up' | 'down'
): StratProject {
  const currentList = project.canvasComponents
    ? [...project.canvasComponents]
    : buildDefaultCanvasComponentsForProject(project);

  const sorted = project.layout?.customColumnOrder
    ? [...currentList].sort((a, b) => a.order - b.order)
    : ensureLeftChronoColumnOrder(currentList);
  const idx = sorted.findIndex((c) => c.id === compId);
  if (idx === -1) return project;

  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= sorted.length) return project;

  const temp = sorted[idx];
  sorted[idx] = sorted[targetIdx];
  sorted[targetIdx] = temp;

  const reindexed = sorted.map((c, i) => ({ ...c, order: i + 1 }));
  const synced = syncLayoutWithCanvasComponents(project, reindexed);
  return {
    ...synced,
    layout: {
      ...synced.layout,
      customColumnOrder: true
    }
  };
}
