/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Core Type Definitions for Geological & Stratigraphic Modelling
 */

export type UnitType = 'm' | 'cm' | 'mm' | 'ft';

export type ContactType =
  | 'sharp'
  | 'gradational'
  | 'erosional'
  | 'wavy'
  | 'unconformity'
  | 'fault';

export type GrainSizeClass =
  | 'clay'
  | 'silt'
  | 'vf_sand'
  | 'f_sand'
  | 'm_sand'
  | 'c_sand'
  | 'vc_sand'
  | 'gravel'
  | 'conglomerate'
  | 'breccia';

export type CarbonateTexture =
  | 'mudstone'
  | 'wackestone'
  | 'packstone'
  | 'grainstone'
  | 'floatstone'
  | 'rudstone'
  | 'boundstone'
  | 'crystalline';

export type BiozoneType =
  | 'range_zone'
  | 'interval_zone'
  | 'assemblage_zone'
  | 'lineage_zone'
  | 'abundance_zone'
  | 'barren_zone';

export type FossilFidelity = 'confirmed' | 'inferred' | 'questionable';

export type BedEdgeStyle = 'auto' | 'straight' | 'scalloped' | 'nodular' | 'recessed';

export type LithologySubgroup =
  | 'clastic'
  | 'carbonate'
  | 'evaporite_chemical'
  | 'coal_organic'
  | 'unconsolidated'
  | 'igneous_plutonic'
  | 'igneous_volcanic'
  | 'metamorphic'
  | 'mixed_alternation'
  | 'custom';

export interface SedimentaryStructure {
  id: string;
  name: string;
  nameFa: string;
  category: 'physical' | 'chemical' | 'biogenic' | 'textural';
  svgPath: string;
  description?: string;
  descriptionFa?: string;
}

export interface LithologyPattern {
  id: string;
  nameEn: string;
  nameFa: string;
  category:
    | 'sedimentary_clastic'
    | 'sedimentary_carbonate'
    | 'sedimentary_chemical'
    | 'igneous'
    | 'metamorphic'
    | 'other';
  subgroup?: LithologySubgroup;
  subgroupFa?: string;
  svgPatternDef: string;
  width: number;
  height: number;
  defaultBgColor: string;
  defaultStrokeColor: string;
  defaultStrokeWidth: number;
  description?: string;
  descriptionFa?: string;
  synonyms?: string[];
  isActive?: boolean;
  usableInColumn?: boolean;
  isCustom?: boolean;
  imageUrl?: string; // Custom uploaded rock/texture photo for bespoke lithology layers
}

export interface SamplePoint {
  id: string;
  number: string;
  name: string;
  elevation: number; // in project units (e.g. meters from base)
  positionMode?: 'absolute' | 'relative_to_layer'; // Section 7 & 11: absolute vs relative to linked bed base
  layerId?: string;
  offsetFromLayerBase?: number; // distance above bottomElevation of linked layer
  type:
    | 'thin_section'
    | 'microfossil'
    | 'macrofossil'
    | 'geochem'
    | 'isotope'
    | 'palaeomag'
    | 'other';
  description?: string;
  symbol: 'circle' | 'square' | 'triangle' | 'diamond' | 'star' | 'tick';
  symbolSize?: number;
  color?: string;
  showLabel?: boolean; // If false, draws only tick mark on Sample No. spine
  showGuideLine?: boolean;
  date?: string;
  imageUrl?: string;
  isOutOfBounds?: boolean;
  validationWarning?: string;
}

export interface StratigraphicLayer {
  id: string;
  order: number; // 0 is base
  name: string;
  lithologyId: string;
  thickness: number; // > 0
  bottomElevation: number; // auto-computed or manual base (can be < 0 for basal substrate)
  topElevation: number; // auto-computed
  grainSize?: GrainSizeClass;
  carbonateTexture?: CarbonateTexture;
  weatheringProfile?: number; // 0.2 to 1.0 multiplier of column width
  edgeStyle?: BedEdgeStyle; // Scalloped/rounded marl lobes, straight, or nodular ledges
  lobeCount?: number; // Number of rounded weathering lobes along right edge
  hideBedLabel?: boolean; // Publication style: clean pattern column without text inside beds
  color: string;
  strokeColor?: string;
  bottomContact: ContactType;
  topContact: ContactType;
  description: string;
  sedStructures?: string[]; // IDs of sedimentary structures
  fossils?: string[]; // Associated observed fossils
  sampleIds?: string[]; // IDs of samples
  formation?: string;
  member?: string;
  inputUnit?: UnitType; // User-selected unit for this layer's thickness ('m' | 'cm' | 'mm' | 'ft')
  displayThickness?: number; // Value in inputUnit
  layerNumber?: number;
}

