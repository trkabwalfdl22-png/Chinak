/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - 10 Pre-built Scientific Geological Templates
 * Scientifically authentic datasets for instant logging and demonstration
 */

import { StratProject, StratigraphicSection, StratigraphicLayer } from '../types/stratigraphy';
import { createDalichaiLithoProject, createDalichaiBiostratProject } from './dalichaiPresets';

export interface TemplateDefinition {
  id: string;
  nameEn: string;
  nameFa: string;
  category: string;
  descriptionEn: string;
  descriptionFa: string;
  createProject: () => StratProject;
}

const defaultLayout = {
  paperSize: 'A4' as const,
  orientation: 'portrait' as const,
  customWidthMm: 210,
  customHeightMm: 297,
  marginsMm: { top: 15, bottom: 15, left: 15, right: 15 },
  figureNumber: 'Fig. 1',
  title: 'Stratigraphic Log',
  subtitle: 'Measured geological succession',
  author: 'Geological Investigation Team',
  affiliation: 'Department of Geology & Paleontology',
  showFigureBorder: true,
  showGridLines: true,
  showLegend: true,
  legendPosition: 'bottom' as const,
  legendColumns: 4,
  showScaleBar: true,
  scaleInterval: 5,
  scaleSubdivisions: 5,
  verticalScaleRatio: 18,
  fontSize: 10,
  fontFamily: 'Inter, system-ui, sans-serif'
};

function recalculateElevations(layers: Omit<StratigraphicLayer, 'bottomElevation' | 'topElevation'>[]): StratigraphicLayer[] {
  let currentElev = 0;
  return layers.map((layer, index) => {
    const bottom = currentElev;
    const top = currentElev + layer.thickness;
    currentElev = top;
    return {
      ...layer,
      order: index,
      bottomElevation: Number(bottom.toFixed(2)),
      topElevation: Number(top.toFixed(2)),
    };
  });
}

