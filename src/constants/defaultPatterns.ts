/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Geological Standard Lithology SVG Vector Patterns Library
 * High-Contrast Publication-Grade Vector Patterns (USGS / International Stratigraphic Standard)
 */

import { LithologyPattern } from '../types/stratigraphy';
import { EXPANDED_PATTERNS_PART1 } from './expandedPatternsPart1';
import { EXPANDED_PATTERNS_PART2 } from './expandedPatternsPart2';

export const DEFAULT_LITHOLOGY_PATTERNS: LithologyPattern[] = [
  {
    id: 'marl',
    nameEn: 'Marl',
    nameFa: 'مارن',
    category: 'sedimentary_carbonate',
    width: 32,
    height: 20,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.4,
    description: 'Publication-standard staggered inverted-T (⊥) marl symbols',
    svgPatternDef: `
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <!-- Row 1 inverted-T marl symbols -->
      <line x1="4" y1="8" x2="14" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="9" y1="3" x2="9" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="20" y1="8" x2="30" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="25" y1="3" x2="25" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <!-- Row 2 staggered inverted-T marl symbols -->
      <line x1="0" y1="18" x2="6" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="1" y1="13" x2="1" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="12" y1="18" x2="22" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="17" y1="13" x2="17" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="28" y1="18" x2="32" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
    `
  },
  {
    id: 'siltstone',
    nameEn: 'Siltstone',
    nameFa: 'سیلت‌استون',
    category: 'sedimentary_clastic',
    width: 28,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.1,
    description: 'Alternating horizontal dashed lines and fine siltstone dot horizons',
    svgPatternDef: `
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="1" y1="3" x2="8" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="11" y1="3" x2="18" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="21" y1="3" x2="27" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="3" cy="7" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="8" cy="7" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="13" cy="7" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="18" cy="7" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="23" cy="7" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="0" y1="11" x2="6" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="9" y1="11" x2="16" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="19" y1="11" x2="26" y2="11" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <circle cx="5" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="10" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="15" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="20" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="25" cy="15" r="0.9" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'limestone',
    nameEn: 'Limestone',
    nameFa: 'سنگ آهک',
    category: 'sedimentary_carbonate',
    width: 28,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.3,
    description: 'Standard crisp brick pattern for limestone beds',
    svgPatternDef: `
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="28" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="0" y1="16" x2="28" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="7" y1="0" x2="7" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="21" y1="0" x2="21" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="14" y1="8" x2="14" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="28" y1="8" x2="28" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
    `
  },
  {
    id: 'silty_marl',
    nameEn: 'Silty marl',
    nameFa: 'مارن سیلتی',
    category: 'sedimentary_carbonate',
    width: 32,
    height: 20,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.4,
    description: 'Inverted-T marl symbols interspersed with fine silt dots',
    svgPatternDef: `
      <rect width="32" height="20" fill="var(--pat-bg, #ffffff)"/>
      <line x1="4" y1="8" x2="14" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="9" y1="3" x2="9" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <circle cx="17" cy="6" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="20" y1="8" x2="30" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="25" y1="3" x2="25" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <circle cx="2" cy="15" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="8" cy="17" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="12" y1="18" x2="22" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="17" y1="13" x2="17" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <circle cx="26" cy="16" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="30" cy="14" r="1.1" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'calcareous_marl',
    nameEn: 'Calcareous marl',
    nameFa: 'مارن آهکی',
    category: 'sedimentary_carbonate',
    width: 32,
    height: 18,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.2,
    description: 'Horizontal dashed marl laminations with vertical calcareous ticks',
    svgPatternDef: `
      <rect width="32" height="18" fill="var(--pat-bg, #ffffff)"/>
      <line x1="1" y1="5" x2="13" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="7" y1="2" x2="7" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="17" y1="5" x2="30" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="23" y1="2" x2="23" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="4" y1="10" x2="14" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="18" y1="10" x2="28" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="15" x2="10" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="13" y1="15" x2="26" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="19" y1="12" x2="19" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    `
  },
  {
    id: 'calcareous_shale',
    nameEn: 'Calcareous shale',
    nameFa: 'شیل آهکی',
    category: 'sedimentary_clastic',
    width: 28,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.1,
    description: 'Thinly laminated shale lines with small rectangular carbonate blocks',
    svgPatternDef: `
      <rect width="28" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="4" x2="28" y2="4" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="8" x2="28" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="12" x2="28" y2="12" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <line x1="0" y1="16" x2="28" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.1"/>
      <rect x="3" y="1" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="15" y="1" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="9" y="5" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="21" y="5" width="5" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="3" y="9" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="15" y="9" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="9" y="13" width="6" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <rect x="21" y="13" width="5" height="3" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    `
  },
  {
    id: 'cherty_limestone',
    nameEn: 'Cherty limestone',
    nameFa: 'سنگ آهک چرت‌دار',
    category: 'sedimentary_carbonate',
    width: 32,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.3,
    description: 'Limestone bricks containing black triangular/nodular chert symbols',
    svgPatternDef: `
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="32" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="0" y1="16" x2="32" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="8" y1="0" x2="8" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="24" y1="0" x2="24" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="16" y1="8" x2="16" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="32" y1="8" x2="32" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <!-- Black chert triangles inside alternating bricks -->
      <polygon points="16,2 13,6.5 19,6.5" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="8,10 5,14.5 11,14.5" fill="var(--pat-stroke, #0f172a)"/>
      <polygon points="24,10 21,14.5 27,14.5" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'calcareous_siltstone',
    nameEn: 'Calcareous siltstone',
    nameFa: 'سیلت‌استون آهکی',
    category: 'sedimentary_clastic',
    width: 32,
    height: 18,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.2,
    description: 'Siltstone dashes with calcareous perpendicular/angled tick marks',
    svgPatternDef: `
      <rect width="32" height="18" fill="var(--pat-bg, #ffffff)"/>
      <line x1="2" y1="5" x2="13" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="7.5" y1="2" x2="7.5" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="18" y1="5" x2="29" y2="5" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="10" y1="10" x2="22" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="16" y1="7" x2="16" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="2" y1="15" x2="12" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="18" y1="15" x2="30" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="24" y1="12" x2="24" y2="15" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    `
  },
  {
    id: 'calcareous_sandstone',
    nameEn: 'Calcareous sandstone',
    nameFa: 'ماسه سنگ آهکی',
    category: 'sedimentary_clastic',
    width: 28,
    height: 18,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.2,
    description: 'Sandstone stipple dots with calcareous T-ticks',
    svgPatternDef: `
      <rect width="28" height="18" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="3" cy="4" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="10" cy="3" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="18" cy="5" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="25" cy="3" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="3" y1="10" x2="12" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="7.5" y1="7" x2="7.5" y2="10" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <circle cx="16" cy="10" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <line x1="19" y1="8" x2="26" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <line x1="22.5" y1="5.5" x2="22.5" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.3"/>
      <circle cx="5" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="13" cy="15" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="21" cy="16" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="26" cy="14" r="1" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'argillaceous_limestone',
    nameEn: 'Argillaceous limestone',
    nameFa: 'سنگ آهک رسی (مارنی)',
    category: 'sedimentary_carbonate',
    width: 32,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.5,
    description: 'Bold limestone bricks containing inverted-T (⊥) argillaceous marl symbols inside each brick',
    svgPatternDef: `
      <rect width="32" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="32" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="0" y1="16" x2="32" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="16" y1="0" x2="16" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="32" y1="0" x2="32" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="8" y1="8" x2="8" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <line x1="24" y1="8" x2="24" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.5"/>
      <!-- Inverted T inside Row 1 bricks -->
      <line x1="4" y1="6" x2="12" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="8" y1="2.5" x2="8" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="20" y1="6" x2="28" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="24" y1="2.5" x2="24" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <!-- Inverted T inside Row 2 bricks -->
      <line x1="12" y1="14" x2="20" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="16" y1="10.5" x2="16" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="0" y1="14" x2="4" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="28" y1="14" x2="32" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
      <line x1="0" y1="10.5" x2="0" y2="14" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.4"/>
    `
  },
  {
    id: 'dolostone',
    nameEn: 'Dolostone / Dolomite',
    nameFa: 'دولومیت',
    category: 'sedimentary_carbonate',
    width: 24,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.2,
    description: 'Rhombic diagonal brick pattern for dolomitic rocks',
    svgPatternDef: `
      <rect width="24" height="16" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="8" x2="24" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="0" y1="16" x2="24" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="8" y1="0" x2="4" y2="8" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
      <line x1="20" y1="8" x2="16" y2="16" stroke="var(--pat-stroke, #0f172a)" stroke-width="1.2"/>
    `
  },
  {
    id: 'shale',
    nameEn: 'Shale',
    nameFa: 'شیل',
    category: 'sedimentary_clastic',
    width: 20,
    height: 12,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.0,
    description: 'Closely spaced thin horizontal laminations',
    svgPatternDef: `
      <rect width="20" height="12" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="3" x2="8" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="11" y1="3" x2="19" y2="3" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="4" y1="6" x2="15" y2="6" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="1" y1="9" x2="9" y2="9" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <line x1="12" y1="9" x2="20" y2="9" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    `
  },
  {
    id: 'sandstone',
    nameEn: 'Sandstone',
    nameFa: 'ماسه سنگ',
    category: 'sedimentary_clastic',
    width: 16,
    height: 16,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1,
    description: 'Evenly distributed sand-grain stipples',
    svgPatternDef: `
      <rect width="16" height="16" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="3" cy="3" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="11" cy="3" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="7" cy="8" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="15" cy="8" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="3" cy="13" r="1" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="11" cy="13" r="1" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'mudstone',
    nameEn: 'Mudstone',
    nameFa: 'گل سنگ',
    category: 'sedimentary_clastic',
    width: 18,
    height: 14,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 0.9,
    description: 'Blocky massive mudstone texture',
    svgPatternDef: `
      <rect width="18" height="14" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="7" x2="6" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="12" y1="7" x2="18" y2="7" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="9" cy="4" r="0.7" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="9" cy="11" r="0.7" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="3" cy="12" r="0.7" fill="var(--pat-stroke, #0f172a)"/>
      <circle cx="15" cy="2" r="0.7" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'claystone',
    nameEn: 'Claystone',
    nameFa: 'رس سنگ',
    category: 'sedimentary_clastic',
    width: 16,
    height: 10,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 0.8,
    description: 'Fine parallel clay laminations',
    svgPatternDef: `
      <rect width="16" height="10" fill="var(--pat-bg, #ffffff)"/>
      <line x1="0" y1="2.5" x2="16" y2="2.5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="5.0" x2="16" y2="5.0" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <line x1="0" y1="7.5" x2="16" y2="7.5" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
    `
  },
  {
    id: 'conglomerate',
    nameEn: 'Conglomerate',
    nameFa: 'کنگلومرا',
    category: 'sedimentary_clastic',
    width: 28,
    height: 24,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.1,
    description: 'Rounded and sub-rounded pebbles and gravel in matrix',
    svgPatternDef: `
      <rect width="28" height="24" fill="var(--pat-bg, #ffffff)"/>
      <ellipse cx="7" cy="6" rx="4.5" ry="3.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="20" cy="8" rx="5.5" ry="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <ellipse cx="11" cy="17" rx="6" ry="4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <circle cx="23" cy="19" r="2.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="2" cy="16" r="1.5" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <circle cx="14" cy="5" r="1" fill="var(--pat-stroke, #0f172a)"/>
    `
  },
  {
    id: 'breccia',
    nameEn: 'Breccia',
    nameFa: 'برش',
    category: 'sedimentary_clastic',
    width: 26,
    height: 24,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1.1,
    description: 'Sharp angular clasts in clastic matrix',
    svgPatternDef: `
      <rect width="26" height="24" fill="var(--pat-bg, #ffffff)"/>
      <polygon points="4,2 10,4 7,10 2,7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="15,4 23,2 24,9 18,11" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="6,15 14,13 13,22 4,19" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
      <polygon points="17,16 23,14 25,21 19,23" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="1"/>
    `
  },
  {
    id: 'evaporites',
    nameEn: 'Evaporites / Gypsum / Halite',
    nameFa: 'تبخیری‌ها (گچ / سنگ نمک)',
    category: 'sedimentary_chemical',
    width: 20,
    height: 20,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#0f172a',
    defaultStrokeWidth: 1,
    description: 'Interlocking hopper crystal squares and chevron marks',
    svgPatternDef: `
      <rect width="20" height="20" fill="var(--pat-bg, #ffffff)"/>
      <rect x="2" y="2" width="7" height="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="2" y1="2" x2="9" y2="9" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <rect x="11" y="11" width="7" height="7" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <line x1="11" y1="11" x2="18" y2="18" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.8"/>
      <path d="M 12,4 L 15,7 L 18,4" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
      <path d="M 3,13 L 6,16 L 9,13" fill="none" stroke="var(--pat-stroke, #0f172a)" stroke-width="0.9"/>
    `
  },
  {
    id: 'igneous',
    nameEn: 'Igneous Rocks',
    nameFa: 'سنگ‌های آذرین',
    category: 'igneous',
    width: 24,
    height: 24,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#991b1b',
    defaultStrokeWidth: 1,
    description: 'Igneous intrusive/extrusive v-shapes and plus markers',
    svgPatternDef: `
      <rect width="24" height="24" fill="var(--pat-bg, #ffffff)"/>
      <path d="M 4,4 L 7,9 L 10,4" fill="none" stroke="var(--pat-stroke, #991b1b)" stroke-width="1"/>
      <path d="M 16,14 L 19,19 L 22,14" fill="none" stroke="var(--pat-stroke, #991b1b)" stroke-width="1"/>
      <line x1="17" y1="3" x2="21" y2="7" stroke="var(--pat-stroke, #991b1b)" stroke-width="1"/>
      <line x1="21" y1="3" x2="17" y2="7" stroke="var(--pat-stroke, #991b1b)" stroke-width="1"/>
      <line x1="4" y1="15" x2="8" y2="19" stroke="var(--pat-stroke, #991b1b)" stroke-width="1"/>
      <line x1="8" y1="15" x2="4" y2="19" stroke="var(--pat-stroke, #99171b)" stroke-width="1"/>
    `
  },
  {
    id: 'metamorphic',
    nameEn: 'Metamorphic Rocks',
    nameFa: 'سنگ‌های دگرگونی',
    category: 'metamorphic',
    width: 28,
    height: 18,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#581c87',
    defaultStrokeWidth: 1,
    description: 'Wavy foliation bands and crenulation folds',
    svgPatternDef: `
      <rect width="28" height="18" fill="var(--pat-bg, #ffffff)"/>
      <path d="M 0,4 Q 7,1 14,4 T 28,4" fill="none" stroke="var(--pat-stroke, #581c87)" stroke-width="1"/>
      <path d="M 0,10 Q 7,7 14,10 T 28,10" fill="none" stroke="var(--pat-stroke, #581c87)" stroke-width="1"/>
      <path d="M 0,16 Q 7,13 14,16 T 28,16" fill="none" stroke="var(--pat-stroke, #581c87)" stroke-width="1"/>
    `
  },
  {
    id: 'unconsolidated',
    nameEn: 'Unconsolidated Sediments',
    nameFa: 'رسوبات سست / آبرفت',
    category: 'sedimentary_clastic',
    width: 24,
    height: 20,
    defaultBgColor: '#ffffff',
    defaultStrokeColor: '#713f12',
    defaultStrokeWidth: 0.9,
    description: 'Loose gravel, silt, and sand mixture',
    svgPatternDef: `
      <rect width="24" height="20" fill="var(--pat-bg, #ffffff)"/>
      <circle cx="5" cy="5" r="1.5" fill="none" stroke="var(--pat-stroke, #713f12)" stroke-width="0.8"/>
      <circle cx="17" cy="7" r="1.8" fill="none" stroke="var(--pat-stroke, #713f12)" stroke-width="0.8"/>
      <circle cx="11" cy="15" r="2.0" fill="none" stroke="var(--pat-stroke, #713f12)" stroke-width="0.8"/>
      <circle cx="9" cy="4" r="0.7" fill="var(--pat-stroke, #713f12)"/>
      <circle cx="22" cy="14" r="0.7" fill="var(--pat-stroke, #713f12)"/>
      <circle cx="3" cy="16" r="0.7" fill="var(--pat-stroke, #713f12)"/>
    `
  },
  ...EXPANDED_PATTERNS_PART1,
  ...EXPANDED_PATTERNS_PART2
];