export interface FossilObservation {
  elevation: number;
  type: 'spot' | 'bed_range';
  fidelity: FossilFidelity;
  notes?: string;
}

export interface FossilOccurrenceRange {
  fad: number; // First observed datum in section (bottom)
  lad: number; // Last observed datum in section (top)
  isFadInferred?: boolean;
  isLadInferred?: boolean;
  isDiscontinuous?: boolean;
  lineStyle?: 'solid' | 'dashed' | 'dotted';
  meaningNote?: string;
  intermediateOccurrences?: FossilObservation[];
  uncertainty?: number; // error margin in units (+/-)
}

export interface FossilTaxon {
  id: string;
  scientificName: string;
  authorReference?: string;
  group:
    | 'foraminifera'
    | 'ammonite'
    | 'nannofossil'
    | 'brachiopod'
    | 'ostracod'
    | 'conodont'
    | 'coral'
    | 'palynomorph'
    | 'radiolaria'
    | 'calpionellid'
    | 'algae'
    | 'dinoflagellate'
    | 'macrofossil'
    | 'other';
  nameFa?: string;
  ranges: FossilOccurrenceRange[];
  color?: string;
  lineStyle?: 'solid' | 'dashed' | 'dotted';
  lineWidth?: number;
  showGuideLine?: boolean;
  labelOffsetY?: number;
  labelOffsetX?: number;
  description?: string;
  reference?: string;
  notes?: string;
  isVisible: boolean;
  inputUnit?: UnitType; // User-selected unit for this taxon's FAD/LAD range ('m' | 'cm' | 'mm' | 'ft')
  columnTrack?: number; // Optional 1-based column track index; taxa with the same columnTrack are drawn collinearly in the same vertical line!
  collinearWithTaxonId?: string; // Optional ID of another taxon to align in the exact same vertical track
  connectToTaxonId?: string; // Optional ID of another taxon to connect with a dotted/dashed line
  connectLineStyle?: 'dotted' | 'dashed' | 'solid'; // Style of connection line to connectToTaxonId
  connectFromPoint?: 'lad' | 'fad';
  connectToPoint?: 'fad' | 'lad';
}

export interface TaxonConnectionLink {
  id: string;
  fromTaxonId: string;
  toTaxonId: string;
  fromPoint: 'lad' | 'fad';
  toPoint: 'fad' | 'lad';
  style: 'dotted' | 'dashed' | 'solid';
  color?: string;
  label?: string;
}

export interface Biozone {
  id: string;
  name: string;
  nameFa?: string;
  type: BiozoneType;
  bottomElevation: number;
  topElevation: number;
  taxonIds?: string[];
  color: string;
  hatchPattern?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  labelOrientation?: 'vertical' | 'horizontal';
  opacity?: number;
  authorReference?: string;
  description?: string;
}

export interface ChronoUnit {
  id: string;
  level:
    | 'Eon'
    | 'Era'
    | 'Period'
    | 'Series'
    | 'Epoch'
    | 'Stage'
    | 'Age'
    | 'Formation'
    | 'RockUnit'
    | 'Member';
  columnHeader?: string; // e.g., 'Series', 'Epoch', 'Age', 'Rock Unit'
  nameEn: string;
  nameFa?: string;
  memberName?: string;
  bottomElevation: number;
  topElevation: number;
  color: string;
  fontSize?: number;
  isDashedTop?: boolean;
  isDashedBottom?: boolean;
  textOrientation?: 'vertical' | 'horizontal';
  ageRangeMa?: string;
  description?: string;
  references?: string;
  customWidth?: number; // Optional independent width (px) for this specific rectangle
  strokeColor?: string; // Optional border stroke color for this rectangle
  strokeWidth?: number; // Optional border stroke width for this rectangle
}

