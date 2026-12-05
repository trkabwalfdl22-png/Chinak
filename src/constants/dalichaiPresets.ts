/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Authentic Dalichai Formation Reference Presets (Middle Jurassic, Alborz)
 * Exact mathematical & graphical reconstructions of the two publication figures:
 * 1. Lithostratigraphic Column with Scalloped Weathering Profile & Right-Side Legend
 * 2. High-Resolution Dinoflagellate Cyst Biostratigraphic Range Chart (26 Taxa & 4 Biozones)
 */

import { StratProject, StratigraphicLayer, SamplePoint, FossilTaxon } from '../types/stratigraphy';

const DALICHAI_LAYERS: StratigraphicLayer[] = [
  {
    id: 'dl_0',
    order: 0,
    name: 'Shemshak Basal Siltstone',
    lithologyId: 'siltstone',
    thickness: 3.0,
    bottomElevation: -3.0,
    topElevation: 0.0,
    weatheringProfile: 0.72,
    edgeStyle: 'straight',
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'unconformity',
    description: 'Uppermost Shemshak Formation siltstone bounded at top by basal Middle Jurassic unconformity'
  },
  {
    id: 'dl_1',
    order: 1,
    name: 'Basal Calcareous Sandstone',
    lithologyId: 'calcareous_sandstone',
    thickness: 1.2,
    bottomElevation: 0.0,
    topElevation: 1.2,
    weatheringProfile: 0.9,
    edgeStyle: 'scalloped',
    lobeCount: 1,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'unconformity',
    topContact: 'sharp',
    description: 'Transgressive basal calcareous sandstone above unconformity'
  },
  {
    id: 'dl_2',
    order: 2,
    name: 'Lower Calcareous Siltstone',
    lithologyId: 'calcareous_siltstone',
    thickness: 1.2,
    bottomElevation: 1.2,
    topElevation: 2.4,
    weatheringProfile: 0.9,
    edgeStyle: 'scalloped',
    lobeCount: 1,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Thinly bedded calcareous siltstone'
  },
  {
    id: 'dl_3',
    order: 3,
    name: 'Lower Silty Marl',
    lithologyId: 'silty_marl',
    thickness: 1.1,
    bottomElevation: 2.4,
    topElevation: 3.5,
    weatheringProfile: 0.9,
    edgeStyle: 'scalloped',
    lobeCount: 1,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Silty marl transitional horizon'
  },
  {
    id: 'dl_4',
    order: 4,
    name: 'Main Lower Marl Succession',
    lithologyId: 'marl',
    thickness: 26.7,
    bottomElevation: 3.5,
    topElevation: 30.2,
    weatheringProfile: 0.88,
    edgeStyle: 'scalloped',
    lobeCount: 6,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Thick continuous greyish-green fossiliferous marl succession (late Bajocian) with 6 weathering lobes'
  },
  {
    id: 'dl_5',
    order: 5,
    name: 'Calcareous Marl Member',
    lithologyId: 'calcareous_marl',
    thickness: 6.8,
    bottomElevation: 30.2,
    topElevation: 37.0,
    weatheringProfile: 0.9,
    edgeStyle: 'scalloped',
    lobeCount: 1,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Bathonian–Callovian calcareous marl succession'
  },
  {
    id: 'dl_6',
    order: 6,
    name: 'Upper Silty Marl Horizon',
    lithologyId: 'silty_marl',
    thickness: 1.0,
    bottomElevation: 37.0,
    topElevation: 38.0,
    weatheringProfile: 0.88,
    edgeStyle: 'scalloped',
    lobeCount: 1,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Thin silty marl marker bed'
  },
  {
    id: 'dl_7',
    order: 7,
    name: 'Argillaceous Limestone Member A',
    lithologyId: 'argillaceous_limestone',
    thickness: 4.8,
    bottomElevation: 38.0,
    topElevation: 42.8,
    weatheringProfile: 0.9,
    edgeStyle: 'scalloped',
    lobeCount: 5,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Rhythmically bedded argillaceous limestone'
  },
  {
    id: 'dl_8',
    order: 8,
    name: 'Middle Limestone Ledge',
    lithologyId: 'limestone',
    thickness: 1.5,
    bottomElevation: 42.8,
    topElevation: 44.3,
    weatheringProfile: 0.92,
    edgeStyle: 'nodular',
    lobeCount: 2,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Medium-bedded micritic limestone'
  },
  {
    id: 'dl_9',
    order: 9,
    name: 'Argillaceous Limestone Member B',
    lithologyId: 'argillaceous_limestone',
    thickness: 2.8,
    bottomElevation: 44.3,
    topElevation: 47.1,
    weatheringProfile: 0.9,
    edgeStyle: 'scalloped',
    lobeCount: 3,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Upper Callovian argillaceous limestone'
  },
  {
    id: 'dl_10',
    order: 10,
    name: 'Top Dalichai Limestone',
    lithologyId: 'limestone',
    thickness: 0.9,
    bottomElevation: 47.1,
    topElevation: 48.0,
    weatheringProfile: 0.92,
    edgeStyle: 'nodular',
    lobeCount: 1,
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Uppermost limestone bed of Dalichai Formation'
  },
  {
    id: 'dl_11',
    order: 11,
    name: 'Basal Lar Cherty Limestone',
    lithologyId: 'cherty_limestone',
    thickness: 1.8,
    bottomElevation: 48.0,
    topElevation: 49.8,
    weatheringProfile: 0.92,
    edgeStyle: 'straight',
    hideBedLabel: true,
    color: '#ffffff',
    bottomContact: 'sharp',
    topContact: 'sharp',
    description: 'Lowermost cherty limestone of the Late Jurassic Lar Formation'
  }
];

