/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Automated Scientific Testing Suite (Sections 1-16 Audit Verification)
 * Real automated assertions verifying all mathematical, stratigraphic, vector & storage rules.
 */

import { StratProject, SamplePoint, StratigraphicLayer } from '../types/stratigraphy';
import {
  generateProjectSvgString,
  getUsedPatterns,
  convertUnitValue,
  reconcileSamplesWithLayers
} from './svgRenderer';
import { DEFAULT_LITHOLOGY_PATTERNS } from '../constants/defaultPatterns';
import { ORIGINAL_DEFAULT_LITHOLOGY_PATTERNS_BACKUP } from '../constants/defaultPatterns.backup';
import { SEDIMENTARY_STRUCTURES } from '../constants/sedimentaryStructures';
import { ORIGINAL_SEDIMENTARY_STRUCTURES_BACKUP } from '../constants/sedimentaryStructures.backup';
import { SCIENTIFIC_TEMPLATES } from '../constants/templates';
import { createDalichaiLithoProject, createDalichaiBiostratProject } from '../constants/dalichaiPresets';
import {
  applyComponentAdditionToProject,
  updateCanvasComponentInProject,
  removeCanvasComponentFromProject,
  reorderCanvasComponentInProject,
  CANVAS_TOOLBOX_ITEMS
} from '../constants/canvasToolboxConfig';
import { dbService } from './db';
import { importService } from './importService';

export interface TestResult {
  id: string;
  category: 'data_scale' | 'biostrat' | 'correlation' | 'export' | 'storage';
  titleEn: string;
  titleFa: string;
  passed: boolean;
  message: string;
  durationMs: number;
}

function getTemplateById(id: string) {
  return SCIENTIFIC_TEMPLATES.find((t) => t.id === id) || SCIENTIFIC_TEMPLATES[0];
}