export interface StratigraphicSection {
  id: string;
  name: string;
  region: string;
  location?: string;
  coordinates?: string;
  formationName?: string;
  rockUnit?: string;
  ageRange?: string;
  geologist?: string;
  measuredDate?: string;
  date?: string;
  description?: string;
  references?: string;
  unit: UnitType;
  baseElevation?: number; // Default 0; can be negative (e.g. -3.0) when showing underlying formation below 0m
  maxScaleElevation?: number; // e.g. 48m when top formation cap extends slightly above measured scale
  direction: 'upward' | 'downward'; // upward = base is 0, upward increases
  layers: StratigraphicLayer[];
  samples: SamplePoint[];
  taxa: FossilTaxon[];
  taxonConnections?: TaxonConnectionLink[];
  biozones: Biozone[];
  chronoUnits: ChronoUnit[];
  columnWidth: number; // SVG px width for lithology column
  sampleTrackPosition?: 'auto' | 'left_of_litho' | 'right_of_litho';
  legendPatternsOverride?: string[]; // Optional explicit list of pattern IDs to show in the publication legend
  showHeaderBanner?: boolean; // Whether to display the full-width rectangular section info banner at the top of the canvas
  headerBannerBgColor?: string;
  headerBannerWidth?: number; // Custom banner rectangle width (px)
  headerBannerHeight?: number; // Custom banner rectangle height (px)
}

export interface CorrelationTieLine {
  id: string;
  name: string;
  color: string;
  style: 'solid' | 'dashed' | 'dotted';
  width: number;
  sectionAId: string;
  elevationA: number;
  sectionBId: string;
  elevationB: number;
  isMarkerHorizon?: boolean;
  horizonType?:
    | 'lithologic_contact'
    | 'biozone_boundary'
    | 'sequence_boundary'
    | 'ash_bed'
    | 'unconformity';
  notes?: string;
}

export interface PageLayoutConfig {
  paperSize: 'A4' | 'A3' | 'Letter' | 'Custom';
  orientation: 'portrait' | 'landscape';
  customWidthMm: number;
  customHeightMm: number;
  marginsMm: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  figureNumber: string;
  title: string;
  subtitle: string;
  author: string;
  affiliation: string;
  showFigureBorder: boolean;
  showGridLines: boolean;
  showHeader?: boolean;
  showLegend: boolean;
  legendPosition: 'bottom' | 'right' | 'detached';
  legendLanguage?: 'fa' | 'en' | 'both'; // Persian only, English only, or Combined Bilingual
  legendColumns: number;
  legendTitle?: string;
  legendBoxWidth?: number;
  legendBoxHeight?: number;
  legendRowGap?: number;
  legendFontSize?: number;
  legendNotes?: string;
  showUnconformityInLegend?: boolean;
  showScaleBar: boolean;
  scaleBarMeters?: number; // e.g., 4m graphical scale bar in Legend
  scaleInterval: number; // e.g. every 5 or 10 meters
  scaleSubdivisions: number; // minor ticks between major ticks (e.g. 2 or 5)
  scaleFontSize?: number;
  scaleStrokeWidth?: number;
  scalePosition?: 'left' | 'right';
  hasScaleBreak?: boolean;
  verticalScaleRatio: number; // px per meter (e.g. 20px per meter)
  fontSize: number;
  fontFamily: string;
  publicationStyle?: 'classic_bw' | 'modern_color';
  taxonLabelPlacement?: 'above_lad' | 'top_header';
  taxonLabelAngle?: -90 | -45 | 0;
  taxonSpacing?: number;
  taxonFontSize?: number;
  biozonePosition?: 'left' | 'right';
  biozoneColumnSide?: 'left' | 'right';
  biozoneColumnWidth?: number;
  showBiozoneColumn?: boolean;
  showChronoColumn?: boolean;
  chronoColumnWidth?: number;
  showSampleColumn?: boolean;
  sampleColumnSide?: 'left' | 'right';
  sampleColumnWidth?: number;
  showFossilChart?: boolean;
  showBedLabelsInColumn?: boolean;
  showBedNumbersInColumn?: boolean;
  customColumnOrder?: boolean;
}

export interface UserProfile {
  fullName: string;
  roleTitle: string;
  university: string;
  department?: string;
  specialty: string;
  researchInterests?: string;
  email: string;
  bio: string;
  avatarUrl?: string;
  orcid?: string;
  societyPageId?: string;
  societyTelegramId?: string;
  secretaryPhone?: string;
  defaultUnit: UnitType;
  defaultLegendLanguage: 'fa' | 'en' | 'both';
}