const DALICHAI_SAMPLES: SamplePoint[] = [
  { id: 'smp_01', number: '01', name: 'Sample 01', elevation: 0.8, type: 'microfossil', symbol: 'tick', showLabel: true },
  { id: 'smp_02', number: '02', name: 'Sample 02', elevation: 1.9, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_03', number: '03', name: 'Sample 03', elevation: 2.9, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_04', number: '04', name: 'Sample 04', elevation: 3.8, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_05', number: '05', name: 'Sample 05', elevation: 4.8, type: 'microfossil', symbol: 'tick', showLabel: true },
  { id: 'smp_06', number: '06', name: 'Sample 06', elevation: 7.8, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_07', number: '07', name: 'Sample 07', elevation: 11.4, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_08', number: '08', name: 'Sample 08', elevation: 15.0, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_09', number: '09', name: 'Sample 09', elevation: 18.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_10', number: '10', name: 'Sample 10', elevation: 21.0, type: 'microfossil', symbol: 'tick', showLabel: true },
  { id: 'smp_11', number: '11', name: 'Sample 11', elevation: 23.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_12', number: '12', name: 'Sample 12', elevation: 27.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_13', number: '13', name: 'Sample 13', elevation: 30.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_14', number: '14', name: 'Sample 14', elevation: 31.4, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_15', number: '15', name: 'Sample 15', elevation: 33.2, type: 'microfossil', symbol: 'tick', showLabel: true },
  { id: 'smp_16', number: '16', name: 'Sample 16', elevation: 35.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_17', number: '17', name: 'Sample 17', elevation: 38.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_18', number: '18', name: 'Sample 18', elevation: 40.0, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_19', number: '19', name: 'Sample 19', elevation: 43.2, type: 'microfossil', symbol: 'tick', showLabel: false },
  { id: 'smp_20', number: '20', name: 'Sample 20', elevation: 45.2, type: 'microfossil', symbol: 'tick', showLabel: true },
  { id: 'smp_21', number: '21', name: 'Sample 21', elevation: 46.6, type: 'microfossil', symbol: 'tick', showLabel: false }
];

const DALICHAI_DINOFLAGELLATE_TAXA: FossilTaxon[] = [
  {
    id: 'tx_1',
    scientificName: 'Nannoceratopsis pellucida',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 0.8,
        lad: 27.2,
        lineStyle: 'solid',
        intermediateOccurrences: [
          { elevation: 11.4, type: 'spot', fidelity: 'confirmed' },
          { elevation: 23.2, type: 'spot', fidelity: 'confirmed' }
        ]
      },
      { fad: 27.2, lad: 38.2, lineStyle: 'dotted', intermediateOccurrences: [{ elevation: 30.2, type: 'spot', fidelity: 'confirmed' }] },
      { fad: 38.2, lad: 40.0, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_2',
    scientificName: 'Nannoceratopsis gracilis',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 0.8, lad: 2.9, lineStyle: 'solid' },
      { fad: 2.9, lad: 21.0, lineStyle: 'dotted', intermediateOccurrences: [{ elevation: 7.8, type: 'spot', fidelity: 'confirmed' }] },
      { fad: 21.0, lad: 27.2, lineStyle: 'solid' },
      { fad: 27.2, lad: 33.2, lineStyle: 'dotted' }
    ]
  },
  {
    id: 'tx_3',
    scientificName: 'Meiourogonyaulax valensii',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 2.9, lad: 4.8, lineStyle: 'solid' },
      { fad: 4.8, lad: 15.0, lineStyle: 'dotted' }
    ]
  },
  {
    id: 'tx_4',
    scientificName: 'Cribroperidinium crispum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 4.8,
        lad: 30.2,
        lineStyle: 'dotted',
        intermediateOccurrences: [{ elevation: 15.0, type: 'spot', fidelity: 'confirmed' }]
      }
    ]
  },
  {
    id: 'tx_5',
    scientificName: 'Tubotuberella dangeardii',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 4.8, lad: 18.2, lineStyle: 'solid' },
      { fad: 18.2, lad: 30.2, lineStyle: 'dotted' }
    ]
  },
  {
    id: 'tx_6',
    scientificName: 'Ctenidodinium continuum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 7.8, lad: 11.4, lineStyle: 'solid' },
      {
        fad: 11.4,
        lad: 46.6,
        lineStyle: 'dotted',
        intermediateOccurrences: [
          { elevation: 18.2, type: 'spot', fidelity: 'confirmed' },
          { elevation: 27.2, type: 'spot', fidelity: 'confirmed' },
          { elevation: 35.2, type: 'spot', fidelity: 'confirmed' }
        ]
      }
    ]
  },
  {
    id: 'tx_7',
    scientificName: 'Chytroeisphaeridia chytroeides',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 11.4,
        lad: 38.2,
        lineStyle: 'dotted',
        intermediateOccurrences: [
          { elevation: 18.2, type: 'spot', fidelity: 'confirmed' },
          { elevation: 27.2, type: 'spot', fidelity: 'confirmed' },
          { elevation: 30.2, type: 'spot', fidelity: 'confirmed' }
        ]
      }
    ]
  },
  {
    id: 'tx_8',
    scientificName: 'Gonyaulacysta jurassica',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 15.0, lad: 25.5, lineStyle: 'dotted' },
      {
        fad: 25.5,
        lad: 30.2,
        lineStyle: 'solid'
      },
      {
        fad: 30.2,
        lad: 38.2,
        lineStyle: 'dotted'
      }
    ]
  },
  {
    id: 'tx_9',
    scientificName: 'Valensiella ovulum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 15.0, lad: 21.0, lineStyle: 'dotted' },
      { fad: 21.0, lad: 30.2, lineStyle: 'solid' },
      { fad: 30.2, lad: 40.0, lineStyle: 'dotted' },
      { fad: 40.0, lad: 43.2, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_10',
    scientificName: 'Ctenidodinium combazii',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 18.2, lad: 27.2, lineStyle: 'solid' },
      { fad: 27.2, lad: 33.2, lineStyle: 'dotted' },
      { fad: 33.2, lad: 38.2, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_11',
    scientificName: 'Pareodinia ceratophora',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 21.0, lad: 30.2, lineStyle: 'solid' },
      { fad: 30.2, lad: 35.2, lineStyle: 'dotted' },
      { fad: 35.2, lad: 45.2, lineStyle: 'solid', intermediateOccurrences: [{ elevation: 38.2, type: 'spot', fidelity: 'confirmed' }] }
    ]
  },
  {
    id: 'tx_12',
    scientificName: 'Ctenidodinium cornigera',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 23.2,
        lad: 35.2,
        lineStyle: 'dotted',
        intermediateOccurrences: [{ elevation: 31.4, type: 'spot', fidelity: 'confirmed' }]
      }
    ]
  },
  {
    id: 'tx_13',
    scientificName: 'Escharisphaeridia pocockii',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 27.2,
        lad: 38.2,
        lineStyle: 'dotted'
      }
    ]
  },
  {
    id: 'tx_14',
    scientificName: 'Meiourogonyaulax caytonensis',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 27.2,
        lad: 35.2,
        lineStyle: 'dotted',
        intermediateOccurrences: [{ elevation: 31.4, type: 'spot', fidelity: 'confirmed' }]
      }
    ]
  },
  {
    id: 'tx_15',
    scientificName: 'Dichadogonyaulax sellwoodii',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      {
        fad: 30.2,
        lad: 38.2,
        lineStyle: 'solid'
      }
    ]
  },
  {
    id: 'tx_16',
    scientificName: 'Ctenidodinium tenellum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 30.2, lad: 33.2, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_17',
    scientificName: 'Tubotuberella apatela',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 31.4, lad: 35.2, lineStyle: 'dotted' },
      { fad: 35.2, lad: 40.0, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_18',
    scientificName: 'Sentusidinium sp.',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 33.2, lad: 38.2, lineStyle: 'dotted' },
      { fad: 38.2, lad: 47.6, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_19',
    scientificName: 'Compositosphaeridium polonicum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 33.2, lad: 35.2, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_20',
    scientificName: 'Leptodinium subtile',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 35.2, lad: 40.0, lineStyle: 'dotted' }
    ]
  },
  {
    id: 'tx_21',
    scientificName: 'Endoscrinium luridum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 40.0, lad: 40.0, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_22',
    scientificName: 'Mendicodinium groenlandicum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 40.0, lad: 46.6, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_23',
    scientificName: 'Kallosphaeridium sp.',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 40.0, lad: 45.2, lineStyle: 'dotted' }
    ]
  },
  {
    id: 'tx_24',
    scientificName: 'Scriniodinium crystallinum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 43.2, lad: 46.6, lineStyle: 'dotted' }
    ]
  },
  {
    id: 'tx_25',
    scientificName: 'Systematophora areolata',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 45.2, lad: 46.6, lineStyle: 'solid' }
    ]
  },
  {
    id: 'tx_26',
    scientificName: 'Prolixosphaeridium anallsum',
    group: 'palynomorph',
    isVisible: true,
    ranges: [
      { fad: 45.2, lad: 46.6, lineStyle: 'solid' }
    ]
  }
];