export const GRAIN_SIZE_ORDER: { id: string; label: string; labelFa: string; widthMultiplier: number }[] = [
  { id: 'clay', label: 'Clay / Mud', labelFa: 'رس / گل', widthMultiplier: 0.35 },
  { id: 'silt', label: 'Silt', labelFa: 'سیلت', widthMultiplier: 0.45 },
  { id: 'vf_sand', label: 'V. Fine Sand', labelFa: 'ماسه خیلی ریز', widthMultiplier: 0.55 },
  { id: 'f_sand', label: 'Fine Sand', labelFa: 'ماسه ریز', widthMultiplier: 0.65 },
  { id: 'm_sand', label: 'Med. Sand', labelFa: 'ماسه متوسط', widthMultiplier: 0.75 },
  { id: 'c_sand', label: 'Coarse Sand', labelFa: 'ماسه درشت', widthMultiplier: 0.85 },
  { id: 'vc_sand', label: 'V. Coarse Sand', labelFa: 'ماسه خیلی درشت', widthMultiplier: 0.92 },
  { id: 'gravel', label: 'Gravel / Clasts', labelFa: 'شن / گراول', widthMultiplier: 0.98 },
  { id: 'conglomerate', label: 'Conglomerate', labelFa: 'کنگلومرا', widthMultiplier: 1.0 },
  { id: 'breccia', label: 'Breccia', labelFa: 'برش', widthMultiplier: 1.0 },
];