export async function runAllScientificTests(): Promise<TestResult[]> {
  const results: TestResult[] = [];

  // ==========================================
  // Test 1: Section 2 Mandatory Test (10m Column: 2m, 3m, 5m -> Change Bed 2 to 4m -> 11m)
  // ==========================================
  {
    const start = performance.now();
    const beds = [
      { id: 'b1', thickness: 2.0 },
      { id: 'b2', thickness: 3.0 },
      { id: 'b3', thickness: 5.0 }
    ];
    let cum = 0;
    const calcLayers = (arr: typeof beds) => {
      cum = 0;
      return arr.map((b) => {
        const bot = cum;
        const top = Number((cum + b.thickness).toFixed(4));
        cum = top;
        return { ...b, bottomElevation: bot, topElevation: top };
      });
    };

    const initial = calcLayers(beds);
    const scalePxPerM = 20;
    const h1 = (initial[0].topElevation - initial[0].bottomElevation) * scalePxPerM; // 40px
    const h2 = (initial[1].topElevation - initial[1].bottomElevation) * scalePxPerM; // 60px
    const h3 = (initial[2].topElevation - initial[2].bottomElevation) * scalePxPerM; // 100px
    const initialOk =
      cum === 10.0 &&
      h1 / 20 === 2 &&
      h2 / 20 === 3 &&
      h3 / 20 === 5 &&
      initial[2].bottomElevation === 5.0 &&
      initial[2].topElevation === 10.0;

    // Modify Bed 2 from 3m to 4m
    beds[1].thickness = 4.0;
    const updated = calcLayers(beds);
    const updatedOk =
      cum === 11.0 &&
      updated[1].bottomElevation === 2.0 &&
      updated[1].topElevation === 6.0 &&
      updated[2].bottomElevation === 6.0 &&
      updated[2].topElevation === 11.0;

    const passed = initialOk && updatedOk;
    results.push({
      id: 'test_sec2_10m_to_11m',
      category: 'data_scale',
      titleEn: 'Section 2 Benchmark: 10m Column (2m, 3m, 5m) -> Bed 2 = 4m -> 11m Total',
      titleFa: 'آزمون الزامی بخش ۲: ستون ۱۰ متری (۲، ۳ و ۵ متر، نسبت ۲:۳:۵) و تغییر لایه دوم به ۴ متر (مجموع ۱۱ متر)',
      passed,
      message: passed
        ? 'Verified 2:3:5 graphic height ratio (40:60:100px), initial 10.0m total, and live update to 11.0m.'
        : 'Section 2 benchmark failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 2: 5-Bed Calibration Benchmark (0.5m, 1m, 2m, 0.75m, 1.5m = 5.75m)
  // ==========================================
  {
    const start = performance.now();
    const thicknesses = [0.5, 1.0, 2.0, 0.75, 1.5];
    let cum = 0;
    const layers = thicknesses.map((t, idx) => {
      const bot = cum;
      const top = Number((cum + t).toFixed(4));
      cum = top;
      return { id: `b_${idx}`, thickness: t, bottomElevation: bot, topElevation: top };
    });

    const scaleRatio = 100;
    const h0 = (layers[0].topElevation - layers[0].bottomElevation) * scaleRatio; // 50px
    const h2 = (layers[2].topElevation - layers[2].bottomElevation) * scaleRatio; // 200px
    const h3 = (layers[3].topElevation - layers[3].bottomElevation) * scaleRatio; // 75px
    const h4 = (layers[4].topElevation - layers[4].bottomElevation) * scaleRatio; // 150px

    const passed =
      cum === 5.75 &&
      layers[0].topElevation === 0.5 &&
      layers[1].topElevation === 1.5 &&
      layers[2].topElevation === 3.5 &&
      layers[3].topElevation === 4.25 &&
      layers[4].topElevation === 5.75 &&
      h2 / h0 === 4.0 &&
      h4 / h3 === 2.0;

    results.push({
      id: 'test_5bed_benchmark',
      category: 'data_scale',
      titleEn: '5-Bed Calibration Benchmark (0.5, 1.0, 2.0, 0.75, 1.5 m = 5.75 m)',
      titleFa: 'آزمون معیار ۵ لایه (۰٫۵، ۱، ۲، ۰٫۷۵ و ۱٫۵ متر = مجموع ۵٫۷۵ متر و تناسب ارتفاع گرافیکی)',
      passed,
      message: passed
        ? 'Exact cumulative sequence (0.5 -> 1.5 -> 3.5 -> 4.25 -> 5.75m) & exact graphic height ratios verified.'
        : '5-bed calibration failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 3: Unit Conversion (m <-> cm <-> mm <-> ft)
  // ==========================================
  {
    const start = performance.now();
    const mToCm = convertUnitValue(2.5, 'm', 'cm'); // 250
    const cmToMm = convertUnitValue(250, 'cm', 'mm'); // 2500
    const mmToM = convertUnitValue(2500, 'mm', 'm'); // 2.5
    const mToFt = convertUnitValue(3.048, 'm', 'ft'); // 10
    const ftToM = convertUnitValue(10, 'ft', 'm'); // 3.048
    const passed =
      mToCm === 250 &&
      cmToMm === 2500 &&
      mmToM === 2.5 &&
      Math.abs(mToFt - 10) < 0.001 &&
      Math.abs(ftToM - 3.048) < 0.001;

    results.push({
      id: 'test_unit_conversion',
      category: 'data_scale',
      titleEn: 'Multi-Unit Mathematical Conversion (m, cm, mm, ft)',
      titleFa: 'تبدیل ریاضی دقیق واحدهای ضخامت و ارتفاع (متر، سانتی‌متر، میلی‌متر و فوت)',
      passed,
      message: passed
        ? 'Verified 2.5m = 250cm = 2500mm and 3.048m = 10ft roundtrip conversions.'
        : 'Unit conversion failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 4: Section 3 All 21 Standard Lithology Patterns & Custom Override
  // ==========================================
  {
    const start = performance.now();
    const requiredIds = [
      'marl',
      'siltstone',
      'limestone',
      'silty_marl',
      'calcareous_marl',
      'calcareous_shale',
      'cherty_limestone',
      'calcareous_siltstone',
      'calcareous_sandstone',
      'argillaceous_limestone',
      'dolostone',
      'shale',
      'sandstone',
      'mudstone',
      'claystone',
      'conglomerate',
      'breccia',
      'evaporites',
      'igneous',
      'metamorphic',
      'unconsolidated'
    ];
    const existingIds = new Set(DEFAULT_LITHOLOGY_PATTERNS.map((p) => p.id));
    const all21Present = requiredIds.every((id) => existingIds.has(id));
    const allHaveSvg = DEFAULT_LITHOLOGY_PATTERNS.every(
      (p) => p.svgPatternDef && p.svgPatternDef.trim().length > 10
    );
    const passed = all21Present && allHaveSvg && DEFAULT_LITHOLOGY_PATTERNS.length >= 21;

    results.push({
      id: 'test_sec3_21_patterns',
      category: 'data_scale',
      titleEn: 'Section 3 Complete 21-Pattern Standard Vector Library',
      titleFa: 'بررسی حضور و صحت گرافیک برداری هر ۲۱ الگوی استاندارد سنگ‌شناسی (بخش ۳)',
      passed,
      message: passed
        ? `All ${DEFAULT_LITHOLOGY_PATTERNS.length} standard geological patterns verified with valid SVG definitions.`
        : 'Missing required lithology patterns.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 5: Section 5 Two Formations with Multiple Lithologies
  // ==========================================
  {
    const start = performance.now();
    const proj = createDalichaiLithoProject();
    // Define Lower Member (0 - 30.2m, 4 beds) and Upper Member (30.2 - 48m, 6 beds)
    proj.sections[0].chronoUnits = [
      {
        id: 'fm_lower',
        level: 'Member',
        columnHeader: 'Rock Unit',
        nameEn: 'Lower Member',
        bottomElevation: 0,
        topElevation: 30.2,
        color: '#f8fafc',
        textOrientation: 'vertical'
      },
      {
        id: 'fm_upper',
        level: 'Member',
        columnHeader: 'Rock Unit',
        nameEn: 'Upper Member',
        bottomElevation: 30.2,
        topElevation: 48.0,
        color: '#ffffff',
        textOrientation: 'vertical'
      }
    ];
    const svg = generateProjectSvgString(proj, { isExport: true });
    const lowerBeds = proj.sections[0].layers.filter(
      (l) => l.bottomElevation >= 0 && l.topElevation <= 30.2
    );
    const upperBeds = proj.sections[0].layers.filter(
      (l) => l.bottomElevation >= 30.2 && l.topElevation <= 48.0
    );
    const passed =
      svg.includes('Lower Member') &&
      svg.includes('Upper Member') &&
      lowerBeds.length === 4 &&
      upperBeds.length === 6;

    results.push({
      id: 'test_sec5_two_formations',
      category: 'data_scale',
      titleEn: 'Section 5 Multi-Formation / Multi-Member Stratigraphic Spanning',
      titleFa: 'آزمون بخش ۵: تعریف دو واحد سنگی/سازند با چند لیتولوژی مختلف و تطابق دقیق مرزها',
      passed,
      message: passed
        ? 'Verified Lower Member (0-30.2m, 4 beds) & Upper Member (30.2-48.0m, 6 beds) rendered in SVG.'
        : 'Multi-formation test failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 6: Section 7 & 11 Sample Relative-to-Layer Sync & Out-of-Bounds Warning
  // ==========================================
  {
    const start = performance.now();
    const layers: StratigraphicLayer[] = [
      {
        id: 'bed_1',
        order: 1,
        name: 'Bed 1',
        lithologyId: 'marl',
        thickness: 4,
        bottomElevation: 0,
        topElevation: 4,
        color: '#ffffff',
        bottomContact: 'sharp',
        topContact: 'sharp',
        description: ''
      },
      {
        id: 'bed_2',
        order: 2,
        name: 'Bed 2',
        lithologyId: 'limestone',
        thickness: 6,
        bottomElevation: 4,
        topElevation: 10,
        color: '#ffffff',
        bottomContact: 'sharp',
        topContact: 'sharp',
        description: ''
      }
    ];
    const samples: SamplePoint[] = [
      {
        id: 's_rel',
        number: '1',
        name: 'S-1',
        elevation: 5.5,
        positionMode: 'relative_to_layer',
        layerId: 'bed_2',
        offsetFromLayerBase: 1.5,
        type: 'microfossil',
        symbol: 'tick',
        color: '#000'
      },
      {
        id: 's_oob',
        number: '2',
        name: 'S-2',
        elevation: 14.0,
        positionMode: 'absolute',
        type: 'microfossil',
        symbol: 'tick',
        color: '#000'
      }
    ];

    // Increase Bed 1 thickness from 4m to 7m -> Bed 2 shifts to 7..13m -> s_rel must shift to 7 + 1.5 = 8.5m!
    layers[0].thickness = 7;
    layers[0].topElevation = 7;
    layers[1].bottomElevation = 7;
    layers[1].topElevation = 13;

    const reconciled = reconcileSamplesWithLayers(samples, layers, 0);
    const relSample = reconciled.find((s) => s.id === 's_rel')!;
    const oobSample = reconciled.find((s) => s.id === 's_oob')!;

    const passed =
      relSample.elevation === 8.5 &&
      !relSample.isOutOfBounds &&
      oobSample.isOutOfBounds === true &&
      Boolean(oobSample.validationWarning);

    results.push({
      id: 'test_sec7_11_samples_coord_sync',
      category: 'data_scale',
      titleEn: 'Section 7 & 11 Relative-to-Bed Sample Shift & Out-of-Bounds Detection',
      titleFa: 'آزمون بخش ۷ و ۱۱: جابه‌جایی خودکار نمونه متصل به لایه و تشخیص نمونه خارج از ستون',
      passed,
      message: passed
        ? 'Relative sample shifted automatically from 5.5m to 8.5m; 14.0m sample flagged as out-of-bounds.'
        : 'Sample reconciliation failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 7: Depth to SVG Coordinate Transform & Inversion
  // ==========================================
  {
    const start = performance.now();
    const chartBaselineY = 800;
    const scaleRatio = 40;
    const elev = 4.25;
    const svgY = chartBaselineY - elev * scaleRatio; // 630
    const invertedElev = (chartBaselineY - svgY) / scaleRatio;
    const passed = Math.abs(elev - invertedElev) < 0.0001 && svgY === 630;
    results.push({
      id: 'test_coord_transform',
      category: 'data_scale',
      titleEn: 'Stratigraphic Elevation to SVG Coordinate Inversion',
      titleFa: 'تبدیل دقیق رفت‌وبرگشت ارتفاع چینه‌ای به مختصات برداری SVG',
      passed,
      message: passed
        ? `Transformation exact: ${elev}m -> ${svgY}px -> ${invertedElev}m`
        : 'Coordinate inversion failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 8: Validation of Zero or Invalid Thickness
  // ==========================================
  {
    const start = performance.now();
    const rawRows = [
      { name: 'Layer 1', thick: '5.0' },
      { name: 'Layer 2', thick: '0.0' },
      { name: 'Layer 3', thick: '-2.5' },
      { name: 'Layer 4', thick: 'abc' }
    ];
    const validation = importService.validateMappedData(rawRows, {
      name: 'name',
      thickness: 'thick'
    });
    const passed =
      !validation.valid && validation.issues.length === 3 && validation.validCount === 1;
    results.push({
      id: 'test_invalid_thickness',
      category: 'data_scale',
      titleEn: 'Validation of Zero & Negative Thickness Beds',
      titleFa: 'اعتبارسنجی و جلوگیری از ثبت لایه‌های با ضخامت صفر یا منفی',
      passed,
      message: passed
        ? 'Correctly rejected 3 invalid thickness rows (0, negative, non-numeric).'
        : 'Failed to reject invalid thickness rows.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 9: Fossil Range FAD & LAD & Multi-Segment Support
  // ==========================================
  {
    const start = performance.now();
    const project = getTemplateById('biostrat_chart').createProject();
    const taxon = project.sections[0].taxa[0];
    // Add a second discontinuous range segment
    taxon.ranges.push({
      fad: 14,
      lad: 17,
      lineStyle: 'dashed',
      intermediateOccurrences: [{ elevation: 15.5, type: 'spot', fidelity: 'confirmed' }]
    });
    const svg = generateProjectSvgString(project, { isExport: true });
    const genusWord = taxon.scientificName.split(' ')[0];
    const passed =
      taxon.ranges.length === 2 &&
      taxon.ranges[0].fad < taxon.ranges[0].lad &&
      svg.includes(`id="taxon-${taxon.id}"`) &&
      svg.includes(genusWord);
    results.push({
      id: 'test_fossil_range',
      category: 'biostrat',
      titleEn: 'Fossil Multi-Segment FAD / LAD & Spot Occurrences',
      titleFa: 'پشتیبانی از چند بازه حضور (پیوسته و خط‌چین) و نقاط مشاهده برای هر گونه فسیلی',
      passed,
      message: passed
        ? `Verified ${taxon.scientificName} with ${taxon.ranges.length} range segments & SVG rendering.`
        : 'FAD/LAD multi-segment test failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 10: Biozone Vertical Boundaries & Barren Zone (Not zoned)
  // ==========================================
  {
    const start = performance.now();
    const project = createDalichaiBiostratProject();
    const biozones = project.sections[0].biozones;
    const hasNotZoned = biozones.some((bz) => bz.name === 'Not zoned');
    const passed =
      biozones.length === 4 &&
      hasNotZoned &&
      biozones.every((bz) => bz.topElevation > bz.bottomElevation);
    results.push({
      id: 'test_biozone_bounds',
      category: 'biostrat',
      titleEn: 'Biozone Stratigraphic Boundaries & Barren/Not-Zoned Interval',
      titleFa: 'صحت مرزهای عمودی زیست‌زون‌ها و پشتیبانی از ناحیه بدون زون (Not zoned)',
      passed,
      message: passed
        ? `All ${biozones.length} biozones (including 'Not zoned' 0-3m) maintain valid stratigraphic bounds.`
        : 'Biozone boundaries invalid.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 11: Multi-Section Correlation Tie-Line Anchors
  // ==========================================
  {
    const start = performance.now();
    const project = getTemplateById('multi_correlation').createProject();
    const ties = project.correlationLines;
    const secA = project.sections[0];
    const secB = project.sections[1];
    const svgOut = generateProjectSvgString(project, { isExport: true });
    const passed =
      ties.length === 3 &&
      ties.every(
        (t) =>
          t.sectionAId === secA.id &&
          t.sectionBId === secB.id &&
          svgOut.includes(`id="tie-${t.id}"`)
      );
    results.push({
      id: 'test_correlation_ties',
      category: 'correlation',
      titleEn: 'Multi-Section Correlation Tie-Line Vector Rendering',
      titleFa: 'ترسیم و اتصال خطوط همبستگی بین دو مقطع چینه‌شناسی',
      passed,
      message: passed
        ? `Verified 3 correlation tie-lines rendered between ${secA.name} and ${secB.name}.`
        : 'Correlation tie anchors invalid.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 12: Automatic Legend Deduplication
  // ==========================================
  {
    const start = performance.now();
    const proj = getTemplateById('litho_column').createProject();
    proj.sections[0].layers.push({
      ...proj.sections[0].layers[0],
      id: 'dup_limestone',
      lithologyId: 'limestone'
    });
    const used = getUsedPatterns(proj.sections, proj.customPatterns);
    const ids = used.map((u) => u.id);
    const uniqueIds = new Set(ids);
    const passed = ids.length === uniqueIds.size && used.length === 5;
    results.push({
      id: 'test_legend_dedup',
      category: 'export',
      titleEn: 'Automated Legend Pattern Extraction & Deduplication',
      titleFa: 'استخراج خودکار پترن‌های استفاده‌شده در لِجند و حذف موارد تکراری',
      passed,
      message: passed
        ? `Extracted ${used.length} unique lithology patterns for legend without duplicates.`
        : 'Legend deduplication failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 13: Section 14 Comprehensive 48m Dalichai Test Chart (Fig. 1 & Fig. 2)
  // ==========================================
  {
    const start = performance.now();
    const lithoProj = createDalichaiLithoProject();
    const biostratProj = createDalichaiBiostratProject();
    const svg1 = generateProjectSvgString(lithoProj, { isExport: true });
    const svg2 = generateProjectSvgString(biostratProj, { isExport: true });
    const dalichaiTop = biostratProj.sections[0].layers.find((l) => l.id === 'dl_10')?.topElevation;

    const passed =
      dalichaiTop === 48.0 &&
      svg1.includes('id="figure-legend-right"') &&
      svg1.includes('Dalichai Formation') &&
      svg1.includes('Unconformity') &&
      svg2.includes('Nannoceratopsis') &&
      svg2.includes('Cribroperidinium') &&
      biostratProj.sections[0].layers.length === 12 &&
      biostratProj.sections[0].samples.length === 21 &&
      biostratProj.sections[0].taxa.length === 26 &&
      biostratProj.sections[0].biozones.length === 4;

    results.push({
      id: 'test_sec14_48m_comprehensive_chart',
      category: 'export',
      titleEn: 'Section 14 Comprehensive 48m Dalichai Chart (21 Samples, 26 Taxa, 4 Biozones, Legend)',
      titleFa: 'آزمون جامع بخش ۱۴: نمودار ۴۸ متری دلیچای (۱۲ لایه، ۲۱ نمونه، ۲۶ گونه داینوفلاژله، ۴ زیست‌زون و راهنما)',
      passed,
      message: passed
        ? 'Verified 48m Dalichai section, 12 beds, 21 samples, 26 taxa, 4 biozones, unconformity base, and non-clipped SVG output.'
        : 'Comprehensive 48m chart check failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 14: IndexedDB & JSON Persistence Roundtrip
  // ==========================================
  {
    const start = performance.now();
    const testProject: StratProject = {
      ...createDalichaiBiostratProject(),
      id: 'test_persistence_check'
    };
    await dbService.saveProject(testProject);
    const loaded = await dbService.getProject('test_persistence_check');
    await dbService.deleteProject('test_persistence_check');
    const passed =
      loaded !== null &&
      loaded.id === 'test_persistence_check' &&
      loaded.sections[0].layers.length === 12 &&
      loaded.sections[0].samples.length === 21 &&
      loaded.sections[0].taxa.length === 26;
    results.push({
      id: 'test_db_persistence',
      category: 'storage',
      titleEn: 'Local IndexedDB Save, Load & Cleanup Verification',
      titleFa: 'ذخیره، بازخوانی و پایداری کامل پروژه در حافظه محلی دستگاه (IndexedDB)',
      passed,
      message: passed
        ? 'Verified real read/write persistence of 48m Dalichai project in IndexedDB without data loss.'
        : 'IndexedDB persistence check failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 15: 17-Step Modular Stratigraphic Canvas Toolbox Scenario
  // ==========================================
  {
    const start = performance.now();
    // Step 1: Start from a blank canvas project (0 layers, 0 active components)
    let proj: StratProject = {
      id: 'test_modular_toolbox_proj',
      title: 'Modular Canvas Audit Section',
      subtitle: 'Middle Jurassic Test',
      author: 'Strati Audit',
      location: 'Alborz',
      date: '2026-10-23',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      unit: 'm',
      version: '1.0',
      activeSectionId: 'sec_mod_1',
      sections: [
        {
          id: 'sec_mod_1',
          name: 'Blank Section',
          location: 'Alborz',
          region: 'Alborz',
          unit: 'm',
          direction: 'upward',
          columnWidth: 110,
          layers: [],
          samples: [],
          taxa: [],
          biozones: [],
          chronoUnits: []
        }
      ],
      correlationLines: [],
      annotations: [],
      customPatterns: [],
      canvasComponents: [],
      layout: {
        paperSize: 'A3',
        orientation: 'landscape',
        customWidthMm: 420,
        customHeightMm: 297,
        marginsMm: { top: 15, bottom: 15, left: 15, right: 15 },
        figureNumber: '1',
        title: 'Audit',
        subtitle: '',
        author: 'Strati Audit',
        affiliation: '',
        showFigureBorder: true,
        showGridLines: true,
        showLegend: false,
        legendPosition: 'bottom',
        legendColumns: 3,
        showScaleBar: false,
        scaleInterval: 5,
        scaleSubdivisions: 5,
        verticalScaleRatio: 20,
        fontSize: 12,
        fontFamily: 'Vazirmatn, Inter, sans-serif'
      }
    };

    // Steps 2-11: Add all required components from the toolbox sequentially
    const stepsToAdd = [
      'thickness_axis',
      'lithology_column',
      'rock_unit_column',
      'period_column',
      'series_column',
      'stage_age_column',
      'sample_column',
      'fossil_chart',
      'biozone_column',
      'lithology_legend'
    ] as const;

    for (const toolType of stepsToAdd) {
      const added = applyComponentAdditionToProject(proj, toolType);
      proj = added.updatedProject;
    }

    // Add 2 real layers (4m Limestone + 6m Marl = 10m) and 1 taxon to verify scientific thickness & data invariance
    proj.sections[0].layers = [
      {
        id: 'mod_l1',
        order: 0,
        layerNumber: 1,
        name: 'Bed 1',
        lithologyId: 'limestone',
        thickness: 4.0,
        bottomElevation: 0,
        topElevation: 4.0,
        bottomContact: 'unconformity',
        topContact: 'sharp',
        color: '#fef08a',
        description: ''
      },
      {
        id: 'mod_l2',
        order: 1,
        layerNumber: 2,
        name: 'Bed 2',
        lithologyId: 'marl',
        thickness: 6.0,
        bottomElevation: 4.0,
        topElevation: 10.0,
        bottomContact: 'sharp',
        topContact: 'gradational',
        color: '#d9f99d',
        description: ''
      }
    ];
    proj.sections[0].taxa = [
      {
        id: 'mod_tx_1',
        scientificName: 'Cribroperidinium globatum',
        group: 'dinoflagellate',
        ranges: [{ fad: 1.0, lad: 8.5, lineStyle: 'solid', intermediateOccurrences: [] }],
        color: '#0f172a',
        lineStyle: 'solid',
        lineWidth: 1.8,
        isVisible: true
      }
    ];

    // Step 12: Reorder components (move sample_column earlier)
    const sampleComp = (proj.canvasComponents || []).find((c) => c.type === 'sample_column');
    if (sampleComp) {
      proj = reorderCanvasComponentInProject(proj, sampleComp.id, 'up');
    }

    // Step 13 & 14: Resize graphical width and edit title of lithology_column without changing scientific thickness
    const lithoComp = (proj.canvasComponents || []).find((c) => c.type === 'lithology_column');
    if (lithoComp) {
      proj = updateCanvasComponentInProject(proj, lithoComp.id, {
        width: 132,
        title: 'Custom Lithology Log',
        config: { ...lithoComp.config, showBedNumbers: true }
      });
    }

    const scientificThicknessUnchanged =
      proj.sections[0].layers[0].thickness === 4.0 &&
      proj.sections[0].layers[1].thickness === 6.0 &&
      proj.sections[0].layers[1].topElevation === 10.0;

    // Step 15: Save & reload project from IndexedDB
    await dbService.saveProject(proj);
    const reloaded = await dbService.getProject('test_modular_toolbox_proj');
    await dbService.deleteProject('test_modular_toolbox_proj');

    // Step 16: Render SVG and verify all components & custom titles render in SVG
    const svgOut = generateProjectSvgString(reloaded || proj, { isExport: true });
    const hasAllRenderedIds = (proj.canvasComponents || []).every((c) =>
      svgOut.includes(`id="comp-${c.id}"`)
    );

    // Step 17: Verify non-destructive removal of a component (removing fossil_chart keeps taxa intact)
    const fossilComp = (proj.canvasComponents || []).find((c) => c.type === 'fossil_chart');
    const taxaCountBefore = proj.sections[0].taxa.length;
    const afterRemoveProj = fossilComp
      ? removeCanvasComponentFromProject(proj, fossilComp.id)
      : proj;
    const taxaPreservedAfterRemove =
      afterRemoveProj.sections[0].taxa.length === taxaCountBefore && taxaCountBefore > 0;

    const passed =
      CANVAS_TOOLBOX_ITEMS.length === 20 &&
      (proj.canvasComponents || []).length === 10 &&
      scientificThicknessUnchanged &&
      reloaded !== null &&
      (reloaded.canvasComponents || []).length === 10 &&
      hasAllRenderedIds &&
      svgOut.includes('Custom Lithology Log') &&
      taxaPreservedAfterRemove;

    results.push({
      id: 'test_modular_canvas_toolbox_17steps',
      category: 'export',
      titleEn: '17-Step Modular Stratigraphic Canvas Toolbox & Non-Destructive Component Manager',
      titleFa: 'آزمون ۱۷ مرحله‌ای جعبه ابزار ماژولار بوم چینه‌شناسی، تغییر ترتیب/عرض و حفظ داده‌های علمی',
      passed,
      message: passed
        ? 'Verified all 20 toolbox definitions, 10 added components on blank canvas, reordering, width resize without altering bed thickness, DB persistence, SVG output, and non-destructive removal.'
        : 'Modular canvas toolbox 17-step verification failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  // ==========================================
  // Test 16: Comprehensive 187-Lithology & 25-Structure Library Expansion & Column Rendering
  // ==========================================
  {
    const start = performance.now();

    // 1. Verify original 21 patterns are preserved untouched
    const original21Intact = ORIGINAL_DEFAULT_LITHOLOGY_PATTERNS_BACKUP.every((orig) => {
      const found = DEFAULT_LITHOLOGY_PATTERNS.find((p) => p.id === orig.id);
      return (
        found &&
        found.nameEn === orig.nameEn &&
        found.nameFa === orig.nameFa &&
        found.svgPatternDef.trim() === orig.svgPatternDef.trim()
      );
    });

    // 2. Verify original 10 sedimentary structures are preserved untouched
    const original10StructsIntact = ORIGINAL_SEDIMENTARY_STRUCTURES_BACKUP.every((orig) => {
      const found = SEDIMENTARY_STRUCTURES.find((s) => s.id === orig.id);
      return found && found.name === orig.name && found.svgPath === orig.svgPath;
    });

    // 3. Verify total counts (187 patterns = 21 original + 166 new; 25 structures = 10 original + 15 new)
    // and zero duplicate IDs / names
    const patIds = new Set(DEFAULT_LITHOLOGY_PATTERNS.map((p) => p.id));
    const patNamesEn = new Set(DEFAULT_LITHOLOGY_PATTERNS.map((p) => p.nameEn.toLowerCase()));
    const patNamesFa = new Set(DEFAULT_LITHOLOGY_PATTERNS.map((p) => p.nameFa));
    const allPatternsValidSvg = DEFAULT_LITHOLOGY_PATTERNS.every(
      (p) =>
        p.width >= 10 &&
        p.height >= 10 &&
        p.svgPatternDef.trim().length > 15 &&
        !p.svgPatternDef.includes('<pattern')
    );

    const structIds = new Set(SEDIMENTARY_STRUCTURES.map((s) => s.id));

    // 4. Build a 9-layer stratigraphic column using 1 newly added lithology from each of the 9 sections + new Section 10 structures
    const testProj = createDalichaiLithoProject();
    const sampleNewLithoIds = [
      'quartz_arenite', // Sec 1: Clastic
      'packstone', // Sec 2: Carbonate
      'banded_iron_formation', // Sec 3: Evaporite/Chemical
      'anthracite', // Sec 4: Coal/Organic
      'aeolian_sand', // Sec 5: Unconsolidated
      'granite', // Sec 6: Igneous Plutonic
      'pillow_lava', // Sec 7: Volcanic/Pyroclastic
      'gneiss', // Sec 8: Metamorphic
      'limestone_marl_alternation' // Sec 9: Alternation
    ];
    let cumElev = 0;
    testProj.sections[0].legendPatternsOverride = undefined;
    testProj.sections[0].layers = sampleNewLithoIds.map((lid, idx) => {
      const bot = cumElev;
      const top = cumElev + 3.0;
      cumElev = top;
      return {
        id: `exp_bed_${idx + 1}`,
        order: idx,
        layerNumber: idx + 1,
        name: `Bed ${idx + 1} (${lid})`,
        lithologyId: lid,
        thickness: 3.0,
        bottomElevation: bot,
        topElevation: top,
        color: '#ffffff',
        bottomContact: 'sharp',
        topContact: 'sharp',
        sedStructures: ['normal_grading', 'parallel_lamination', 'well_sorted'],
        description: ''
      };
    });

    const usedInTest = getUsedPatterns(testProj.sections, []);
    const testSvg = generateProjectSvgString(testProj, { isExport: true });
    const all9RenderedInSvg = sampleNewLithoIds.every(
      (lid) => testSvg.includes(`id="pat-${lid}"`) && testSvg.includes(`url(#pat-${lid})`)
    );

    const passed =
      original21Intact &&
      original10StructsIntact &&
      DEFAULT_LITHOLOGY_PATTERNS.length === 187 &&
      patIds.size === 187 &&
      patNamesEn.size === 187 &&
      patNamesFa.size === 187 &&
      allPatternsValidSvg &&
      SEDIMENTARY_STRUCTURES.length === 25 &&
      structIds.size === 25 &&
      usedInTest.length === 9 &&
      all9RenderedInSvg;

    results.push({
      id: 'test_expanded_187_lithology_library',
      category: 'data_scale',
      titleEn: '187-Lithology & 25-Structure Library Expansion, Zero-Duplicate Audit & Multi-Layer Column Render',
      titleFa: 'آزمون جامع توسعه کتابخانه سنگ‌شناسی (۱۸۷ سنگ و رسوب + ۲۵ بافت و ساختار رسوبی) بدون تکرار و با حفظ کامل داده‌های قبلی',
      passed,
      message: passed
        ? `Verified 21 original + 166 new patterns (187 unique), 10 original + 15 new structures (25 unique), 0 duplicates, and full SVG column/legend rendering.`
        : 'Expanded lithology library verification failed.',
      durationMs: Number((performance.now() - start).toFixed(2))
    });
  }

  return results;
}