/**
 * Creates the exact Lithostratigraphic Column of the Dalichai Formation (Image 1)
 */
export function createDalichaiLithoProject(): StratProject {
  const secId = 'sec_dalichai_litho';
  return {
    id: 'proj_dalichai_litho_' + Date.now(),
    title: 'Dalichai Formation — Lithostratigraphic Column & Legend',
    author: 'Middle Jurassic Stratigraphic Research',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    unit: 'm',
    activeSectionId: secId,
    correlationLines: [],
    customPatterns: [],
    sections: [
      {
        id: secId,
        name: 'Lithology',
        region: 'Alborz Basin',
        formationName: 'Dalichai Formation',
        ageRange: 'Middle Jurassic',
        unit: 'm',
        baseElevation: -3.0,
        maxScaleElevation: 48.0,
        direction: 'upward',
        columnWidth: 112,
        sampleTrackPosition: 'left_of_litho',
        legendPatternsOverride: [
          'marl',
          'siltstone',
          'limestone',
          'silty_marl',
          'calcareous_marl',
          'calcareous_shale',
          'cherty_limestone',
          'calcareous_siltstone',
          'calcareous_sandstone',
          'argillaceous_limestone'
        ],
        layers: DALICHAI_LAYERS.map((l) => ({ ...l })),
        samples: DALICHAI_SAMPLES.map((s) => ({ ...s })),
        taxa: [],
        biozones: [],
        chronoUnits: [
          {
            id: 'ch_ser_1',
            level: 'Series',
            columnHeader: 'Series',
            nameEn: 'Middle Jurassic',
            nameFa: 'ژوراسیک میانی',
            bottomElevation: -3.0,
            topElevation: 49.8,
            color: '#48ffff'
          },
          {
            id: 'ch_ru_1',
            level: 'Formation',
            columnHeader: 'Rock Unit',
            nameEn: 'Shemshak Fm.',
            nameFa: 'سازند شمشک',
            bottomElevation: -3.0,
            topElevation: 0.0,
            color: '#cccccc'
          },
          {
            id: 'ch_ru_2',
            level: 'Formation',
            columnHeader: 'Rock Unit',
            nameEn: 'Dalichai Formation',
            nameFa: 'سازند دلیچای',
            bottomElevation: 0.0,
            topElevation: 48.0,
            color: '#cccccc'
          },
          {
            id: 'ch_ru_3',
            level: 'Formation',
            columnHeader: 'Rock Unit',
            nameEn: 'Lar Fm.',
            nameFa: 'سازند لار',
            bottomElevation: 48.0,
            topElevation: 49.8,
            color: '#cccccc'
          }
        ]
      }
    ],
    layout: {
      paperSize: 'A4',
      orientation: 'portrait',
      customWidthMm: 210,
      customHeightMm: 297,
      marginsMm: { top: 10, bottom: 10, left: 10, right: 10 },
      figureNumber: '',
      title: '',
      subtitle: '',
      author: '',
      affiliation: '',
      showFigureBorder: false,
      showGridLines: false,
      showLegend: true,
      legendPosition: 'bottom',
      legendLanguage: 'both',
      legendColumns: 3,
      showScaleBar: true,
      scaleBarMeters: 4,
      scaleInterval: 10,
      scaleSubdivisions: 1,
      verticalScaleRatio: 18,
      fontSize: 11,
      fontFamily: "Georgia, 'Times New Roman', serif",
      publicationStyle: 'modern_color',
      showBedLabelsInColumn: false
    },
    version: '1.0'
  };
}