export interface CanvasTextAnnotation {
  id: string;
  x: number; // SVG coordinate X on sheet
  y: number; // SVG coordinate Y on sheet
  text: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  bold?: boolean;
  italic?: boolean;
  rotation?: number; // 0 (horizontal) or -90 (vertical)
  backgroundColor?: string;
  showBorder?: boolean;
}

export type CanvasComponentCategory = 'columns_axes' | 'biostrat' | 'supplementary';

export type CanvasComponentType =
  // Category 1: Stratigraphic Columns & Axes
  | 'thickness_axis'
  | 'lithology_column'
  | 'rock_unit_column'
  | 'era_column'
  | 'period_column'
  | 'series_column'
  | 'stage_age_column'
  | 'sample_column'
  | 'depth_axis'
  // Category 2: Biostratigraphy
  | 'fossil_chart'
  | 'taxon_labels'
  | 'biozone_column'
  | 'fad_lad_marker'
  | 'species_guide_lines'
  // Category 3: Supplementary Components
  | 'lithology_legend'
  | 'scale_bar'
  | 'chart_title'
  | 'subtitle_notes'
  | 'project_info_box'
  | 'highlight_box'
  | 'custom_line_label';

export interface CanvasComponentConfig {
  // Axis settings (Thickness / Depth)
  minElevation?: number;
  maxElevation?: number;
  majorStep?: number;
  minorSubdivisions?: number;
  showNumbers?: boolean;
  unit?: UnitType;
  invertDepth?: boolean;
  // Lithology Column settings
  showBedNumbers?: boolean;
  showContacts?: boolean;
  showWeathering?: boolean;
  showSedStructures?: boolean;
  // Chrono / Rock Unit Column settings
  chronoHeader?: string;
  chronoLevel?: ChronoUnit['level'];
  textOrientation?: 'vertical' | 'horizontal';
  boxText?: string;
  // Sample Column settings
  side?: 'left' | 'right';
  showGuideLines?: boolean;
  symbol?: SamplePoint['symbol'];
  // Fossil Range Chart & Taxon Labels settings
  colWidth?: number;
  headerHeight?: number;
  labelAngle?: -90 | -60 | -45;
  showDots?: boolean;
  italicNames?: boolean;
  lineThickness?: number;
  // Biozone Column settings
  showSubzones?: boolean;
  // FAD / LAD Datum Marker settings
  elevation?: number;
  datumType?: 'FAD' | 'LAD';
  taxonName?: string;
  lineStyle?: 'solid' | 'dashed' | 'dotted';
  // Legend settings
  legendPosition?: 'right' | 'bottom' | 'detached';
  swatchWidth?: number;
  swatchHeight?: number;
  columns?: number;
  // Scale Bar settings
  scaleBarMeters?: number;
  divisions?: number;
  // Title / Notes / Custom Label settings
  text?: string;
  subtitleText?: string;
  align?: 'center' | 'left' | 'right';
  // Project Info Box settings
  sectionName?: string;
  formationName?: string;
  region?: string;
  geologist?: string;
  coordinates?: string;
  date?: string;
  // Highlight Box settings
  bottomElevation?: number;
  topElevation?: number;
  label?: string;
}

export interface CanvasComponentInstance {
  id: string;
  type: CanvasComponentType;
  category: CanvasComponentCategory;
  title: string;
  titleFa: string;
  visible: boolean;
  order: number;
  width: number;
  height?: number;
  x?: number;
  y?: number;
  fontSize?: number;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
  opacity?: number;
  config: CanvasComponentConfig;
}

export interface StratProject {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  location?: string;
  date?: string;
  createdAt: string;
  updatedAt: string;
  unit: UnitType;
  sections: StratigraphicSection[];
  activeSectionId: string;
  correlationLines: CorrelationTieLine[];
  customPatterns: LithologyPattern[];
  annotations?: CanvasTextAnnotation[];
  canvasComponents?: CanvasComponentInstance[];
  elementOffsets?: Record<string, { x: number; y: number }>;
  layout: PageLayoutConfig;
  notes?: string;
  version: string; // '1.0'
}