export const SCIENTIFIC_TEMPLATES: TemplateDefinition[] = [
  // 0A. Dalichai Formation — Lithostratigraphic Column & Publication Legend (Image 1)
  {
    id: 'dalichai_litho_pub',
    nameEn: 'Dalichai Fm. — Advanced Lithostratigraphic Column & Legend',
    nameFa: 'سازند دلیچای — ستون سنگ‌چینه‌شناسی پیشرفته و لِجند مقاله (شکل ۱)',
    category: 'Publication (ISI)',
    descriptionEn: 'Middle Jurassic Dalichai Formation (0–48m) bounded by Shemshak and Lar formations, scalloped marl/limestone weathering profile, 21 sample ticks, and right-side Legend with Unconformity & 4m Scale bar.',
    descriptionFa: 'ستون سنگ‌چینه‌شناسی ۴۸ متری سازند دلیچای (ژوراسیک میانی) بین سازندهای شمشک و لار، با نیمرخ هوازدگی لوب‌دار مارن و آهک، ۲۱ تیک نمونه و لِجند کامل سمت راست (همراه با ناپیوستگی و مقیاس ۴ متری).',
    createProject: createDalichaiLithoProject
  },

  // 0B. Dalichai Formation — Dinoflagellate Cyst Biostratigraphic Range Chart (Image 2)
  {
    id: 'dalichai_biostrat_pub',
    nameEn: 'Dalichai Fm. — Dinoflagellate Biostratigraphic Range Chart (26 Taxa)',
    nameFa: 'سازند دلیچای — چارت زیست‌چینه‌شناسی داینوفلاژله‌ها و زون‌بندی (شکل ۲)',
    category: 'Biostratigraphy (ISI)',
    descriptionEn: 'Complete 26-species dinoflagellate cyst distribution chart (Late Bajocian–Callovian) with solid/dotted range lines, sample dots, vertical italic names above LAD, shaded biozone bands, and right-side Biozone column.',
    descriptionFa: 'چارت جامع پراکندگی ۲۶ گونه کیست داینوفلاژله سازند دلیچای (باژوسین پسین تا کالووین) با خطوط حضور پیوسته/نقطه‌چین، نقاط نمونه، نام‌های علمی عمودی بالای LAD، نوارهای خاکستری زیست‌زون و ستون بیوزون در سمت راست.',
    createProject: createDalichaiBiostratProject
  },

  // 1. Lithological Column
  {
    id: 'litho_column',
    nameEn: '1. Lithological Column',
    nameFa: '۱. ستون لیتولوژی استاندارد',
    category: 'Lithology',
    descriptionEn: 'Classic lithologic column with standard lithological patterns, bed numbers, thicknesses, and contact relationships.',
    descriptionFa: 'ستون لیتولوژی کلاسیک با الگوهای استاندارد سنگ‌شناسی، شماره لایه‌ها، ضخامت‌ها و روابط تماسی مرزها.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Bed 1', lithologyId: 'sandstone', thickness: 4.5, grainSize: 'm_sand', weatheringProfile: 0.8, color: '#fffbeb', bottomContact: 'sharp', topContact: 'gradational', description: 'Medium-grained quartzose sandstone, yellow-buff, cross-bedded' },
        { id: 'l2', order: 1, name: 'Bed 2', lithologyId: 'shale', thickness: 3.0, grainSize: 'clay', weatheringProfile: 0.35, color: '#e6ebed', bottomContact: 'gradational', topContact: 'sharp', description: 'Dark grey fissile shale with plant debris' },
        { id: 'l3', order: 2, name: 'Bed 3', lithologyId: 'limestone', thickness: 6.0, grainSize: 'silt', weatheringProfile: 0.75, color: '#f7f6f0', bottomContact: 'sharp', topContact: 'wavy', description: 'Thick-bedded bioclastic packstone, abundant brachiopods' },
        { id: 'l4', order: 3, name: 'Bed 4', lithologyId: 'marl', thickness: 3.5, grainSize: 'clay', weatheringProfile: 0.45, color: '#eef2ea', bottomContact: 'wavy', topContact: 'sharp', description: 'Greenish-grey soft marl with calcareous nodules' },
        { id: 'l5', order: 4, name: 'Bed 5', lithologyId: 'dolostone', thickness: 5.0, grainSize: 'f_sand', weatheringProfile: 0.85, color: '#fdf6ea', bottomContact: 'sharp', topContact: 'sharp', description: 'Massive buff dolostone with vuggy porosity' },
      ]);
      const sec: StratigraphicSection = {
        id: 'sec_1',
        name: 'Section 1 - Standard Succession',
        region: 'Central Geological Basin',
        formationName: 'Standard Succession',
        unit: 'm',
        direction: 'upward',
        columnWidth: 140,
        layers,
        samples: [
          { id: 's_std_1', number: 'ST-01', name: 'Sandstone Matrix', elevation: 2.0, type: 'thin_section', symbol: 'square', color: '#dc2626' },
          { id: 's_std_2', number: 'ST-02', name: 'Shale Microfossil', elevation: 6.0, type: 'microfossil', symbol: 'circle', color: '#2563eb' },
          { id: 's_std_3', number: 'ST-03', name: 'Limestone Packstone', elevation: 10.5, type: 'thin_section', symbol: 'square', color: '#dc2626' },
          { id: 's_std_4', number: 'ST-04', name: 'Marl Horizon', elevation: 15.0, type: 'microfossil', symbol: 'circle', color: '#2563eb' },
          { id: 's_std_5', number: 'ST-05', name: 'Dolostone Top', elevation: 19.5, type: 'geochem', symbol: 'diamond', color: '#16a34a' }
        ],
        taxa: [
          {
            id: 'tx_std_1',
            scientificName: 'Globigerinelloides blowi',
            authorReference: 'Bolli, 1959',
            group: 'foraminifera',
            nameFa: 'گلوبوژرینلوئیدس بلوی',
            ranges: [
              {
                fad: 3.0,
                lad: 12.5,
                lineStyle: 'solid',
                intermediateOccurrences: [
                  { elevation: 5.5, type: 'spot', fidelity: 'confirmed' },
                  { elevation: 9.0, type: 'spot', fidelity: 'confirmed' }
                ]
              }
            ],
            color: '#1e3a8a',
            lineWidth: 2.2,
            isVisible: true
          },
          {
            id: 'tx_std_2',
            scientificName: 'Hedbergella delrioensis',
            authorReference: 'Carsey, 1926',
            group: 'foraminifera',
            nameFa: 'هدبرگلا دلریوئنسیس',
            ranges: [
              {
                fad: 7.0,
                lad: 19.5,
                lineStyle: 'solid',
                intermediateOccurrences: [
                  { elevation: 11.0, type: 'spot', fidelity: 'confirmed' },
                  { elevation: 15.5, type: 'spot', fidelity: 'confirmed' }
                ]
              }
            ],
            color: '#065f46',
            lineWidth: 2.2,
            isVisible: true
          },
          {
            id: 'tx_std_3',
            scientificName: 'Rotalipora appenninica',
            authorReference: 'Renz, 1936',
            group: 'foraminifera',
            nameFa: 'روتاليپورا آپنينيکا',
            ranges: [
              {
                fad: 12.0,
                lad: 21.5,
                lineStyle: 'solid',
                intermediateOccurrences: [
                  { elevation: 14.0, type: 'spot', fidelity: 'confirmed' },
                  { elevation: 18.0, type: 'spot', fidelity: 'confirmed' }
                ]
              }
            ],
            color: '#6b21a8',
            lineWidth: 2.2,
            isVisible: true
          }
        ],
        biozones: [
          {
            id: 'bz_std_1',
            name: 'Globigerinelloides blowi\nInterval Zone',
            nameFa: 'زیست‌زون فاصله‌ای Globigerinelloides blowi',
            type: 'interval_zone',
            bottomElevation: 0.0,
            topElevation: 12.0,
            color: '#f1f5f9',
            opacity: 1
          },
          {
            id: 'bz_std_2',
            name: 'Rotalipora appenninica\nTotal Range Zone',
            nameFa: 'زیست‌زون دامنه کامل Rotalipora appenninica',
            type: 'range_zone',
            bottomElevation: 12.0,
            topElevation: 22.0,
            color: '#ffffff',
            opacity: 1
          }
        ],
        chronoUnits: [
          {
            id: 'cu_std_per_1',
            level: 'Period',
            columnHeader: 'Period',
            nameEn: 'Cretaceous',
            nameFa: 'کرتاسه',
            bottomElevation: 0.0,
            topElevation: 22.0,
            color: '#ffffff',
            textOrientation: 'vertical'
          },
          {
            id: 'cu_std_ser_1',
            level: 'Epoch',
            columnHeader: 'Series',
            nameEn: 'Lower Cretaceous',
            nameFa: 'کرتاسه پیشین',
            bottomElevation: 0.0,
            topElevation: 12.0,
            color: '#ffffff',
            textOrientation: 'vertical'
          },
          {
            id: 'cu_std_ser_2',
            level: 'Epoch',
            columnHeader: 'Series',
            nameEn: 'Upper Cretaceous',
            nameFa: 'کرتاسه پسین',
            bottomElevation: 12.0,
            topElevation: 22.0,
            color: '#ffffff',
            textOrientation: 'vertical'
          }
        ]
      };
      return {
        id: 'proj_litho_' + Date.now(),
        title: 'Standard Stratigraphic Column',
        author: 'Stratigraphy Team',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: {
          ...defaultLayout,
          title: 'Standard Stratigraphic Column',
          figureNumber: 'Fig. 1',
          showFossilChart: true,
          showBiozoneColumn: true,
          showChronoColumn: true,
          showSampleColumn: true
        },
        version: '1.0'
      };
    }
  },

  // 2. Stratigraphic Log
  {
    id: 'strat_log',
    nameEn: '2. Stratigraphic Log with Samples',
    nameFa: '۲. لاگ چینه شناسی با ستون نمونه‌برداری',
    category: 'Field Logging',
    descriptionEn: 'Field log with integrated sample points, petrographic thin-section markers, and sedimentary structures.',
    descriptionFa: 'لاگ صحرایی شامل نمونه‌های برداشته‌شده، نماد مقاطع نازک و ساختارهای رسوبی.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'L-01', lithologyId: 'conglomerate', thickness: 3.5, grainSize: 'conglomerate', weatheringProfile: 0.95, color: '#fef3c7', bottomContact: 'erosional', topContact: 'sharp', description: 'Basal conglomerate with rounded limestone pebbles', sedStructures: ['planar_cross_bedding'] },
        { id: 'l2', order: 1, name: 'L-02', lithologyId: 'calcareous_sandstone', thickness: 5.0, grainSize: 'c_sand', weatheringProfile: 0.8, color: '#fdfbf0', bottomContact: 'sharp', topContact: 'gradational', description: 'Coarse calcareous sandstone with trough cross-beds', sedStructures: ['trough_cross_bedding'] },
        { id: 'l3', order: 2, name: 'L-03', lithologyId: 'siltstone', thickness: 2.8, grainSize: 'silt', weatheringProfile: 0.45, color: '#edf2f4', bottomContact: 'gradational', topContact: 'sharp', description: 'Laminated siltstone with current ripple marks', sedStructures: ['ripple_marks'] },
        { id: 'l4', order: 3, name: 'L-04', lithologyId: 'cherty_limestone', thickness: 6.2, grainSize: 'm_sand', weatheringProfile: 0.9, color: '#f5f5f0', bottomContact: 'sharp', topContact: 'sharp', description: 'Dense micritic limestone with black chert nodules', sedStructures: ['nodules_concretions'] },
        { id: 'l5', order: 4, name: 'L-05', lithologyId: 'calcareous_shale', thickness: 4.0, grainSize: 'clay', weatheringProfile: 0.4, color: '#e9ecea', bottomContact: 'sharp', topContact: 'sharp', description: 'Calcareous shale with abundant bioturbation burrows', sedStructures: ['bioturbation_burrows'] },
      ]);
      const sec: StratigraphicSection = {
        id: 'sec_strat_log',
        name: 'Kangan - Dalan Transition Log',
        region: 'Persian Gulf Basin',
        formationName: 'Kangan Formation',
        unit: 'm',
        direction: 'upward',
        columnWidth: 150,
        layers,
        samples: [
          { id: 's1', number: 'KG-01', name: 'Basal Conglomerate Matrix', elevation: 1.5, type: 'thin_section', symbol: 'square', color: '#dc2626' },
          { id: 's2', number: 'KG-05', name: 'Cross-bedded Sandstone', elevation: 6.0, type: 'geochem', symbol: 'circle', color: '#2563eb' },
          { id: 's3', number: 'KG-08', name: 'Siltstone Horizon', elevation: 10.2, type: 'microfossil', symbol: 'triangle', color: '#16a34a' },
          { id: 's4', number: 'KG-12', name: 'Chert Lens Horizon', elevation: 14.5, type: 'thin_section', symbol: 'diamond', color: '#9333ea' },
          { id: 's5', number: 'KG-15', name: 'Bioturbated Shale', elevation: 19.0, type: 'isotope', symbol: 'star', color: '#d97706' },
        ],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      return {
        id: 'proj_strat_log_' + Date.now(),
        title: 'Stratigraphic Log with Horizon Sampling',
        author: 'Dr. M. Karimi',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Stratigraphic Log & Sampling Horizons', figureNumber: 'Fig. 2' },
        version: '1.0'
      };
    }
  },

  // 3. Sedimentary Section (Facies Analysis)
  {
    id: 'sed_section',
    nameEn: '3. Sedimentary Section (Facies Analysis)',
    nameFa: '۳. مقطع رسوب‌شناسی و تحلیل رخساره',
    category: 'Sedimentology',
    descriptionEn: 'Sedimentary log with realistic grain-size weathering curve from mud to conglomerate and environmental facies.',
    descriptionFa: 'لاگ رسوب‌شناسی با منحنی اندازه دانه از گل تا کنگلومرا و تفکیک رخساره‌های محیطی.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Facies A1', lithologyId: 'shale', thickness: 3.0, grainSize: 'clay', weatheringProfile: 0.35, color: '#e6ebed', bottomContact: 'sharp', topContact: 'gradational', description: 'Prodelta marine shale' },
        { id: 'l2', order: 1, name: 'Facies A2', lithologyId: 'siltstone', thickness: 2.5, grainSize: 'silt', weatheringProfile: 0.5, color: '#edf2f4', bottomContact: 'gradational', topContact: 'gradational', description: 'Distal delta front siltstone' },
        { id: 'l3', order: 2, name: 'Facies B1', lithologyId: 'sandstone', thickness: 4.0, grainSize: 'f_sand', weatheringProfile: 0.65, color: '#fffbeb', bottomContact: 'gradational', topContact: 'sharp', description: 'Proximal mouth bar fine sandstone' },
        { id: 'l4', order: 3, name: 'Facies B2', lithologyId: 'sandstone', thickness: 4.5, grainSize: 'c_sand', weatheringProfile: 0.85, color: '#fef3c7', bottomContact: 'sharp', topContact: 'erosional', description: 'Distributary channel coarse sandstone' },
        { id: 'l5', order: 4, name: 'Facies C1', lithologyId: 'conglomerate', thickness: 2.0, grainSize: 'conglomerate', weatheringProfile: 1.0, color: '#fde68a', bottomContact: 'erosional', topContact: 'unconformity', description: 'Channel lag gravel conglomerate' },
        { id: 'l6', order: 5, name: 'Facies D1', lithologyId: 'mudstone', thickness: 3.5, grainSize: 'clay', weatheringProfile: 0.35, color: '#e2e8f0', bottomContact: 'unconformity', topContact: 'sharp', description: 'Overbank floodplain mudstone with mudcracks' },
      ]);
      const sec: StratigraphicSection = {
        id: 'sec_sed',
        name: 'Deltaic Progradation Sequence',
        region: 'Tabas Block',
        formationName: 'Nayband Formation',
        unit: 'm',
        direction: 'upward',
        columnWidth: 160,
        layers,
        samples: [],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      return {
        id: 'proj_sed_' + Date.now(),
        title: 'Sedimentary Facies Succession',
        author: 'Sedimentology Research Lab',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Sedimentary Section & Facies Profile', figureNumber: 'Fig. 3' },
        version: '1.0'
      };
    }
  },

  // 4. Biostratigraphic Range Chart
  {
    id: 'biostrat_chart',
    nameEn: '4. Biostratigraphic Range Chart',
    nameFa: '۴. چارت زیست‌چینه‌شناسی و بازه فسیل‌ها',
    category: 'Biostratigraphy',
    descriptionEn: 'Fossil range chart plotting First and Last Appearance Datums (FAD/LAD) and intermediate occurrence horizons.',
    descriptionFa: 'نمودار بازه پراکندگی عمودی فسیل‌ها با نمایش دقیق سطوح ظهور (FAD) و انقراض (LAD).',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Zone 1 Strata', lithologyId: 'marl', thickness: 5.0, weatheringProfile: 0.5, color: '#eef2ea', bottomContact: 'sharp', topContact: 'sharp', description: 'Marly interval with planktic forams' },
        { id: 'l2', order: 1, name: 'Zone 2 Strata', lithologyId: 'limestone', thickness: 6.0, weatheringProfile: 0.8, color: '#f7f6f0', bottomContact: 'sharp', topContact: 'gradational', description: 'Fossiliferous limestone' },
        { id: 'l3', order: 2, name: 'Zone 3 Strata', lithologyId: 'calcareous_marl', thickness: 7.0, weatheringProfile: 0.6, color: '#f2f3ea', bottomContact: 'gradational', topContact: 'sharp', description: 'Marl-limestone interbeds' },
        { id: 'l4', order: 3, name: 'Zone 4 Strata', lithologyId: 'argillaceous_limestone', thickness: 6.0, weatheringProfile: 0.75, color: '#edece6', bottomContact: 'sharp', topContact: 'sharp', description: 'Argillaceous beds with microfauna' },
      ]);
      const taxa = [
        {
          id: 'tax_1',
          scientificName: 'Globotruncana ventricosa',
          authorReference: 'White, 1928',
          group: 'foraminifera' as const,
          nameFa: 'گلوبوترونکانا ونتریکوزا',
          ranges: [{ fad: 2.0, lad: 16.5, intermediateOccurrences: [{ elevation: 5.0, type: 'spot' as const, fidelity: 'confirmed' as const }, { elevation: 11.2, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#2563eb',
          lineWidth: 2.5,
          isVisible: true
        },
        {
          id: 'tax_2',
          scientificName: 'Radotruncana calcarata',
          authorReference: 'Herm, 1962',
          group: 'foraminifera' as const,
          nameFa: 'رادوترونکانا کالکاراتا',
          ranges: [{ fad: 9.0, lad: 13.5, intermediateOccurrences: [{ elevation: 11.0, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#dc2626',
          lineWidth: 3,
          isVisible: true
        },
        {
          id: 'tax_3',
          scientificName: 'Globotruncanita stuarti',
          authorReference: 'de Lapparent, 1918',
          group: 'foraminifera' as const,
          nameFa: 'گلوبوترونکانیتا استوآرتی',
          ranges: [{ fad: 12.0, lad: 24.0, intermediateOccurrences: [{ elevation: 18.0, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#16a34a',
          lineWidth: 2.5,
          isVisible: true
        },
        {
          id: 'tax_4',
          scientificName: 'Contusotruncana contusa',
          authorReference: 'Cushman, 1926',
          group: 'foraminifera' as const,
          nameFa: 'کونتوسوترونکانا کونتوزا',
          ranges: [{ fad: 17.5, lad: 23.5, isFadInferred: true, intermediateOccurrences: [{ elevation: 20.0, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#9333ea',
          lineWidth: 2.5,
          isVisible: true
        }
      ];
      const sec: StratigraphicSection = {
        id: 'sec_biostrat',
        name: 'Campanian-Maastrichtian Biostratigraphic Section',
        region: 'Kopet Dagh Basin',
        formationName: 'Abtalkh Formation',
        unit: 'm',
        direction: 'upward',
        columnWidth: 100,
        layers,
        samples: [],
        taxa,
        biozones: [],
        chronoUnits: []
      };
      return {
        id: 'proj_biostrat_' + Date.now(),
        title: 'Planktic Foraminiferal Range Chart',
        author: 'Paleontology Section',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Biostratigraphic Range Chart of Abtalkh Formation', figureNumber: 'Fig. 4', legendColumns: 3 },
        version: '1.0'
      };
    }
  },

  // 5. Combined Stratigraphy & Fossil Range Chart
  {
    id: 'combined_strat_bio',
    nameEn: '5. Combined Stratigraphy & Fossil Ranges',
    nameFa: '۵. نمودار ترکیبی چینه شناسی و فسیل‌ها',
    category: 'Integrated Stratigraphy',
    descriptionEn: 'Unified geological column with lithology, sample points, and parallel fossil range columns on a shared vertical scale.',
    descriptionFa: 'ستون یکپارچه با نمایش همزمان لیتولوژی، افق‌های نمونه‌برداری و بازه فسیل‌ها روی یک محور مشترک.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Lower Sarvak', lithologyId: 'limestone', thickness: 6.0, grainSize: 'm_sand', weatheringProfile: 0.8, color: '#f7f6f0', bottomContact: 'sharp', topContact: 'gradational', description: 'Massive rudist limestone' },
        { id: 'l2', order: 1, name: 'Middle Marly Sarvak', lithologyId: 'marl', thickness: 4.0, grainSize: 'clay', weatheringProfile: 0.45, color: '#eef2ea', bottomContact: 'gradational', topContact: 'sharp', description: 'Nodular ammonitiferous marl' },
        { id: 'l3', order: 2, name: 'Upper Cherty Sarvak', lithologyId: 'cherty_limestone', thickness: 7.0, grainSize: 'silt', weatheringProfile: 0.85, color: '#f5f5f0', bottomContact: 'sharp', topContact: 'unconformity', description: 'Bioclastic limestone with chert nodules' },
        { id: 'l4', order: 3, name: 'Ilam Basal Beds', lithologyId: 'argillaceous_limestone', thickness: 5.0, grainSize: 'f_sand', weatheringProfile: 0.7, color: '#edece6', bottomContact: 'unconformity', topContact: 'sharp', description: 'Pelagic wackestone with inoceramids' },
      ]);
      const samples = [
        { id: 's1', number: 'SK-01', name: 'Rudist floatstone', elevation: 2.5, type: 'macrofossil' as const, symbol: 'square' as const, color: '#e11d48' },
        { id: 's2', number: 'SK-04', name: 'Ammonite zone marker', elevation: 7.5, type: 'macrofossil' as const, symbol: 'star' as const, color: '#2563eb' },
        { id: 's3', number: 'SK-08', name: 'Chert band', elevation: 13.0, type: 'thin_section' as const, symbol: 'diamond' as const, color: '#059669' },
        { id: 's4', number: 'IL-02', name: 'Disconformity base', elevation: 17.5, type: 'geochem' as const, symbol: 'circle' as const, color: '#d97706' },
      ];
      const taxa = [
        {
          id: 'tax_rudist',
          scientificName: 'Vaccinites corbaricus',
          group: 'macrofossil' as const,
          ranges: [{ fad: 1.0, lad: 6.0, intermediateOccurrences: [{ elevation: 3.5, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#d97706',
          lineWidth: 2.5,
          isVisible: true
        },
        {
          id: 'tax_rotal',
          scientificName: 'Rotalipora cushmani',
          group: 'foraminifera' as const,
          ranges: [{ fad: 6.0, lad: 10.0, intermediateOccurrences: [{ elevation: 8.0, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#2563eb',
          lineWidth: 2.5,
          isVisible: true
        },
        {
          id: 'tax_white',
          scientificName: 'Whiteinella archaeocretacea',
          group: 'foraminifera' as const,
          ranges: [{ fad: 9.5, lad: 16.5, intermediateOccurrences: [{ elevation: 12.0, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#16a34a',
          lineWidth: 2.5,
          isVisible: true
        },
        {
          id: 'tax_dicarin',
          scientificName: 'Dicarinella concavata',
          group: 'foraminifera' as const,
          ranges: [{ fad: 17.0, lad: 22.0, intermediateOccurrences: [{ elevation: 19.5, type: 'spot' as const, fidelity: 'confirmed' as const }] }],
          color: '#9333ea',
          lineWidth: 2.5,
          isVisible: true
        }
      ];
      const sec: StratigraphicSection = {
        id: 'sec_combined',
        name: 'Sarvak - Ilam Boundary Section',
        region: 'Fars Province, Iran',
        formationName: 'Sarvak & Ilam Formations',
        unit: 'm',
        direction: 'upward',
        columnWidth: 120,
        layers,
        samples,
        taxa,
        biozones: [],
        chronoUnits: []
      };
      return {
        id: 'proj_comb_' + Date.now(),
        title: 'Integrated Stratigraphic & Biostratigraphic Chart',
        author: 'Zagros Stratigraphy Group',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Integrated Litho-Biostratigraphic Column', figureNumber: 'Fig. 5', orientation: 'landscape', paperSize: 'A4' },
        version: '1.0'
      };
    }
  },

  // 6. Stratigraphic Column with Biozones & Chronostratigraphy
  {
    id: 'biozones_chrono',
    nameEn: '6. Column with Biozones & Chronostratigraphy',
    nameFa: '۶. ستون چینه شناسی با زیست‌زون‌ها و مقیاس زمانی',
    category: 'Chronostratigraphy',
    descriptionEn: 'Multi-column chart showing Stage, Formation, Member, Biozone Interval/Range zones, and Lithology.',
    descriptionFa: 'نمودار چندستونی شامل اشکوب، سازند، بخش، زیست‌زون‌ها و ستون لیتولوژی.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Lower Member', lithologyId: 'shale', thickness: 6.0, weatheringProfile: 0.4, color: '#e6ebed', bottomContact: 'sharp', topContact: 'gradational', description: 'Dark marine shale' },
        { id: 'l2', order: 1, name: 'Middle Member', lithologyId: 'limestone', thickness: 8.0, weatheringProfile: 0.8, color: '#f7f6f0', bottomContact: 'gradational', topContact: 'sharp', description: 'Orbitolina-bearing limestone' },
        { id: 'l3', order: 2, name: 'Upper Member', lithologyId: 'marl', thickness: 7.0, weatheringProfile: 0.45, color: '#eef2ea', bottomContact: 'sharp', topContact: 'sharp', description: 'Pelagic marls with echinoids' },
        { id: 'l4', order: 3, name: 'Top Carbonate', lithologyId: 'dolostone', thickness: 5.0, weatheringProfile: 0.85, color: '#fdf6ea', bottomContact: 'sharp', topContact: 'sharp', description: 'Sucrosic dolomite' },
      ]);
      const biozones = [
        { id: 'bz1', name: 'Palorbitolina lenticularis Zone', nameFa: 'زون پال‌اوربیتولینا لنتیکولاریس', type: 'range_zone' as const, bottomElevation: 0, topElevation: 6.0, taxonIds: [], color: '#93c5fd', opacity: 0.25, description: 'Early Aptian index zone' },
        { id: 'bz2', name: 'Mesorbitolina parva Interval Zone', nameFa: 'زون فاصله‌ای مزواوربیتولینا پاروا', type: 'interval_zone' as const, bottomElevation: 6.0, topElevation: 14.0, taxonIds: [], color: '#86efac', opacity: 0.25, description: 'Late Aptian assemblage' },
        { id: 'bz3', name: 'Mesorbitolina texana Range Zone', nameFa: 'زون بازه‌ای مزواوربیتولینا تگزانا', type: 'range_zone' as const, bottomElevation: 14.0, topElevation: 21.0, taxonIds: [], color: '#fde047', opacity: 0.25, description: 'Early Albian stage biozone' },
        { id: 'bz4', name: 'Favusella washitensis Abundance Zone', nameFa: 'زون فراوانی فاووسلا واشیتنسیس', type: 'abundance_zone' as const, bottomElevation: 21.0, topElevation: 26.0, taxonIds: [], color: '#fca5a5', opacity: 0.25, description: 'Middle Albian flooding event' }
      ];
      const chronoUnits = [
        { id: 'cu1', level: 'Stage' as const, nameEn: 'Aptian', nameFa: 'آپتین', bottomElevation: 0, topElevation: 14.0, color: '#b3de89' },
        { id: 'cu2', level: 'Stage' as const, nameEn: 'Albian', nameFa: 'آلبین', bottomElevation: 14.0, topElevation: 26.0, color: '#a6d875' },
        { id: 'cu3', level: 'Formation' as const, nameEn: 'Dariyan Fm.', nameFa: 'سازند داریان', bottomElevation: 0, topElevation: 21.0, color: '#e0f2fe' },
        { id: 'cu4', level: 'Formation' as const, nameEn: 'Kazhdumi Fm.', nameFa: 'سازند کژدمی', bottomElevation: 21.0, topElevation: 26.0, color: '#fef3c7' }
      ];
      const sec: StratigraphicSection = {
        id: 'sec_biochrono',
        name: 'Dariyan - Kazhdumi Type Section',
        region: 'Fars Province',
        formationName: 'Dariyan / Kazhdumi',
        unit: 'm',
        direction: 'upward',
        columnWidth: 120,
        layers,
        samples: [],
        taxa: [],
        biozones,
        chronoUnits
      };
      return {
        id: 'proj_biochrono_' + Date.now(),
        title: 'Chronostratigraphic & Biozone Succession',
        author: 'Dr. A. Hosseini',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Stratigraphic Column with Biozones & Chronostratigraphy', figureNumber: 'Fig. 6', orientation: 'landscape', paperSize: 'A4' },
        version: '1.0'
      };
    }
  },

  // 7. Multiple Section Correlation
  {
    id: 'multi_correlation',
    nameEn: '7. Multiple Section Correlation',
    nameFa: '۷. همبستگی چند مقطع چینه شناسی',
    category: 'Correlation',
    descriptionEn: 'Side-by-side comparative cross-section of two or more logs with datum alignment and correlation tie-lines.',
    descriptionFa: 'مقایسه همزمان دو یا چند ستون چینه شناسی با تراز افق مبنا و خطوط همبستگی بین لایه‌ها.',
    createProject: () => {
      const layersSecA = recalculateElevations([
        { id: 'la1', order: 0, name: 'Bed A-1 (Shale)', lithologyId: 'shale', thickness: 4.0, weatheringProfile: 0.4, color: '#e6ebed', bottomContact: 'sharp', topContact: 'sharp', description: 'Basin floor shales' },
        { id: 'la2', order: 1, name: 'Bed A-2 (Limestone Marker)', lithologyId: 'limestone', thickness: 5.0, weatheringProfile: 0.8, color: '#f7f6f0', bottomContact: 'sharp', topContact: 'sharp', description: 'Regional key marker bed' },
        { id: 'la3', order: 2, name: 'Bed A-3 (Marl)', lithologyId: 'marl', thickness: 6.0, weatheringProfile: 0.45, color: '#eef2ea', bottomContact: 'sharp', topContact: 'gradational', description: 'Pelagic marls' },
        { id: 'la4', order: 3, name: 'Bed A-4 (Upper Carbonate)', lithologyId: 'cherty_limestone', thickness: 5.0, weatheringProfile: 0.85, color: '#f5f5f0', bottomContact: 'gradational', topContact: 'unconformity', description: 'Shoal facies' },
      ]);
      const layersSecB = recalculateElevations([
        { id: 'lb1', order: 0, name: 'Bed B-1 (Sandstone)', lithologyId: 'sandstone', thickness: 6.0, weatheringProfile: 0.75, color: '#fffbeb', bottomContact: 'sharp', topContact: 'sharp', description: 'Proximal deltaic sandstone' },
        { id: 'lb2', order: 1, name: 'Bed B-2 (Limestone Marker)', lithologyId: 'limestone', thickness: 3.5, weatheringProfile: 0.8, color: '#f7f6f0', bottomContact: 'sharp', topContact: 'sharp', description: 'Thinned shelfward marker bed' },
        { id: 'lb3', order: 2, name: 'Bed B-3 (Silty Marl)', lithologyId: 'silty_marl', thickness: 4.5, weatheringProfile: 0.5, color: '#eaede4', bottomContact: 'sharp', topContact: 'gradational', description: 'Silty shelf marl' },
        { id: 'lb4', order: 3, name: 'Bed B-4 (Conglomerate)', lithologyId: 'conglomerate', thickness: 7.0, weatheringProfile: 0.95, color: '#fef3c7', bottomContact: 'gradational', topContact: 'unconformity', description: 'Coarse alluvial influx' },
      ]);
      const secA: StratigraphicSection = {
        id: 'sec_basin',
        name: 'Section 1 - Distal Basin',
        region: 'Central Basin',
        formationName: 'Khangiran Fm.',
        unit: 'm',
        direction: 'upward',
        columnWidth: 120,
        layers: layersSecA,
        samples: [],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      const secB: StratigraphicSection = {
        id: 'sec_shelf',
        name: 'Section 2 - Proximal Shelf',
        region: 'Basin Margin',
        formationName: 'Khangiran Fm.',
        unit: 'm',
        direction: 'upward',
        columnWidth: 120,
        layers: layersSecB,
        samples: [],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      const correlationLines = [
        {
          id: 'tie_1',
          name: 'Base of Section Datum',
          color: '#64748b',
          style: 'dotted' as const,
          width: 1.5,
          sectionAId: secA.id,
          elevationA: 0,
          sectionBId: secB.id,
          elevationB: 0,
          notes: 'Correlated basal surface'
        },
        {
          id: 'tie_2',
          name: 'Limestone Key Marker Bed (Top)',
          color: '#2563eb',
          style: 'solid' as const,
          width: 2.5,
          sectionAId: secA.id,
          elevationA: 9.0, // top of Bed A-2 (4 + 5)
          sectionBId: secB.id,
          elevationB: 9.5, // top of Bed B-2 (6 + 3.5)
          isMarkerHorizon: true,
          horizonType: 'lithologic_contact' as const,
          notes: 'Regional isochronous marine flooding horizon'
        },
        {
          id: 'tie_3',
          name: 'Regional Unconformity Surface',
          color: '#dc2626',
          style: 'dashed' as const,
          width: 2.5,
          sectionAId: secA.id,
          elevationA: 20.0,
          sectionBId: secB.id,
          elevationB: 21.0,
          isMarkerHorizon: true,
          horizonType: 'unconformity' as const,
          notes: 'Subaerial unconformity surface'
        }
      ];
      return {
        id: 'proj_corr_' + Date.now(),
        title: 'Stratigraphic Correlation Cross-Section',
        author: 'Regional Basin Analysis Group',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [secA, secB],
        activeSectionId: secA.id,
        correlationLines,
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Stratigraphic Cross-Section & Facies Correlation', figureNumber: 'Fig. 7', orientation: 'landscape', paperSize: 'A3', verticalScaleRatio: 16 },
        version: '1.0'
      };
    }
  },

  // 8. Publication Figure
  {
    id: 'publication_fig',
    nameEn: '8. Publication Figure (Journal Ready)',
    nameFa: '۸. شکل آماده مقاله علمی (ISI / مجله)',
    category: 'Publication',
    descriptionEn: 'High-contrast black & white friendly layout with strict typographic hierarchy, neat borders, and caption.',
    descriptionFa: 'چیدمان استاندارد مقالات بین‌المللی با کنتراست بالا، حاشیه مرتب، مقیاس و کادر توضیحات شکل.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Unit A', lithologyId: 'shale', thickness: 3.0, weatheringProfile: 0.35, color: '#f8fafc', bottomContact: 'sharp', topContact: 'gradational', description: 'Organic-rich dark shale' },
        { id: 'l2', order: 1, name: 'Unit B', lithologyId: 'sandstone', thickness: 5.5, weatheringProfile: 0.75, color: '#fdfbf0', bottomContact: 'gradational', topContact: 'sharp', description: 'Fine-grained quartz arenite' },
        { id: 'l3', order: 2, name: 'Unit C', lithologyId: 'limestone', thickness: 7.0, weatheringProfile: 0.85, color: '#f8fafc', bottomContact: 'sharp', topContact: 'wavy', description: 'Peloidal skeletal grainstone' },
        { id: 'l4', order: 3, name: 'Unit D', lithologyId: 'dolostone', thickness: 4.5, weatheringProfile: 0.9, color: '#ffffff', bottomContact: 'wavy', topContact: 'sharp', description: 'Finely crystalline dolostone' },
      ]);
      const sec: StratigraphicSection = {
        id: 'sec_pub',
        name: 'Type Section 1',
        region: 'Alborz Mountain Range',
        formationName: 'Mila Formation',
        unit: 'm',
        direction: 'upward',
        columnWidth: 130,
        layers,
        samples: [
          { id: 's1', number: 'ML-02', name: 'Trilobite biofacies', elevation: 2.0, type: 'macrofossil' as const, symbol: 'circle' as const, color: '#000000' },
          { id: 's2', number: 'ML-09', name: 'Grainstone facies', elevation: 11.5, type: 'thin_section' as const, symbol: 'square' as const, color: '#000000' }
        ],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      return {
        id: 'proj_pub_' + Date.now(),
        title: 'Publication Figure - Mila Formation Succession',
        author: 'N. Mohammadi, PhD',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Stratigraphic Log of the Cambrian Succession', figureNumber: 'Figure 4', subtitle: 'Detailed vertical profile of the Mila Formation showing lithofacies and sample horizons' },
        version: '1.0'
      };
    }
  },

  // 9. Thesis Figure
  {
    id: 'thesis_fig',
    nameEn: '9. Thesis Figure (Full Page Report)',
    nameFa: '۹. شکل پایان‌نامه و گزارش دانشگاهی',
    category: 'Academic',
    descriptionEn: 'Full-page comprehensive thesis layout with institutional header, stage, formation, biozone, and detailed legend.',
    descriptionFa: 'صفحه کامل پایان‌نامه با سربرگ دانشگاهی، ستون اشکوب و سازند، زیست‌زون و لِجند کامل.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Layer 101', lithologyId: 'shale', thickness: 4.0, weatheringProfile: 0.4, color: '#e6ebed', bottomContact: 'sharp', topContact: 'sharp', description: 'Pyritic black shale' },
        { id: 'l2', order: 1, name: 'Layer 102', lithologyId: 'calcareous_shale', thickness: 3.5, weatheringProfile: 0.5, color: '#e9ecea', bottomContact: 'sharp', topContact: 'gradational', description: 'Calcareous mudstone interbeds' },
        { id: 'l3', order: 2, name: 'Layer 103', lithologyId: 'limestone', thickness: 6.5, weatheringProfile: 0.8, color: '#f7f6f0', bottomContact: 'gradational', topContact: 'sharp', description: 'Skeletal wackestone/packstone' },
        { id: 'l4', order: 3, name: 'Layer 104', lithologyId: 'cherty_limestone', thickness: 5.5, weatheringProfile: 0.85, color: '#f5f5f0', bottomContact: 'sharp', topContact: 'sharp', description: 'Cherty limestone bed' },
        { id: 'l5', order: 4, name: 'Layer 105', lithologyId: 'marl', thickness: 4.5, weatheringProfile: 0.45, color: '#eef2ea', bottomContact: 'sharp', topContact: 'sharp', description: 'Foraminiferal marl' },
      ]);
      const sec: StratigraphicSection = {
        id: 'sec_thesis',
        name: 'Tang-e-Haft Section',
        region: 'Lorestan Zone',
        formationName: 'Garau Formation',
        unit: 'm',
        direction: 'upward',
        columnWidth: 120,
        layers,
        samples: [],
        taxa: [],
        biozones: [],
        chronoUnits: [
          { id: 'c1', level: 'Stage', nameEn: 'Barremian', nameFa: 'بارمین', bottomElevation: 0, topElevation: 14.0, color: '#bfe39c' },
          { id: 'c2', level: 'Stage', nameEn: 'Aptian', nameFa: 'آپتین', bottomElevation: 14.0, topElevation: 24.0, color: '#b3de89' }
        ]
      };
      return {
        id: 'proj_thesis_' + Date.now(),
        title: 'MSc Thesis - Stratigraphy of Garau Formation',
        author: 'Fatemeh Alizadeh',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: {
          ...defaultLayout,
          title: 'Stratigraphic Succession of the Garau Formation in Lorestan',
          subtitle: 'MSc Thesis in Stratigraphy & Paleontology - Supervisor: Prof. K. Moradi',
          figureNumber: 'Fig. 3.4',
          affiliation: 'Faculty of Earth Sciences, Shahid Beheshti University'
        },
        version: '1.0'
      };
    }
  },

  // 10. Field Section
  {
    id: 'field_section',
    nameEn: '10. Field Section (Quick Outcrop Logging)',
    nameFa: '۱۰. لاگ صحرایی برداشت رخدادهای رخنمون',
    category: 'Field Logging',
    descriptionEn: 'Streamlined field logger layout for quick capture of bed thicknesses, contact geometries, and field notes.',
    descriptionFa: 'چیدمان سریع صحرایی برای ثبت مستقیم لایه‌ها در رخنمون با یادداشت‌های توصیفی و نوع مرزها.',
    createProject: () => {
      const layers = recalculateElevations([
        { id: 'l1', order: 0, name: 'Outcrop Bed 1', lithologyId: 'sandstone', thickness: 3.2, grainSize: 'm_sand', weatheringProfile: 0.8, color: '#fffbeb', bottomContact: 'sharp', topContact: 'gradational', description: 'Yellow weathering sandstone, cliff-forming' },
        { id: 'l2', order: 1, name: 'Outcrop Bed 2', lithologyId: 'shale', thickness: 2.1, grainSize: 'clay', weatheringProfile: 0.35, color: '#e6ebed', bottomContact: 'gradational', topContact: 'sharp', description: 'Recessive shale slope' },
        { id: 'l3', order: 2, name: 'Outcrop Bed 3', lithologyId: 'limestone', thickness: 4.8, grainSize: 'silt', weatheringProfile: 0.85, color: '#f7f6f0', bottomContact: 'sharp', topContact: 'erosional', description: 'Hard ledge limestone with coral fragments' },
        { id: 'l4', order: 3, name: 'Outcrop Bed 4', lithologyId: 'breccia', thickness: 1.8, grainSize: 'breccia', weatheringProfile: 0.9, color: '#fef3c7', bottomContact: 'erosional', topContact: 'sharp', description: 'Collapse breccia horizon' },
      ]);
      const sec: StratigraphicSection = {
        id: 'sec_field',
        name: 'Outcrop Traverse Station 4',
        region: 'Central Alborz',
        formationName: 'Mobarak Formation',
        unit: 'm',
        direction: 'upward',
        columnWidth: 130,
        layers,
        samples: [],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      return {
        id: 'proj_field_' + Date.now(),
        title: 'Field Outcrop Log - Station 4',
        author: 'Field Expedition 2026',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        sections: [sec],
        activeSectionId: sec.id,
        correlationLines: [],
        customPatterns: [],
        layout: { ...defaultLayout, title: 'Field Logging Traverse - Outcrop Station 4', figureNumber: 'Station 4 Log' },
        version: '1.0'
      };
    }
  }
];