/**
 * Creates the exact Biostratigraphic Range Chart of the Dalichai Formation (Image 2)
 */
export function createDalichaiBiostratProject(): StratProject {
  const secId = 'sec_dalichai_biostrat';
  return {
    id: 'proj_dalichai_biostrat_' + Date.now(),
    title: 'Dalichai Formation — Dinoflagellate Cyst Biostratigraphic Range Chart',
    author: 'Palynology & Biostratigraphy Research Group',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    unit: 'm',
    activeSectionId: secId,
    correlationLines: [],
    customPatterns: [],
    sections: [
      {
        id: secId,
        name: 'Lithology',
        region: 'Alborz Range',
        formationName: 'Dalichai Formation',
        ageRange: 'Middle Jurassic (Late Bajocian – Callovian)',
        unit: 'm',
        baseElevation: -3.0,
        maxScaleElevation: 48.0,
        direction: 'upward',
        columnWidth: 102,
        sampleTrackPosition: 'right_of_litho',
        layers: DALICHAI_LAYERS.map((l) => ({ ...l })),
        samples: DALICHAI_SAMPLES.map((s) => ({ ...s })),
        taxa: DALICHAI_DINOFLAGELLATE_TAXA.map((t) => ({ ...t })),
        biozones: [
          {
            id: 'bz_1',
            name: 'Cribroperidinium crispum\nTotal Range Biozone',
            nameFa: 'زیست‌زون دامنه کامل Cribroperidinium crispum',
            type: 'range_zone',
            bottomElevation: 0.0,
            topElevation: 30.2,
            taxonIds: ['tx_4'],
            color: '#e2e2e2',
            opacity: 1
          },
          {
            id: 'bz_2',
            name: 'Dichadogonyaulax\nsellwoodii\nInterval Biozone',
            nameFa: 'زیست‌زون فاصله‌ای Dichadogonyaulax sellwoodii',
            type: 'interval_zone',
            bottomElevation: 30.2,
            topElevation: 38.2,
            taxonIds: ['tx_15'],
            color: '#ffffff',
            opacity: 1
          },
          {
            id: 'bz_3',
            name: 'Ctenidodinium\ncontinuum\nInterval Biozone',
            nameFa: 'زیست‌زون فاصله‌ای Ctenidodinium continuum',
            type: 'interval_zone',
            bottomElevation: 38.2,
            topElevation: 43.2,
            taxonIds: ['tx_6'],
            color: '#e2e2e2',
            opacity: 1
          },
          {
            id: 'bz_4',
            name: 'Not zoned',
            nameFa: 'زون‌بندی نشده',
            type: 'barren_zone',
            bottomElevation: 43.2,
            topElevation: 48.0,
            taxonIds: [],
            color: '#ffffff',
            opacity: 1
          }
        ],
        chronoUnits: [
          {
            id: 'ch_ep_1',
            level: 'Epoch',
            columnHeader: 'Epoch',
            nameEn: 'Middle Jurassic',
            nameFa: 'ژوراسیک میانی',
            bottomElevation: -3.0,
            topElevation: 48.0,
            color: '#ffffff'
          },
          {
            id: 'ch_ep_2',
            level: 'Epoch',
            columnHeader: 'Epoch',
            nameEn: 'Late',
            nameFa: 'پسین',
            bottomElevation: 48.0,
            topElevation: 49.8,
            color: '#ffffff'
          },
          {
            id: 'ch_ag_0',
            level: 'Age',
            columnHeader: 'Age',
            nameEn: 'No data',
            nameFa: 'بدون داده',
            bottomElevation: -3.0,
            topElevation: 0.0,
            color: '#ffffff'
          },
          {
            id: 'ch_ag_1',
            level: 'Age',
            columnHeader: 'Age',
            nameEn: 'late Bajocian',
            nameFa: 'باژوسین پسین',
            bottomElevation: 0.0,
            topElevation: 30.2,
            color: '#ffffff'
          },
          {
            id: 'ch_ag_2',
            level: 'Age',
            columnHeader: 'Age',
            nameEn: 'Bathonian',
            nameFa: 'باتونین',
            bottomElevation: 30.2,
            topElevation: 34.4,
            color: '#ffffff',
            isDashedTop: true
          },
          {
            id: 'ch_ag_3',
            level: 'Age',
            columnHeader: 'Age',
            nameEn: 'Callovian',
            nameFa: 'کالووین',
            bottomElevation: 34.4,
            topElevation: 48.0,
            color: '#ffffff',
            isDashedBottom: true
          },
          {
            id: 'ch_ag_4',
            level: 'Age',
            columnHeader: 'Age',
            nameEn: 'No data',
            nameFa: 'بدون داده',
            bottomElevation: 48.0,
            topElevation: 49.8,
            color: '#ffffff'
          },
          {
            id: 'ch_ru_1',
            level: 'Formation',
            columnHeader: 'Rock Unit',
            nameEn: 'Shemshak Fm.',
            nameFa: 'سازند شمشک',
            bottomElevation: -3.0,
            topElevation: 0.0,
            color: '#ffffff'
          },
          {
            id: 'ch_ru_2',
            level: 'Formation',
            columnHeader: 'Rock Unit',
            nameEn: 'Dalichai Formation',
            nameFa: 'سازند دلیچای',
            bottomElevation: 0.0,
            topElevation: 48.0,
            color: '#ffffff'
          },
          {
            id: 'ch_ru_3',
            level: 'Formation',
            columnHeader: 'Rock Unit',
            nameEn: 'Lar Fm.',
            nameFa: 'سازند لار',
            bottomElevation: 48.0,
            topElevation: 49.8,
            color: '#ffffff'
          }
        ]
      }
    ],
    layout: {
      paperSize: 'A3',
      orientation: 'landscape',
      customWidthMm: 340,
      customHeightMm: 297,
      marginsMm: { top: 10, bottom: 10, left: 10, right: 10 },
      figureNumber: '',
      title: '',
      subtitle: '',
      author: '',
      affiliation: '',
      showFigureBorder: false,
      showGridLines: false,
      showLegend: true,
      legendPosition: 'bottom',
      legendLanguage: 'both',
      legendColumns: 4,
      showScaleBar: true,
      scaleInterval: 10,
      scaleSubdivisions: 1,
      verticalScaleRatio: 18,
      fontSize: 11,
      fontFamily: "Georgia, 'Times New Roman', serif",
      publicationStyle: 'classic_bw',
      taxonLabelPlacement: 'above_lad',
      biozonePosition: 'right',
      showBedLabelsInColumn: false
    },
    version: '1.0'
  };
}
