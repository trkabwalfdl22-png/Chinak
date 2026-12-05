/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - High-Fidelity Scientific SVG Vector Engine
 * Supports Publication-Grade Lithostratigraphic Columns, Scalloped Weathering Profiles,
 * Multi-Track Chronostratigraphy, Staircase Biostratigraphic Range Charts, and Multi-Section Correlation.
 */

import {
  StratProject,
  StratigraphicSection,
  StratigraphicLayer,
  SamplePoint,
  PageLayoutConfig,
  LithologyPattern,
  ContactType,
  ChronoUnit,
  UnitType,
  CanvasComponentInstance
} from '../types/stratigraphy';
import { DEFAULT_LITHOLOGY_PATTERNS } from '../constants/defaultPatterns';
import { SEDIMENTARY_STRUCTURES } from '../constants/sedimentaryStructures';
import {
  ensureLeftChronoColumnOrder,
  getMatchingChronoUnitsForComponent,
  isChronoOrRockColumnType
} from '../constants/canvasToolboxConfig';

export interface RenderOptions {
  selectedElementId?: string | null;
  selectedType?:
    | 'layer'
    | 'sample'
    | 'taxon'
    | 'biozone'
    | 'tie'
    | 'section'
    | 'chrono'
    | 'annotation'
    | 'component'
    | null;
  highlightColor?: string;
  isExport?: boolean;
  language?: 'fa' | 'en';
}

const UNIT_TO_METERS: Record<UnitType, number> = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048
};

/**
 * Converts a numeric stratigraphic value between units (m, cm, mm, ft)
 */
export function convertUnitValue(value: number, fromUnit: UnitType, toUnit: UnitType): number {
  if (fromUnit === toUnit) return value;
  const inMeters = value * (UNIT_TO_METERS[fromUnit] || 1);
  const converted = inMeters / (UNIT_TO_METERS[toUnit] || 1);
  return Number(converted.toFixed(4));
}

/**
 * Reconciles sample positions when layers are modified, reordered, or deleted.
 * - 'absolute' samples stay at their fixed stratigraphic elevation, and are flagged if out of bounds.
 * - 'relative_to_layer' samples shift with their parent layer's bottomElevation + offsetFromLayerBase,
 *   and are flagged if offsetFromLayerBase exceeds the layer's new thickness or if the layer was deleted.
 */
export function reconcileSamplesWithLayers(
  samples: SamplePoint[],
  layers: StratigraphicLayer[],
  baseElevation = 0
): SamplePoint[] {
  const minElev = layers.reduce((m, l) => Math.min(m, l.bottomElevation), baseElevation);
  const maxElev = layers.reduce((m, l) => Math.max(m, l.topElevation), baseElevation);

  return samples.map((s) => {
    if (s.positionMode === 'relative_to_layer' && s.layerId) {
      const parentLayer = layers.find((l) => l.id === s.layerId);
      if (!parentLayer) {
        return {
          ...s,
          isOutOfBounds: true,
          validationWarning: 'لایه مرجع این نمونه حذف شده است / Linked layer was deleted'
        };
      }
      const offset = s.offsetFromLayerBase ?? 0;
      const newElev = Number((parentLayer.bottomElevation + offset).toFixed(3));
      if (offset < 0 || offset > parentLayer.thickness + 0.0001) {
        return {
          ...s,
          elevation: newElev,
          isOutOfBounds: true,
          validationWarning: `فاصله نسبی (${offset}) از ضخامت لایه (${parentLayer.thickness}) بیشتر است / Relative offset exceeds layer thickness`
        };
      }
      return {
        ...s,
        elevation: newElev,
        isOutOfBounds: false,
        validationWarning: undefined
      };
    }

    // Default: 'absolute' elevation mode
    const outOfBounds = s.elevation < minElev - 0.001 || s.elevation > maxElev + 0.001;
    return {
      ...s,
      isOutOfBounds: outOfBounds,
      validationWarning: outOfBounds
        ? `ارتفاع نمونه (${s.elevation}) خارج از محدوده مقطع (${minElev} تا ${maxElev}) است / Sample elevation is outside section bounds`
        : undefined
    };
  });
}

/**
 * Generates an SVG path for contact boundaries between beds
 */
export function generateContactPath(
  x1: number,
  y: number,
  x2: number,
  type: ContactType,
  wavelength = 12,
  amplitude = 3
): string {
  const width = x2 - x1;
  if (width <= 0) return `M ${x1},${y}`;

  switch (type) {
    case 'sharp':
    case 'gradational':
    case 'fault':
      return `M ${x1},${y} L ${x2},${y}`;
    case 'wavy': {
      let path = `M ${x1},${y}`;
      const cycles = Math.max(2, Math.round(width / wavelength));
      const step = width / cycles;
      for (let i = 0; i < cycles; i++) {
        const cx1 = x1 + i * step + step * 0.25;
        const cy1 = y - amplitude;
        const cx2 = x1 + i * step + step * 0.75;
        const cy2 = y + amplitude;
        const ex = x1 + (i + 1) * step;
        path += ` C ${cx1},${cy1} ${cx2},${cy2} ${ex},${y}`;
      }
      return path;
    }
    case 'erosional': {
      let path = `M ${x1},${y}`;
      const count = Math.max(3, Math.round(width / 12));
      const step = width / count;
      for (let i = 0; i < count; i++) {
        const midX = x1 + (i + 0.5) * step;
        const midY = y + (i % 2 === 0 ? amplitude * 1.4 : -amplitude * 0.6);
        const nextX = x1 + (i + 1) * step;
        path += ` Q ${midX},${midY} ${nextX},${y}`;
      }
      return path;
    }
    case 'unconformity': {
      let path = `M ${x1},${y}`;
      const count = Math.max(6, Math.round(width / 7));
      const step = width / count;
      for (let i = 0; i < count; i++) {
        const mx = x1 + i * step + step * 0.5;
        const my = y + (i % 2 === 0 ? -3.2 : 3.2);
        const nx = x1 + (i + 1) * step;
        path += ` Q ${mx},${my} ${nx},${y}`;
      }
      return path;
    }
    default:
      return `M ${x1},${y} L ${x2},${y}`;
  }
}

/**
 * Generates the closed polygon path and right-edge weathering profile for a stratigraphic bed.
 * Supports scalloped rounded lobes (typical of marls/argillaceous beds) and nodular limestone ledges.
 */
function generateBedGeometry(
  xLeft: number,
  yTop: number,
  yBot: number,
  bedWidth: number,
  layer: StratigraphicLayer
): { fillPath: string; rightEdgePath: string; internalSubLines: string } {
  const height = Math.max(1, yBot - yTop);
  const xRight = xLeft + bedWidth;

  let style = layer.edgeStyle || 'auto';
  if (style === 'auto') {
    if (
      layer.lithologyId.includes('marl') ||
      layer.lithologyId === 'argillaceous_limestone' ||
      layer.lithologyId.includes('shale')
    ) {
      style = height >= 10 ? 'scalloped' : 'straight';
    } else if (
      layer.lithologyId.includes('limestone') ||
      layer.lithologyId.includes('dolostone') ||
      layer.lithologyId.includes('stone') && (
        layer.lithologyId.includes('pack') ||
        layer.lithologyId.includes('grain') ||
        layer.lithologyId.includes('wacke') ||
        layer.lithologyId.includes('bound') ||
        layer.lithologyId.includes('float') ||
        layer.lithologyId.includes('rud')
      )
    ) {
      style = height >= 14 ? 'nodular' : 'straight';
    } else {
      style = 'straight';
    }
  }

  if (style === 'scalloped' && height >= 8) {
    const lobes =
      layer.lobeCount && layer.lobeCount > 0
        ? layer.lobeCount
        : Math.max(1, Math.round(height / 36));
    const lobeH = height / lobes;
    const bulge = Math.min(7, Math.max(3.5, lobeH * 0.16));

    let rightEdge = `M ${xRight - bulge * 0.4},${yTop}`;
    for (let i = 0; i < lobes; i++) {
      const lyTop = yTop + i * lobeH;
      const lyBot = yTop + (i + 1) * lobeH;
      const cy1 = lyTop + lobeH * 0.2;
      const cy2 = lyTop + lobeH * 0.8;
      rightEdge += ` C ${xRight + bulge},${cy1} ${xRight + bulge},${cy2} ${xRight - bulge * 0.4},${lyBot}`;
    }

    const fillPath = `M ${xLeft},${yBot} L ${xLeft},${yTop} L ${xRight - bulge * 0.4},${yTop} ${rightEdge.replace(
      /^M [^C]+/,
      ''
    )} L ${xLeft},${yBot} Z`;

    return { fillPath, rightEdgePath: rightEdge, internalSubLines: '' };
  }

  if (style === 'nodular' && height >= 12) {
    const ledges =
      layer.lobeCount && layer.lobeCount > 0
        ? layer.lobeCount
        : Math.max(2, Math.round(height / 22));
    const ledgeH = height / ledges;
    let rightEdge = `M ${xRight},${yTop}`;
    for (let i = 0; i < ledges; i++) {
      const lyTop = yTop + i * ledgeH;
      const lyBot = yTop + (i + 1) * ledgeH;
      const offset = i % 2 === 0 ? 2.2 : -1.5;
      rightEdge += ` L ${xRight + offset},${lyTop + 2} L ${xRight + offset},${lyBot - 2} L ${xRight},${lyBot}`;
    }
    const fillPath = `M ${xLeft},${yBot} L ${xLeft},${yTop} L ${xRight},${yTop} ${rightEdge.replace(
      /^M [^L]+/,
      ''
    )} L ${xLeft},${yBot} Z`;
    return { fillPath, rightEdgePath: rightEdge, internalSubLines: '' };
  }

  const fillPath = `M ${xLeft},${yBot} L ${xLeft},${yTop} L ${xRight},${yTop} L ${xRight},${yBot} Z`;
  const rightEdgePath = `M ${xRight},${yTop} L ${xRight},${yBot}`;
  return { fillPath, rightEdgePath, internalSubLines: '' };
}

/**
 * Calculates minimum elevation in project units for a section (can be < 0 for basal substrate)
 */
export function getSectionMinElevation(section: StratigraphicSection): number {
  let min = section.baseElevation !== undefined ? section.baseElevation : 0;
  if (section.layers && section.layers.length > 0) {
    section.layers.forEach((l) => {
      if (l.bottomElevation < min) min = l.bottomElevation;
    });
  }
  if (section.chronoUnits && section.chronoUnits.length > 0) {
    section.chronoUnits.forEach((cu) => {
      if (cu.bottomElevation < min) min = cu.bottomElevation;
    });
  }
  return Number(min.toFixed(2));
}

/**
 * Calculates total height in project units for a section from its real data
 */
export function getSectionMaxElevation(section: StratigraphicSection): number {
  let max = 0;
  if (section.layers && section.layers.length > 0) {
    max = section.layers.reduce((m, l) => Math.max(m, l.topElevation), 0);
  }
  if (section.taxa && section.taxa.length > 0) {
    section.taxa.forEach((t) => {
      t.ranges.forEach((r) => {
        if (r.lad > max) max = r.lad;
      });
    });
  }
  if (section.biozones && section.biozones.length > 0) {
    section.biozones.forEach((bz) => {
      if (bz.topElevation > max) max = bz.topElevation;
    });
  }
  if (section.chronoUnits && section.chronoUnits.length > 0) {
    section.chronoUnits.forEach((cu) => {
      if (cu.topElevation > max) max = cu.topElevation;
    });
  }
  return max > 0 ? Number(max.toFixed(2)) : 5;
}

/**
 * Finds all unique lithology patterns actually used in a project's sections
 */
export function getUsedPatterns(
  sections: StratigraphicSection[],
  customPatterns: LithologyPattern[] = []
): LithologyPattern[] {
  // Custom patterns with the same id override default patterns (allowing user edits to default patterns)
  const patternMap = new Map<string, LithologyPattern>();
  DEFAULT_LITHOLOGY_PATTERNS.forEach((p) => patternMap.set(p.id, p));
  (customPatterns || []).forEach((p) => patternMap.set(p.id, p));
  const allPatterns = Array.from(patternMap.values());

  const usedIds = new Set<string>();

  sections.forEach((sec) => {
    if (sec.legendPatternsOverride && sec.legendPatternsOverride.length > 0) {
      sec.legendPatternsOverride.forEach((id) => usedIds.add(id));
    }
    sec.layers.forEach((l) => {
      if (l.lithologyId) usedIds.add(l.lithologyId);
    });
  });

  const uniqueMap = new Map<string, LithologyPattern>();
  const firstOverride = sections[0]?.legendPatternsOverride;
  if (firstOverride && firstOverride.length > 0) {
    firstOverride.forEach((id) => {
      const found = patternMap.get(id);
      if (found && !uniqueMap.has(found.id)) {
        uniqueMap.set(found.id, found);
      }
    });
  }

  allPatterns.forEach((p) => {
    if (usedIds.has(p.id) && !uniqueMap.has(p.id)) {
      uniqueMap.set(p.id, p);
    }
  });

  return Array.from(uniqueMap.values());
}

/**
 * Generates the SVG Pattern <defs> block
 */
export function generateSvgDefs(
  patterns: LithologyPattern[],
  customBgColorMap: Record<string, string> = {},
  idPrefix = 'pat'
): string {
  return `
    <defs>
      <marker id="marker-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"/>
      </marker>
      ${patterns
        .map((pat) => {
          const _bg = customBgColorMap[pat.id] || pat.defaultBgColor || '#ffffff';
          const stroke = pat.defaultStrokeColor || '#0f172a';
          const resolvedSvgDef = pat.svgPatternDef
            .replace(/var\(--pat-bg,\s*[^)]+\)/g, 'none')
            .replace(/var\(--pat-stroke,\s*[^)]+\)/g, stroke);
          const imageTag = pat.imageUrl
            ? `<image href="${escapeXml(pat.imageUrl)}" x="0" y="0" width="${pat.width}" height="${pat.height}" preserveAspectRatio="xMidYMid slice"/>`
            : '';
          return `
          <pattern id="${idPrefix}-${pat.id}" width="${pat.width}" height="${pat.height}" patternUnits="userSpaceOnUse">
            <style>
              #${idPrefix}-${pat.id} { --pat-bg: ${_bg}; --pat-stroke: ${stroke}; }
            </style>
            ${imageTag}
            ${pat.imageUrl ? '' : resolvedSvgDef}
          </pattern>
        `;
        })
        .join('\n')}
    </defs>
  `;
}

/**
 * Renders sample point symbols
 */
export function renderSampleMarker(
  x: number,
  y: number,
  symbol: SamplePoint['symbol'],
  color = '#0f172a',
  size = 4.5
): string {
  switch (symbol) {
    case 'tick':
      return `<line x1="${x - 6}" y1="${y}" x2="${x}" y2="${y}" stroke="${color}" stroke-width="1.8"/>`;
    case 'circle':
      return `<circle cx="${x}" cy="${y}" r="${size}" fill="${color}" stroke="#0f172a" stroke-width="1"/>`;
    case 'square':
      return `<rect x="${x - size}" y="${y - size}" width="${size * 2}" height="${size * 2}" fill="${color}" stroke="#0f172a" stroke-width="1"/>`;
    case 'triangle':
      return `<polygon points="${x},${y - size * 1.3} ${x - size * 1.2},${y + size * 0.8} ${x + size * 1.2},${y + size * 0.8}" fill="${color}" stroke="#0f172a" stroke-width="1"/>`;
    case 'diamond':
      return `<polygon points="${x},${y - size * 1.3} ${x + size * 1.1},${y} ${x},${y + size * 1.3} ${x - size * 1.1},${y}" fill="${color}" stroke="#0f172a" stroke-width="1"/>`;
    case 'star': {
      const p = [];
      for (let i = 0; i < 5; i++) {
        const outerAngle = (i * 72 - 18) * (Math.PI / 180);
        const innerAngle = (i * 72 + 18) * (Math.PI / 180);
        p.push(`${x + size * 1.3 * Math.cos(outerAngle)},${y + size * 1.3 * Math.sin(outerAngle)}`);
        p.push(`${x + size * 0.6 * Math.cos(innerAngle)},${y + size * 0.6 * Math.sin(innerAngle)}`);
      }
      return `<polygon points="${p.join(' ')}" fill="${color}" stroke="#0f172a" stroke-width="1"/>`;
    }
  }
}

/**
 * Converts mm to pixels at 96 DPI (~3.7795 px/mm)
 */
export function mmToPx(mm: number): number {
  return Math.round(mm * 3.779528);
}

/**
 * Calculates page dimensions in pixels
 */
export function getPageDimensionsPx(layout: PageLayoutConfig): { width: number; height: number } {
  let wMm = 210;
  let hMm = 297;

  if (layout.paperSize === 'A4') {
    wMm = layout.orientation === 'portrait' ? 210 : 297;
    hMm = layout.orientation === 'portrait' ? 297 : 210;
  } else if (layout.paperSize === 'A3') {
    wMm = layout.orientation === 'portrait' ? 297 : 420;
    hMm = layout.orientation === 'portrait' ? 420 : 297;
  } else if (layout.paperSize === 'Letter') {
    wMm = layout.orientation === 'portrait' ? 215.9 : 279.4;
    hMm = layout.orientation === 'portrait' ? 279.4 : 215.9;
  } else {
    wMm = layout.customWidthMm || 210;
    hMm = layout.customHeightMm || 297;
  }

  return { width: mmToPx(wMm), height: mmToPx(hMm) };
}

/**
 * Groups chronostratigraphic & rock units into distinct vertical columns (e.g. Series/Epoch, Age/Stage, Rock Unit/Formation)
 */
function groupChronoColumns(
  units: ChronoUnit[],
  isFa: boolean
): { header: string; units: ChronoUnit[] }[] {
  if (!units || units.length === 0) return [];

  const levelOrder: Record<string, number> = {
    Eon: 1,
    Era: 2,
    Period: 3,
    Series: 4,
    Epoch: 5,
    Stage: 6,
    Age: 7,
    Formation: 8,
    RockUnit: 9,
    Member: 10
  };

  const defaultHeaders: Record<string, { en: string; fa: string }> = {
    Eon: { en: 'Eon', fa: 'ابردوران' },
    Era: { en: 'Era', fa: 'دوران' },
    Period: { en: 'Period', fa: 'دوره' },
    Series: { en: 'Series', fa: 'ردیف (Series)' },
    Epoch: { en: 'Epoch', fa: 'دور (Epoch)' },
    Stage: { en: 'Stage', fa: 'اشکوب' },
    Age: { en: 'Age', fa: 'عصر (Age)' },
    Formation: { en: 'Rock Unit', fa: 'واحد سنگی / سازند' },
    RockUnit: { en: 'Rock Unit', fa: 'واحد سنگی' },
    Member: { en: 'Member', fa: 'عضو (Member)' }
  };

  const groups = new Map<string, { order: number; header: string; units: ChronoUnit[] }>();

  units.forEach((u) => {
    const key = u.columnHeader || u.level;
    if (!groups.has(key)) {
      const def = defaultHeaders[u.level] || { en: u.level, fa: u.level };
      groups.set(key, {
        order: levelOrder[u.level] || 99,
        header: u.columnHeader || (isFa ? def.fa : def.en),
        units: []
      });
    }
    groups.get(key)!.units.push(u);
  });

  return Array.from(groups.values()).sort((a, b) => a.order - b.order);
}

/**
 * Generates the complete standalone scientific SVG string for the project
 */
export function generateProjectSvgString(
  project: StratProject,
  options: RenderOptions = {}
): string {
  const { layout } = project;
  const { width: basePageWidth, height: pageHeight } = getPageDimensionsPx(layout);
  const isFa = options.language === 'fa';

  const usedPatterns = getUsedPatterns(project.sections, project.customPatterns);
  const patternMap = new Map<string, LithologyPattern>();
  DEFAULT_LITHOLOGY_PATTERNS.forEach((p) => patternMap.set(p.id, p));
  (project.customPatterns || []).forEach((p) => patternMap.set(p.id, p));
  const allPatterns = Array.from(patternMap.values());
  const defsSvg = generateSvgDefs(allPatterns);

  const margins = layout?.marginsMm || { top: 15, bottom: 15, left: 15, right: 15 };
  const marginTop = mmToPx(margins.top ?? 15);
  const marginBottom = mmToPx(margins.bottom ?? 15);
  const marginLeft = mmToPx(margins.left ?? 15);
  const marginRight = mmToPx(margins.right ?? 15);

  const offsets = project.elementOffsets || {};
  const getOffsetAttr = (key: string) => {
    const off = offsets[key];
    if (!off || (off.x === 0 && off.y === 0)) return '';
    return ` transform="translate(${off.x}, ${off.y})"`;
  };
  const getOffsetXY = (key: string) => {
    const off = offsets[key];
    return { dx: off?.x || 0, dy: off?.y || 0 };
  };

  const hasModularList = Array.isArray(project.canvasComponents);
  const rawVisibleComps = (project.canvasComponents || []).filter((c) => c.visible);
  const visibleModularComps: CanvasComponentInstance[] = hasModularList
    ? layout.customColumnOrder
      ? [...rawVisibleComps].sort((a, b) => a.order - b.order)
      : ensureLeftChronoColumnOrder(rawVisibleComps)
    : [];

  const findModComp = (type: CanvasComponentInstance['type']) =>
    visibleModularComps.find((c) => c.type === type);

  const titleModComp = findModComp('chart_title');
  const subtitleModComp = findModComp('subtitle_notes');
  const legendModComp = findModComp('lithology_legend');
  const scaleBarModComp = findModComp('scale_bar');
  const infoBoxModComp = findModComp('project_info_box');

  const hasTitleHeader = hasModularList
    ? Boolean(titleModComp || subtitleModComp || layout.figureNumber)
    : Boolean(layout.title || layout.figureNumber || layout.subtitle);
  const activeBannerSection =
    project.sections.find((s) => s.id === project.activeSectionId && s.showHeaderBanner) ||
    project.sections.find((s) => s.showHeaderBanner);
  const sectionBannerHeight = activeBannerSection
    ? (activeBannerSection.headerBannerHeight || 52) + 10
    : 0;
  const headerHeight = (hasTitleHeader ? 58 : 10) + sectionBannerHeight;

  const effectiveLegendPatterns =
    usedPatterns.length > 0 ? usedPatterns : DEFAULT_LITHOLOGY_PATTERNS.slice(0, 4);

  const showLegendActive = hasModularList ? Boolean(legendModComp) : layout.showLegend !== false;
  const legendPos = legendModComp?.config.legendPosition || layout.legendPosition || 'bottom';
  const isRightLegend = legendPos === 'right';
  const legendLang: 'fa' | 'en' | 'both' = layout.legendLanguage || 'both';
  const formatLegendPatternLabel = (pat: LithologyPattern) => {
    if (legendLang === 'fa') return pat.nameFa || pat.nameEn;
    if (legendLang === 'en') return pat.nameEn || pat.nameFa;
    return pat.nameFa && pat.nameFa !== pat.nameEn ? `${pat.nameFa} (${pat.nameEn})` : pat.nameEn;
  };
  const legendCols = legendModComp?.config.columns || layout.legendColumns || 3;
  const legendRows = Math.ceil(Math.max(1, effectiveLegendPatterns.length) / legendCols);
  const bottomLegendHeight =
    showLegendActive && !isRightLegend ? Math.max(92, 48 + legendRows * 24) : 16;

  const hasAnyVisibleTaxa = project.sections.some(
    (s) =>
      ((s.taxa || []).some((t) => t.isVisible !== false) && layout.showFossilChart !== false) ||
      Boolean(findModComp('fossil_chart') || findModComp('taxon_labels'))
  );
  // Extra top clearance when vertical species names or modular column headers are placed above the section
  const topColumnHeaderClearance = hasAnyVisibleTaxa ? 135 : 102;

  const chartAreaY = marginTop + headerHeight + topColumnHeaderClearance;
  const chartAreaHeight = Math.max(
    240,
    pageHeight -
      marginTop -
      marginBottom -
      headerHeight -
      topColumnHeaderClearance -
      bottomLegendHeight
  );

  const axisModComp = findModComp('thickness_axis') || findModComp('depth_axis');

  // Exact min and max elevation across sections
  const minElevGlobal = Math.min(
    ...project.sections.map((s) => getSectionMinElevation(s)),
    axisModComp?.config.minElevation ?? 0,
    0
  );
  const rawMaxElev = Math.max(
    ...project.sections.map((s) => getSectionMaxElevation(s)),
    axisModComp?.config.maxElevation ?? 0
  );
  const maxElevGlobal = Math.max(
    rawMaxElev,
    hasModularList && rawMaxElev <= 0.5 ? 10 : 0.5
  );
  const totalElevSpan = Math.max(0.5, maxElevGlobal - minElevGlobal);

  // Vertical scale ratio (px per unit)
  const scaleRatio = chartAreaHeight / totalElevSpan;
  const chartBottomY = chartAreaY + chartAreaHeight;

  // Exact coordinate conversion function: elevToY(minElevGlobal) === chartBottomY, elevToY(maxElevGlobal) === chartAreaY
  const elevToY = (elev: number) =>
    Number((chartBottomY - (elev - minElevGlobal) * scaleRatio).toFixed(2));

  // Check if any layer in the project has an unconformity contact
  const hasUnconformity =
    layout.showUnconformityInLegend !== false &&
    project.sections.some((s) =>
      s.layers.some((l) => l.topContact === 'unconformity' || l.bottomContact === 'unconformity')
    );

  // Render Sections
  const sectionOutputs: {
    id: string;
    leftX: number;
    rightX: number;
    lithoLeftX: number;
    lithoRightX: number;
  }[] = [];

  let currentSecX = marginLeft + 14;
  let sectionsSvg = '';

  project.sections.forEach((section) => {
    const hasSectionElements =
      (section.layers && section.layers.length > 0) ||
      (section.samples && section.samples.length > 0) ||
      (section.taxa && section.taxa.length > 0) ||
      (section.biozones && section.biozones.length > 0) ||
      (section.chronoUnits && section.chronoUnits.length > 0) ||
      (hasModularList && visibleModularComps.length > 0);
    if (!hasSectionElements) return;

    const secMinElev =
      axisModComp?.config.minElevation !== undefined
        ? axisModComp.config.minElevation
        : getSectionMinElevation(section);
    const secMaxElev = Math.max(
      getSectionMaxElevation(section),
      axisModComp?.config.maxElevation ?? 0,
      hasModularList && getSectionMaxElevation(section) <= 0.5 ? 10 : 0.5
    );
    const scaleTopElev = Math.max(
      secMaxElev,
      axisModComp?.config.maxElevation ?? 0,
      section.maxScaleElevation ?? 0
    );
    const startSecX = currentSecX;
    const topY = elevToY(scaleTopElev);
    const botY = elevToY(secMinElev);
    const totalBoxHeight = Math.max(2, botY - topY);

    // Helper to wrap a modular component in a selectable group with selection outline
    const wrapModularGroup = (
      comp: CanvasComponentInstance,
      innerSvg: string,
      boxX: number,
      boxY: number,
      boxW: number,
      boxH: number
    ) => {
      const isCompSelected =
        !options.isExport &&
        options.selectedType === 'component' &&
        options.selectedElementId === comp.id;
      return `
        <g id="comp-${comp.id}" data-comp-id="${comp.id}" data-comp-type="${comp.type}" class="canvas-comp-group cursor-move"${getOffsetAttr(`comp-${comp.id}`)}>
          ${innerSvg}
          ${
            isCompSelected
              ? `<rect x="${boxX - 3}" y="${boxY - 3}" width="${boxW + 6}" height="${boxH + 6}" rx="4" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,3" pointer-events="none"/>`
              : ''
          }
        </g>
      `;
    };

    // Helper to build Thickness / Depth Axis SVG at a given X
    const renderThicknessAxis = (
      axisX: number,
      comp?: CanvasComponentInstance,
      isDepth = false
    ) => {
      const scaleWidth = comp?.width || 44;
      const axisSpineX = axisX + scaleWidth - 4;
      const tickFontSize = comp?.fontSize || layout.scaleFontSize || 11;
      const spineStrokeW = comp?.strokeWidth || layout.scaleStrokeWidth || 1.8;
      const strokeCol = comp?.strokeColor || '#0f172a';
      const showNums = comp?.config.showNumbers !== false;
      const unitLabel = comp?.config.unit || section.unit;
      const headerLabel = comp?.title || (isDepth ? 'Depth' : 'Thickness');
      const minE = comp?.config.minElevation ?? 0;
      const maxE = comp?.config.maxElevation ?? scaleTopElev;

      let sSvg = `
        <g id="${isDepth ? 'depth' : 'scale'}-axis-${section.id}">
          <rect x="${axisX}" y="${elevToY(maxE)}" width="${scaleWidth}" height="${Math.max(2, elevToY(minE) - elevToY(maxE))}" fill="transparent"/>
          <line x1="${axisSpineX}" y1="${elevToY(minE)}" x2="${axisSpineX}" y2="${elevToY(maxE)}" stroke="${strokeCol}" stroke-width="${spineStrokeW}"/>
          <text x="${axisSpineX - 8}" y="${topY - 8}" transform="rotate(-90, ${axisSpineX - 8}, ${topY - 8})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="11.5" font-weight="700" fill="${strokeCol}">
            ${escapeXml(headerLabel)}
          </text>
          ${
            !headerLabel.includes('(')
              ? `<text x="${axisSpineX + 5}" y="${topY - 14}" transform="rotate(-90, ${axisSpineX + 5}, ${topY - 14})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="10.5" font-weight="700" fill="${strokeCol}">
            (${escapeXml(unitLabel)})
          </text>`
              : ''
          }
      `;

      let step = comp?.config.majorStep || layout.scaleInterval || 10;
      if (!comp?.config.majorStep) {
        if (maxE <= 3 && step > 0.5) step = 0.5;
        else if (maxE <= 10 && step > 2) step = 2;
      }
      step = Math.max(0.1, step);

      const subdivisions = Math.max(
        1,
        comp?.config.minorSubdivisions || layout.scaleSubdivisions || 1
      );
      const minorStep = step / subdivisions;

      if (subdivisions > 1) {
        for (
          let mElev = minE;
          mElev <= maxE + 0.001;
          mElev = Number((mElev + minorStep).toFixed(4))
        ) {
          const y = elevToY(mElev);
          sSvg += `<line x1="${axisSpineX - 4.5}" y1="${y}" x2="${axisSpineX}" y2="${y}" stroke="${strokeCol}" stroke-width="${Math.max(1, spineStrokeW - 0.5)}"/>`;
        }
      }

      for (let elev = minE; elev <= maxE + 0.001; elev = Number((elev + step).toFixed(4))) {
        const y = elevToY(elev);
        const displayVal =
          isDepth && comp?.config.invertDepth
            ? Number((maxE - elev).toFixed(2))
            : Number(elev.toFixed(2));
        sSvg += `
          <line x1="${axisSpineX - 9}" y1="${y}" x2="${axisSpineX}" y2="${y}" stroke="${strokeCol}" stroke-width="${spineStrokeW}"/>
          ${
            showNums
              ? `<text x="${axisSpineX - 11}" y="${y + 4}" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="${tickFontSize}" font-weight="700" fill="${strokeCol}">
            ${displayVal}
          </text>`
              : ''
          }
        `;
      }

      if ((maxE - minE) % step > 0.05) {
        const topScaleY = elevToY(maxE);
        const topVal = isDepth && comp?.config.invertDepth ? 0 : Number(maxE.toFixed(2));
        sSvg += `
          <line x1="${axisSpineX - 9}" y1="${topScaleY}" x2="${axisSpineX}" y2="${topScaleY}" stroke="${strokeCol}" stroke-width="${spineStrokeW}"/>
          ${
            showNums
              ? `<text x="${axisSpineX - 11}" y="${topScaleY + 4}" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="${tickFontSize}" font-weight="700" fill="${strokeCol}">
            ${topVal}
          </text>`
              : ''
          }
        `;
      }

      if (layout.hasScaleBreak) {
        const breakY = elevToY(maxE * 0.5);
        sSvg += `
          <g id="scale-break-${section.id}">
            <rect x="${axisSpineX - 7}" y="${breakY - 4}" width="14" height="8" fill="#ffffff"/>
            <path d="M ${axisSpineX - 7},${breakY - 3} L ${axisSpineX + 7},${breakY - 1} M ${axisSpineX - 7},${breakY + 1} L ${axisSpineX + 7},${breakY + 3}" stroke="#dc2626" stroke-width="1.6"/>
          </g>
        `;
      }

      sSvg += `</g>`;
      return { svg: sSvg, width: scaleWidth };
    };

    // Helper to render Lithology Column at a given X
    const renderLithologyTrack = (lithoColX: number, comp?: CanvasComponentInstance) => {
      const baseColWidth = comp?.width || section.columnWidth || 110;
      const colHeader = comp?.title || 'Lithology';
      let layersSvg = `
        <g id="lithology-col-${section.id}">
          <text x="${lithoColX + baseColWidth / 2 + 4}" y="${topY - 8}" transform="rotate(-90, ${lithoColX + baseColWidth / 2 + 4}, ${topY - 8})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="${comp?.fontSize || 12}" font-weight="700" fill="${comp?.strokeColor || '#0f172a'}">
            ${escapeXml(colHeader)}
          </text>
      `;

      if (!section.layers || section.layers.length === 0) {
        // Render clean empty lithology column frame when no beds exist yet
        layersSvg += `
          <rect x="${lithoColX}" y="${topY}" width="${baseColWidth}" height="${totalBoxHeight}" fill="#f8fafc" stroke="${comp?.strokeColor || '#64748b'}" stroke-width="1.3" stroke-dasharray="5,3"/>
          <text x="${lithoColX + baseColWidth / 2}" y="${topY + totalBoxHeight / 2}" text-anchor="middle" font-size="10" font-weight="600" fill="#64748b">
            ${isFa ? 'ستون لیتولوژی (آماده افزودن لایه)' : 'Lithology Column (Ready)'}
          </text>
        `;
      } else {
        section.layers.forEach((layer, lIdx) => {
          const yBot = elevToY(layer.bottomElevation);
          const yTop = elevToY(layer.topElevation);
          const bedHeight = Math.max(1, yBot - yTop);
          const useWeathering = comp ? comp.config.showWeathering !== false : true;
          const bedWidth =
            baseColWidth *
            (useWeathering && layer.weatheringProfile !== undefined ? layer.weatheringProfile : 1.0);
          const isSelected = options.selectedElementId === layer.id;
          const bedStroke = layer.strokeColor || comp?.strokeColor || '#0f172a';

          const { fillPath, rightEdgePath } = generateBedGeometry(
            lithoColX,
            yTop,
            yBot,
            bedWidth,
            layer
          );

          const topContactPath = generateContactPath(
            lithoColX,
            yTop,
            lithoColX + bedWidth,
            comp && comp.config.showContacts === false ? 'sharp' : layer.topContact
          );
          const bottomContactPath = generateContactPath(
            lithoColX,
            yBot,
            lithoColX + bedWidth,
            comp && comp.config.showContacts === false ? 'sharp' : layer.bottomContact
          );

          let sedIconSvg = '';
          if (
            (!comp || comp.config.showSedStructures !== false) &&
            layer.sedStructures &&
            layer.sedStructures.length > 0 &&
            bedHeight >= 16
          ) {
            const matchedStructs = layer.sedStructures
              .map((sid) => SEDIMENTARY_STRUCTURES.find((s) => s.id === sid))
              .filter((s): s is NonNullable<typeof s> => Boolean(s))
              .slice(0, 3);
            matchedStructs.forEach((struct, sIdx) => {
              const offsetX = lithoColX + Math.max(4, bedWidth - 25 - sIdx * 23);
              sedIconSvg += `
                <g transform="translate(${offsetX}, ${yTop + bedHeight / 2 - 9}) scale(0.9)">
                  <rect x="0" y="0" width="22" height="18" rx="2" fill="#ffffff" fill-opacity="0.92" stroke="#0f172a" stroke-width="0.7"/>
                  <path d="${struct.svgPath}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
                </g>
              `;
            });
          }

          const showLabelsInsideBed =
            layout.showBedLabelsInColumn !== false && !layer.hideBedLabel && bedHeight >= 14;
          const showBedNum =
            (comp ? comp.config.showBedNumbers !== false : layout.showBedNumbersInColumn) &&
            bedHeight >= 12;

          const resolvedLithoId =
            layer.lithologyId && patternMap.has(layer.lithologyId)
              ? layer.lithologyId
              : 'limestone';
          const patDefaultBg = patternMap.get(resolvedLithoId)?.defaultBgColor || '#ffffff';

          const bedUnit = layer.inputUnit || section.unit;
          const bedDisplayVal =
            layer.displayThickness !== undefined && layer.inputUnit
              ? layer.displayThickness
              : layer.inputUnit && layer.inputUnit !== section.unit
              ? convertUnitValue(layer.thickness, section.unit, layer.inputUnit)
              : Number(layer.thickness.toFixed(3));

          layersSvg += `
            <g id="layer-${layer.id}" class="strat-bed-group cursor-pointer"${getOffsetAttr(`layer-${layer.id}`)}>
              <path d="${fillPath}" fill="${layer.color || patDefaultBg}" stroke="none"/>
              <path d="${fillPath}" fill="url(#pat-${resolvedLithoId})" stroke="none"/>
              <path d="${topContactPath}" fill="none" stroke="${bedStroke}" stroke-width="${
            layer.topContact === 'unconformity' || layer.topContact === 'fault' ? '1.8' : '1.3'
          }" stroke-dasharray="${
            layer.topContact === 'gradational'
              ? '4,3'
              : layer.topContact === 'fault'
              ? '6,3'
              : 'none'
          }"/>
              <path d="${bottomContactPath}" fill="none" stroke="${bedStroke}" stroke-width="${
            layer.bottomContact === 'unconformity' || layer.bottomContact === 'fault' ? '1.8' : '1.3'
          }" stroke-dasharray="${
            layer.bottomContact === 'gradational'
              ? '4,3'
              : layer.bottomContact === 'fault'
              ? '6,3'
              : 'none'
          }"/>
              <line x1="${lithoColX}" y1="${yTop}" x2="${lithoColX}" y2="${yBot}" stroke="${bedStroke}" stroke-width="1.6"/>
              <path d="${rightEdgePath}" fill="none" stroke="${bedStroke}" stroke-width="1.5"/>

              ${
                isSelected
                  ? `<rect x="${lithoColX - 2}" y="${yTop - 1}" width="${bedWidth + 4}" height="${bedHeight + 2}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,2"/>`
                  : ''
              }

              ${
                showBedNum
                  ? `<text x="${lithoColX + 4}" y="${yTop + 10}" font-size="8" font-weight="700" font-family="monospace" fill="#0f172a" paint-order="stroke" stroke="#ffffff" stroke-width="2">#${lIdx + 1}</text>`
                  : ''
              }

              ${
                showLabelsInsideBed
                  ? `
                <text x="${lithoColX + 6}" y="${yTop + bedHeight / 2 + 3.5}" font-size="9" font-weight="700" fill="#0f172a" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">
                  ${escapeXml(layer.name)}
                </text>
                <text x="${lithoColX + bedWidth - 6}" y="${yTop + bedHeight / 2 + 3.5}" text-anchor="end" font-size="8.5" font-weight="600" font-family="monospace" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">
                  ${bedDisplayVal}${bedUnit}
                </text>
              `
                  : ''
              }

              ${sedIconSvg}
            </g>
          `;
        });
      }

      layersSvg += `</g>`;
      return { svg: layersSvg, width: baseColWidth };
    };

    // Helper to render a single Chrono / Rock Unit track (supports multiple independent custom-sized rectangles)
    const renderChronoTrackUnits = (
      tx: number,
      trackWidth: number,
      header: string,
      units: ChronoUnit[],
      tIdx: string | number,
      comp?: CanvasComponentInstance
    ) => {
      const strokeCol = comp?.strokeColor || '#0f172a';
      const fillCol = comp?.fillColor || '#ffffff';
      const effectiveTrackW = Math.max(
        trackWidth,
        ...units.map((u) => (u.customWidth && u.customWidth >= 18 ? u.customWidth : 0))
      );
      return `
        <g id="chrono-track-${section.id}-${tIdx}" transform="translate(${tx}, 0)">
          <rect x="0" y="${topY}" width="${effectiveTrackW}" height="${totalBoxHeight}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="${comp?.strokeWidth || 1.3}"/>
          <text x="${effectiveTrackW / 2 + 4}" y="${topY - 8}" transform="rotate(-90, ${effectiveTrackW / 2 + 4}, ${topY - 8})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="${comp?.fontSize || 12}" font-weight="700" fill="${strokeCol}">
            ${escapeXml(header)}
          </text>
          ${units
            .map((cu) => {
              const yUnitTop = elevToY(cu.topElevation);
              const yUnitBot = elevToY(cu.bottomElevation);
              const h = Math.max(2, yUnitBot - yUnitTop);
              const boxW =
                cu.customWidth && cu.customWidth >= 18 ? cu.customWidth : effectiveTrackW;
              const boxX = (effectiveTrackW - boxW) / 2;
              const boxStroke = cu.strokeColor || strokeCol;
              const boxStrokeW = cu.strokeWidth || comp?.strokeWidth || 1.3;
              const rawLabel = cu.nameEn || cu.nameFa || '';
              const fullLabel = cu.memberName ? `${rawLabel} (${cu.memberName})` : rawLabel;
              const midY = yUnitTop + h / 2;
              const fontSize =
                cu.fontSize || comp?.fontSize || (h < 28 ? 7.8 : h < 48 ? 9.5 : 11.5);
              const isSelected = options.selectedElementId === cu.id;
              const orient = cu.textOrientation || comp?.config.textOrientation || 'vertical';

              const lines = fullLabel.includes('\n')
                ? fullLabel.split('\n')
                : h < 38 && fullLabel.includes(' ')
                ? fullLabel.split(/\s+/)
                : [fullLabel];

              const lineGap = fontSize + 1.5;
              const startLx = boxX + boxW / 2 - ((lines.length - 1) * lineGap) / 2 + 3;

              return `
                <g id="chrono-${cu.id}" class="cursor-pointer"${getOffsetAttr(`chrono-${cu.id}`)}>
                  <rect x="${boxX}" y="${yUnitTop}" width="${boxW}" height="${h}" fill="${cu.color || fillCol}" stroke="none"/>
                  <line x1="${boxX}" y1="${yUnitTop}" x2="${boxX}" y2="${yUnitBot}" stroke="${boxStroke}" stroke-width="${boxStrokeW}"/>
                  <line x1="${boxX + boxW}" y1="${yUnitTop}" x2="${boxX + boxW}" y2="${yUnitBot}" stroke="${boxStroke}" stroke-width="${boxStrokeW}"/>
                  <line x1="${boxX}" y1="${yUnitTop}" x2="${boxX + boxW}" y2="${yUnitTop}" stroke="${boxStroke}" stroke-width="${boxStrokeW}" ${
                cu.isDashedTop ? 'stroke-dasharray="3,2"' : ''
              }/>
                  <line x1="${boxX}" y1="${yUnitBot}" x2="${boxX + boxW}" y2="${yUnitBot}" stroke="${boxStroke}" stroke-width="${boxStrokeW}" ${
                cu.isDashedBottom ? 'stroke-dasharray="3,2"' : ''
              }/>
                  ${
                    isSelected
                      ? `<rect x="${boxX + 1.5}" y="${yUnitTop + 1.5}" width="${Math.max(4, boxW - 3)}" height="${Math.max(2, h - 3)}" fill="#10b981" fill-opacity="0.08" stroke="#059669" stroke-width="2.2" stroke-dasharray="4,2"/>`
                      : ''
                  }
                  ${lines
                    .map((ln, lIdx) => {
                      const lx = startLx + lIdx * lineGap;
                      if (orient === 'horizontal') {
                        return `<text x="${boxX + boxW / 2}" y="${midY + (lIdx - (lines.length - 1) / 2) * lineGap + 3}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${fontSize}" font-weight="700" fill="${boxStroke}">${escapeXml(ln)}</text>`;
                      }
                      return `<text x="${lx}" y="${midY}" transform="rotate(-90, ${lx}, ${midY})" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${fontSize}" font-weight="700" fill="${boxStroke}">${escapeXml(ln)}</text>`;
                    })
                    .join('')}
                </g>
              `;
            })
            .join('')}
        </g>
      `;
    };

    // Helper to render Fossil Range Chart
    const renderFossilChartTrack = (trackX: number, comp?: CanvasComponentInstance) => {
      const taxaList = (section.taxa || []).filter((t) => t.isVisible !== false);
      const taxonSpacing = comp?.config.colWidth || layout.taxonSpacing || 22;
      const taxonFontSize = comp?.fontSize || layout.taxonFontSize || 10.5;
      const labelAngle =
        comp?.config.labelAngle !== undefined
          ? comp.config.labelAngle
          : layout.taxonLabelAngle !== undefined
          ? layout.taxonLabelAngle
          : -90;
      const showDots = comp ? comp.config.showDots !== false : true;
      const showSpeciesGuides = hasModularList
        ? Boolean(findModComp('species_guide_lines'))
        : false;
      const showTaxonHeader = hasModularList
        ? !(
            project.canvasComponents?.some((c) => c.type === 'taxon_labels') &&
            !findModComp('taxon_labels')
          )
        : true;

      // Assign column track index for each taxon:
      // If a taxon has collinearWithTaxonId pointing to an earlier taxon, it shares the exact same vertical track!
      const trackByTaxonId = new Map<string, number>();
      let nextTrackIdx = 0;
      taxaList.forEach((t) => {
        if (t.collinearWithTaxonId && trackByTaxonId.has(t.collinearWithTaxonId)) {
          trackByTaxonId.set(t.id, trackByTaxonId.get(t.collinearWithTaxonId)!);
        } else if (typeof t.columnTrack === 'number' && t.columnTrack >= 0) {
          trackByTaxonId.set(t.id, t.columnTrack);
          if (t.columnTrack >= nextTrackIdx) nextTrackIdx = t.columnTrack + 1;
        } else {
          trackByTaxonId.set(t.id, nextTrackIdx);
          nextTrackIdx++;
        }
      });
      const totalTracks = Math.max(1, nextTrackIdx);

      const fossilColWidth = Math.max(
        comp?.width || 160,
        taxaList.length > 0 ? totalTracks * taxonSpacing + 28 : 160
      );
      const rangeTopY = elevToY(scaleTopElev);
      const rangeBotY = elevToY(secMinElev);

      if (taxaList.length === 0) {
        const emptyFossilSvg = `
          <g id="taxa-col-${section.id}" transform="translate(${trackX}, 0)">
            <rect x="0" y="${rangeTopY}" width="${fossilColWidth}" height="${Math.max(2, rangeBotY - rangeTopY)}" fill="#f8fafc" stroke="${comp?.strokeColor || '#0f172a'}" stroke-width="1.3"/>
            <text x="${fossilColWidth / 2 + 4}" y="${rangeTopY - 8}" transform="rotate(-90, ${fossilColWidth / 2 + 4}, ${rangeTopY - 8})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="11.5" font-weight="700" fill="#0f172a">
              ${escapeXml(comp?.title || 'Fossil Distribution')}
            </text>
            <line x1="${fossilColWidth * 0.25}" y1="${rangeTopY}" x2="${fossilColWidth * 0.25}" y2="${rangeBotY}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
            <line x1="${fossilColWidth * 0.5}" y1="${rangeTopY}" x2="${fossilColWidth * 0.5}" y2="${rangeBotY}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
            <line x1="${fossilColWidth * 0.75}" y1="${rangeTopY}" x2="${fossilColWidth * 0.75}" y2="${rangeBotY}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
            <text x="${fossilColWidth / 2}" y="${rangeTopY + (rangeBotY - rangeTopY) / 2}" text-anchor="middle" font-size="10" fill="#64748b">
              ${isFa ? 'نمودار پراکندگی فسیل‌ها (آماده ثبت تاکسون)' : 'Fossil Range Chart (Ready)'}
            </text>
          </g>
        `;
        return { svg: emptyFossilSvg, width: fossilColWidth };
      }

      let biozoneBandsSvg = '';
      if (section.biozones && section.biozones.length > 0) {
        biozoneBandsSvg = section.biozones
          .map((bz, bIdx) => {
            const byTop = elevToY(bz.topElevation);
            const byBot = elevToY(bz.bottomElevation);
            const bh = Math.max(1, byBot - byTop);
            const bandFill = bIdx % 2 === 0 ? '#e2e2e2' : '#ffffff';
            return `<rect x="0" y="${byTop}" width="${fossilColWidth}" height="${bh}" fill="${bandFill}" stroke="none"/>`;
          })
          .join('');
      }

      const labelPlacement = layout.taxonLabelPlacement || 'above_lad';

      // Precompute coordinates of each taxon (including drag offset) so dotted connections can link any two taxa accurately
      const taxonCoords = new Map<
        string,
        { tx: number; highestLadY: number; lowestFadY: number; highestLadElev: number; lowestFadElev: number }
      >();
      taxaList.forEach((t, tIdx) => {
        const trackNum = trackByTaxonId.get(t.id) ?? tIdx;
        const { dx: tDx, dy: tDy } = getOffsetXY(`taxon-${t.id}`);
        const tx = 14 + trackNum * taxonSpacing + (t.labelOffsetX || 0) + tDx;
        let highestLadElev = 0;
        let lowestFadElev = scaleTopElev;
        t.ranges.forEach((r) => {
          if (r.lad > highestLadElev) highestLadElev = r.lad;
          if (r.fad < lowestFadElev) lowestFadElev = r.fad;
        });
        taxonCoords.set(t.id, {
          tx,
          highestLadY: elevToY(highestLadElev) + tDy,
          lowestFadY: elevToY(lowestFadElev) + tDy,
          highestLadElev,
          lowestFadElev
        });
      });

      // Render dotted/dashed connections between taxa (either via t.connectToTaxonId, t.collinearWithTaxonId, or section.taxonConnections)
      let taxonConnectionsSvg = '';
      taxaList.forEach((t) => {
        const targetId = t.connectToTaxonId || t.collinearWithTaxonId;
        if (!targetId) return;
        const srcCoord = taxonCoords.get(t.id);
        const dstCoord = taxonCoords.get(targetId);
        if (!srcCoord || !dstCoord) return;

        // Determine connection endpoints (typically from lower taxon's LAD to upper taxon's FAD)
        let y1 = srcCoord.highestLadY;
        let y2 = dstCoord.lowestFadY;
        if (t.connectFromPoint === 'fad') y1 = srcCoord.lowestFadY;
        else if (t.connectFromPoint === 'lad') y1 = srcCoord.highestLadY;
        else if (srcCoord.lowestFadElev >= dstCoord.highestLadElev) {
          y1 = srcCoord.lowestFadY;
          y2 = dstCoord.highestLadY;
        }
        if (t.connectToPoint === 'fad') y2 = dstCoord.lowestFadY;
        else if (t.connectToPoint === 'lad') y2 = dstCoord.highestLadY;

        const connStyle = t.connectLineStyle || 'dotted';
        const dashAttr =
          connStyle === 'solid'
            ? ''
            : connStyle === 'dashed'
            ? 'stroke-dasharray="5,3"'
            : 'stroke-dasharray="2.4,2.4"';

        taxonConnectionsSvg += `
          <g class="taxon-connection-line">
            <line x1="${srcCoord.tx}" y1="${y1}" x2="${dstCoord.tx}" y2="${y2}" stroke="${t.color || '#1e293b'}" stroke-width="1.5" ${dashAttr}/>
            <circle cx="${(srcCoord.tx + dstCoord.tx) / 2}" cy="${(y1 + y2) / 2}" r="1.8" fill="${t.color || '#2563eb'}"/>
          </g>
        `;
      });

      if (section.taxonConnections && section.taxonConnections.length > 0) {
        section.taxonConnections.forEach((conn) => {
          const srcCoord = taxonCoords.get(conn.fromTaxonId);
          const dstCoord = taxonCoords.get(conn.toTaxonId);
          if (!srcCoord || !dstCoord) return;
          const y1 = conn.fromPoint === 'fad' ? srcCoord.lowestFadY : srcCoord.highestLadY;
          const y2 = conn.toPoint === 'lad' ? dstCoord.highestLadY : dstCoord.lowestFadY;
          const dashAttr =
            conn.style === 'solid'
              ? ''
              : conn.style === 'dashed'
              ? 'stroke-dasharray="5,3"'
              : 'stroke-dasharray="2.4,2.4"';
          taxonConnectionsSvg += `
            <g id="taxon-conn-${conn.id}">
              <line x1="${srcCoord.tx}" y1="${y1}" x2="${dstCoord.tx}" y2="${y2}" stroke="${conn.color || '#0f172a'}" stroke-width="1.5" ${dashAttr}/>
              ${
                conn.label
                  ? `<text x="${(srcCoord.tx + dstCoord.tx) / 2 + 4}" y="${(y1 + y2) / 2}" font-size="8.5" font-weight="700" fill="${conn.color || '#0f172a'}">${escapeXml(conn.label)}</text>`
                  : ''
              }
            </g>
          `;
        });
      }

      const fSvg = `
        <g id="taxa-col-${section.id}" transform="translate(${trackX}, 0)">
          <rect x="0" y="${rangeTopY}" width="${fossilColWidth}" height="${Math.max(2, rangeBotY - rangeTopY)}" fill="#ffffff" stroke="none"/>
          ${biozoneBandsSvg}
          <line x1="0" y1="${rangeTopY}" x2="${fossilColWidth}" y2="${rangeTopY}" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="0" y1="${rangeBotY}" x2="${fossilColWidth}" y2="${rangeBotY}" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="${fossilColWidth}" y1="${rangeTopY}" x2="${fossilColWidth}" y2="${rangeBotY}" stroke="#cbd5e1" stroke-width="1.2"/>
          ${taxonConnectionsSvg}
          ${taxaList
            .map((t, tIdx) => {
              const trackNum = trackByTaxonId.get(t.id) ?? tIdx;
              const tx = 14 + trackNum * taxonSpacing + (t.labelOffsetX || 0);
              const color = t.color || comp?.strokeColor || '#0f172a';
              const strokeW = comp?.config.lineThickness || t.lineWidth || 1.6;

              let highestLadElev = 0;
              let lowestFadElev = scaleTopElev;
              t.ranges.forEach((r) => {
                if (r.lad > highestLadElev) highestLadElev = r.lad;
                if (r.fad < lowestFadElev) lowestFadElev = r.fad;
              });
              const highestLadY = elevToY(highestLadElev);

              const rangesMarkup = t.ranges
                .map((range) => {
                  const yFad = elevToY(range.fad);
                  const yLad = elevToY(range.lad);
                  const segStyle =
                    range.lineStyle ||
                    t.lineStyle ||
                    (range.isFadInferred || range.isDiscontinuous ? 'dotted' : 'solid');
                  const dashAttr =
                    segStyle === 'dashed'
                      ? 'stroke-dasharray="5,3"'
                      : segStyle === 'dotted'
                      ? 'stroke-dasharray="2.2,2.2"'
                      : '';

                  return `
                    <line x1="${tx}" y1="${yFad}" x2="${tx}" y2="${yLad}" stroke="${color}" stroke-width="${strokeW}" ${dashAttr}/>
                    ${
                      showDots
                        ? `
                      <circle cx="${tx}" cy="${yFad}" r="2.7" fill="${color}"/>
                      <circle cx="${tx}" cy="${yLad}" r="2.7" fill="${color}"/>
                      ${(range.intermediateOccurrences || [])
                        .map(
                          (occ) =>
                            `<circle cx="${tx}" cy="${elevToY(occ.elevation)}" r="2.7" fill="${color}"/>`
                        )
                        .join('')}
                    `
                        : ''
                    }
                  `;
                })
                .join('');

              const baseLabelY =
                labelPlacement === 'above_lad'
                  ? highestLadY - 7 + (t.labelOffsetY || 0)
                  : topY - 10 + (t.labelOffsetY || 0);
              const isTaxonSelected = options.selectedElementId === t.id;

              const taxonLines = t.scientificName.includes('\n')
                ? t.scientificName.split('\n')
                : highestLadElev >= scaleTopElev * 0.85 &&
                  t.scientificName.length > 18 &&
                  !t.scientificName.endsWith('sp.')
                ? splitTaxonNameTwoLines(t.scientificName)
                : [t.scientificName];

              const guideLineSvg =
                t.showGuideLine || showSpeciesGuides
                  ? `<line x1="0" y1="${highestLadY}" x2="${tx}" y2="${highestLadY}" stroke="#94a3b8" stroke-width="0.8" stroke-dasharray="2,2"/>
                     <line x1="${tx}" y1="${rangeTopY}" x2="${tx}" y2="${rangeBotY}" stroke="#cbd5e1" stroke-width="0.6" stroke-dasharray="2,3"/>`
                  : '';

              return `
              <g id="taxon-${t.id}" class="cursor-move"${getOffsetAttr(`taxon-${t.id}`)}>
                <rect x="${tx - 9}" y="${Math.min(baseLabelY - 85, rangeTopY)}" width="18" height="${Math.max(20, rangeBotY - Math.min(baseLabelY - 85, rangeTopY))}" fill="transparent"/>
                ${
                  isTaxonSelected
                    ? `<rect x="${tx - 8}" y="${rangeTopY}" width="16" height="${Math.max(2, rangeBotY - rangeTopY)}" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`
                    : ''
                }
                ${guideLineSvg}
                ${
                  showTaxonHeader
                    ? taxonLines
                        .map((ln, lIdx) => {
                          const lx =
                            tx + 3.5 + (lIdx - (taxonLines.length - 1) / 2) * (taxonFontSize + 1);
                          if (labelAngle === 0) {
                            return `<text x="${tx}" y="${baseLabelY - (taxonLines.length - 1 - lIdx) * (taxonFontSize + 2)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${taxonFontSize}" font-style="${comp?.config.italicNames === false ? 'normal' : 'italic'}" font-weight="700" fill="${isTaxonSelected ? '#1d4ed8' : '#0f172a'}" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">${escapeXml(ln)}</text>`;
                          }
                          return `<text x="${lx}" y="${baseLabelY}" transform="rotate(${labelAngle}, ${lx}, ${baseLabelY})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="${taxonFontSize}" font-style="${comp?.config.italicNames === false ? 'normal' : 'italic'}" font-weight="700" fill="${isTaxonSelected ? '#1d4ed8' : '#0f172a'}" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">${escapeXml(ln)}</text>`;
                        })
                        .join('')
                    : ''
                }
                ${rangesMarkup}
              </g>
            `;
            })
            .join('')}
        </g>
      `;
      return { svg: fSvg, width: fossilColWidth };
    };

    let lithoLeftX = currentSecX;
    let lithoRightX = currentSecX + (section.columnWidth || 110);

    // ========================================================
    // A. MODULAR COMPONENT-DRIVEN SECTION RENDERING
    // ========================================================
    if (hasModularList) {
      let secInnerSvg = '';
      let renderedFossilChart = false;
      let renderedBiozones = false;
      const renderedChronoUnitIds = new Set<string>();

      // Identify which chrono units are matched by any modular chrono component (even hidden ones)
      const allChronoComps = (project.canvasComponents || []).filter((c) =>
        isChronoOrRockColumnType(c.type)
      );
      allChronoComps.forEach((cc) => {
        getMatchingChronoUnitsForComponent(cc, section.chronoUnits || []).forEach((u) =>
          renderedChronoUnitIds.add(u.id)
        );
      });

      // Any chrono units added directly in LayerManager that aren't tied to a modular component
      // must still render on the far LEFT before the Thickness Axis and Lithology column
      const unmappedChronoUnits = (section.chronoUnits || []).filter(
        (u) => !renderedChronoUnitIds.has(u.id)
      );
      let renderedUnmappedChrono = false;
      const renderUnmappedLeftChronoIfNeeded = () => {
        if (renderedUnmappedChrono || unmappedChronoUnits.length === 0) return;
        renderedUnmappedChrono = true;
        const extraTracks = groupChronoColumns(unmappedChronoUnits, isFa);
        const trackWidth = layout.chronoColumnWidth || 38;
        extraTracks.forEach((track, tIdx) => {
          secInnerSvg += renderChronoTrackUnits(
            currentSecX,
            trackWidth,
            track.header,
            track.units,
            `extra-${tIdx}`
          );
          currentSecX += trackWidth + 6;
        });
      };

      visibleModularComps.forEach((comp) => {
        if (!isChronoOrRockColumnType(comp.type) && comp.type !== 'chart_title' && comp.type !== 'subtitle_notes') {
          renderUnmappedLeftChronoIfNeeded();
        }

        switch (comp.type) {
          case 'era_column':
          case 'rock_unit_column':
          case 'period_column':
          case 'series_column':
          case 'stage_age_column': {
            const matchingUnits = getMatchingChronoUnitsForComponent(
              comp,
              section.chronoUnits || []
            );

            const defaultBoxLabel =
              comp.config.boxText ||
              (comp.type === 'era_column'
                ? 'Mesozoic'
                : comp.type === 'rock_unit_column'
                ? section.formationName || 'Dalichai Formation'
                : comp.type === 'period_column'
                ? 'Jurassic'
                : comp.type === 'series_column'
                ? 'Middle Jurassic'
                : 'Bajocian - Bathonian');

            const unitsToRender: ChronoUnit[] =
              matchingUnits.length > 0
                ? matchingUnits
                : [
                    {
                      id: `placeholder_${comp.id}`,
                      level: comp.config.chronoLevel || 'Formation',
                      columnHeader: comp.title,
                      nameEn: defaultBoxLabel,
                      nameFa: defaultBoxLabel,
                      bottomElevation: secMinElev,
                      topElevation: scaleTopElev,
                      color: comp.fillColor || '#ffffff',
                      textOrientation: comp.config.textOrientation || 'vertical'
                    }
                  ];

            const trackW = Math.max(
              comp.width || 42,
              ...unitsToRender.map((u) => (u.customWidth && u.customWidth >= 18 ? u.customWidth : 0))
            );
            const cSvg = renderChronoTrackUnits(
              currentSecX,
              trackW,
              comp.title,
              unitsToRender,
              comp.id,
              comp
            );
            secInnerSvg += wrapModularGroup(
              comp,
              cSvg,
              currentSecX,
              topY,
              trackW,
              totalBoxHeight
            );
            currentSecX += trackW + 6;
            break;
          }

          case 'thickness_axis':
          case 'depth_axis': {
            const res = renderThicknessAxis(
              currentSecX,
              comp,
              comp.type === 'depth_axis'
            );
            secInnerSvg += wrapModularGroup(
              comp,
              res.svg,
              currentSecX,
              topY,
              res.width,
              totalBoxHeight
            );
            currentSecX += res.width + 8;
            break;
          }

          case 'lithology_column': {
            lithoLeftX = currentSecX;
            const res = renderLithologyTrack(currentSecX, comp);
            lithoRightX = currentSecX + res.width;
            secInnerSvg += wrapModularGroup(
              comp,
              res.svg,
              currentSecX,
              topY,
              res.width,
              totalBoxHeight
            );
            currentSecX += res.width + 12;
            break;
          }

          case 'sample_column': {
            const sampleTrackW = comp.width || layout.sampleColumnWidth || 42;
            const sSvg = renderSampleSpineTrack(
              section,
              currentSecX,
              sampleTrackW,
              elevToY,
              scaleTopElev,
              topY,
              options.selectedElementId,
              comp.title,
              offsets
            );
            secInnerSvg += wrapModularGroup(
              comp,
              sSvg,
              currentSecX,
              topY,
              sampleTrackW,
              totalBoxHeight
            );
            currentSecX += sampleTrackW + 8;
            break;
          }

          case 'fossil_chart':
          case 'taxon_labels': {
            if (renderedFossilChart) break;
            renderedFossilChart = true;
            const fComp = findModComp('fossil_chart') || comp;
            const res = renderFossilChartTrack(currentSecX, fComp);
            secInnerSvg += wrapModularGroup(
              fComp,
              res.svg,
              currentSecX,
              topY,
              res.width,
              totalBoxHeight
            );
            currentSecX += res.width + 8;
            break;
          }

          case 'biozone_column': {
            renderedBiozones = true;
            const bzWidth = comp.width || layout.biozoneColumnWidth || 72;
            const effectiveSection: StratigraphicSection =
              section.biozones && section.biozones.length > 0
                ? section
                : {
                    ...section,
                    biozones: [
                      {
                        id: `placeholder_bz_${comp.id}`,
                        name: 'Biozone I',
                        type: 'assemblage_zone',
                        bottomElevation: secMinElev,
                        topElevation: scaleTopElev,
                        color: comp.fillColor || '#f8fafc',
                        labelOrientation: comp.config.textOrientation || 'vertical'
                      }
                    ]
                  };
            const bzSvg = renderBiozonesColumn(
              effectiveSection,
              currentSecX,
              bzWidth,
              elevToY,
              scaleTopElev,
              options,
              isFa,
              comp.title,
              offsets
            );
            secInnerSvg += wrapModularGroup(
              comp,
              bzSvg,
              currentSecX,
              topY,
              bzWidth,
              totalBoxHeight
            );
            currentSecX += bzWidth + 10;
            break;
          }

          default:
            break;
        }
      });

      renderUnmappedLeftChronoIfNeeded();

      // CRITICAL FALLBACK: If the section has active taxa that were not rendered by an explicit modular component,
      // ALWAYS render the Fossil Range Chart track so taxa are NEVER lost or invisible on the canvas!
      const unmappedTaxa = (section.taxa || []).filter((t) => t.isVisible !== false);
      if (!renderedFossilChart && unmappedTaxa.length > 0 && layout.showFossilChart !== false) {
        renderedFossilChart = true;
        const res = renderFossilChartTrack(currentSecX);
        secInnerSvg += res.svg;
        currentSecX += res.width + 8;
      }

      // Similarly for Biozones: if the section has biozones that were not rendered by a modular component, auto-render them
      const unmappedBiozones = section.biozones || [];
      if (!renderedBiozones && unmappedBiozones.length > 0 && layout.showBiozoneColumn !== false) {
        renderedBiozones = true;
        const bzWidth = layout.biozoneColumnWidth || 72;
        const bzSvg = renderBiozonesColumn(
          section,
          currentSecX,
          bzWidth,
          elevToY,
          scaleTopElev,
          options,
          isFa,
          undefined,
          offsets
        );
        secInnerSvg += bzSvg;
        currentSecX += bzWidth + 10;
      }

      const sectionSpanW = Math.max(120, currentSecX - startSecX);

      // Render section-spanning interval highlight boxes, FAD/LAD datum lines, and custom datum lines
      visibleModularComps.forEach((comp) => {
        if (comp.type === 'highlight_box') {
          const bElev = comp.config.bottomElevation ?? secMinElev;
          const tElev = comp.config.topElevation ?? scaleTopElev * 0.5;
          const yT = elevToY(Math.max(bElev, tElev));
          const yB = elevToY(Math.min(bElev, tElev));
          const h = Math.max(4, yB - yT);
          const lbl = comp.config.label || comp.title;
          const hlSvg = `
            <g>
              <rect x="${startSecX}" y="${yT}" width="${sectionSpanW}" height="${h}" fill="${comp.fillColor || '#fef08a'}" fill-opacity="${comp.opacity ?? 0.25}" stroke="${comp.strokeColor || '#ca8a04'}" stroke-width="${comp.strokeWidth || 1.2}" stroke-dasharray="4,2"/>
              <text x="${startSecX + sectionSpanW - 6}" y="${yT + 13}" text-anchor="end" font-size="${comp.fontSize || 10}" font-weight="700" fill="${comp.strokeColor || '#854d0e'}" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">
                ${escapeXml(lbl)} (${bElev}-${tElev}${section.unit})
              </text>
            </g>
          `;
          secInnerSvg += wrapModularGroup(comp, hlSvg, startSecX, yT, sectionSpanW, h);
        } else if (comp.type === 'fad_lad_marker') {
          const elev = comp.config.elevation ?? scaleTopElev * 0.4;
          const yPos = elevToY(elev);
          const datumType = comp.config.datumType || 'FAD';
          const taxonName = comp.config.taxonName || comp.title;
          const strokeCol = comp.strokeColor || '#dc2626';
          const dash =
            comp.config.lineStyle === 'dotted'
              ? 'stroke-dasharray="2,2"'
              : comp.config.lineStyle === 'solid'
              ? ''
              : 'stroke-dasharray="6,3"';
          const mSvg = `
            <g>
              <line x1="${startSecX}" y1="${yPos}" x2="${startSecX + sectionSpanW}" y2="${yPos}" stroke="${strokeCol}" stroke-width="${comp.strokeWidth || 1.6}" ${dash}/>
              <polygon points="${startSecX + sectionSpanW},${yPos} ${startSecX + sectionSpanW - 8},${yPos - 4} ${startSecX + sectionSpanW - 8},${yPos + 4}" fill="${strokeCol}"/>
              <text x="${startSecX + sectionSpanW - 12}" y="${yPos - 5}" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="${comp.fontSize || 10}" font-style="italic" font-weight="700" fill="${strokeCol}" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">
                ${escapeXml(datumType)}: ${escapeXml(taxonName)} (${elev}${section.unit})
              </text>
            </g>
          `;
          secInnerSvg += wrapModularGroup(comp, mSvg, startSecX, yPos - 14, sectionSpanW, 20);
        } else if (comp.type === 'custom_line_label') {
          const elev = comp.config.elevation ?? scaleTopElev * 0.5;
          const yPos = elevToY(elev);
          const lbl = comp.config.label || comp.title;
          const strokeCol = comp.strokeColor || '#0284c7';
          const dash =
            comp.config.lineStyle === 'dotted'
              ? 'stroke-dasharray="2,2"'
              : comp.config.lineStyle === 'solid'
              ? ''
              : 'stroke-dasharray="5,3"';
          const cLineSvg = `
            <g>
              <line x1="${startSecX}" y1="${yPos}" x2="${startSecX + sectionSpanW}" y2="${yPos}" stroke="${strokeCol}" stroke-width="${comp.strokeWidth || 1.5}" ${dash}/>
              <text x="${startSecX + 8}" y="${yPos - 5}" font-size="${comp.fontSize || 10.5}" font-weight="700" fill="${strokeCol}" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">
                ${escapeXml(lbl)} (${elev}${section.unit})
              </text>
            </g>
          `;
          secInnerSvg += wrapModularGroup(comp, cLineSvg, startSecX, yPos - 14, sectionSpanW, 20);
        }
      });

      sectionsSvg += `<g id="section-${section.id}">${secInnerSvg}</g>`;
    } else {
      // ========================================================
      // B. LEGACY / PRESET RENDERING (Dalichai Fig. 1 & Fig. 2)
      // ========================================================
      const visibleTaxa =
        layout.showFossilChart === false
          ? []
          : (section.taxa || []).filter((t) => t.isVisible !== false);
      const biozoneOnRight =
        layout.biozonePosition === 'right' ||
        (visibleTaxa.length > 0 && layout.biozonePosition !== 'left');

      // 1. Multi-Track Chronostratigraphic / Lithostratigraphic Units
      let chronoColSvg = '';
      const chronoTracks =
        layout.showChronoColumn === false ? [] : groupChronoColumns(section.chronoUnits || [], isFa);
      if (chronoTracks.length > 0) {
        const trackWidth = layout.chronoColumnWidth || 28;
        chronoTracks.forEach((track, tIdx) => {
          chronoColSvg += renderChronoTrackUnits(
            currentSecX,
            trackWidth,
            track.header,
            track.units,
            tIdx
          );
          currentSecX += trackWidth;
        });
        currentSecX += 6;
      }

      // 2. Biozones Column on Left
      let leftBiozonesColSvg = '';
      if (
        layout.showBiozoneColumn !== false &&
        !biozoneOnRight &&
        section.biozones &&
        section.biozones.length > 0
      ) {
        const biozoneWidth = layout.biozoneColumnWidth || 68;
        leftBiozonesColSvg = renderBiozonesColumn(
          section,
          currentSecX,
          biozoneWidth,
          elevToY,
          scaleTopElev,
          options,
          isFa,
          undefined,
          offsets
        );
        currentSecX += biozoneWidth + 6;
      }

      // 3. Vertical Scale Axis on Left (default)
      let scaleSvg = '';
      if (layout.scalePosition !== 'right') {
        const res = renderThicknessAxis(currentSecX);
        scaleSvg = res.svg;
        currentSecX += res.width + 8;
      }

      const samplePos =
        section.sampleTrackPosition === 'left_of_litho'
          ? 'left'
          : section.sampleTrackPosition === 'right_of_litho'
          ? 'right'
          : visibleTaxa.length > 0
          ? 'right'
          : 'left';

      let leftSamplesSvg = '';
      if (
        layout.showSampleColumn !== false &&
        samplePos === 'left' &&
        section.samples &&
        section.samples.length > 0
      ) {
        const sampleTrackWidth = layout.sampleColumnWidth || 36;
        leftSamplesSvg = renderSampleSpineTrack(
          section,
          currentSecX,
          sampleTrackWidth,
          elevToY,
          scaleTopElev,
          topY,
          options.selectedElementId,
          undefined,
          offsets
        );
        currentSecX += sampleTrackWidth + 10;
      }

      // 4. Lithology Column
      lithoLeftX = currentSecX;
      const lithoRes = renderLithologyTrack(currentSecX);
      const layersSvg = lithoRes.svg;
      lithoRightX = lithoLeftX + lithoRes.width;
      currentSecX = lithoRightX + 12;

      if (layout.scalePosition === 'right') {
        const res = renderThicknessAxis(currentSecX);
        scaleSvg = res.svg;
        currentSecX += res.width + 8;
      }

      // 5. Sample No. Track on Right
      let rightSamplesSvg = '';
      if (
        layout.showSampleColumn !== false &&
        samplePos === 'right' &&
        section.samples &&
        section.samples.length > 0
      ) {
        const sampleTrackWidth = layout.sampleColumnWidth || 36;
        rightSamplesSvg = renderSampleSpineTrack(
          section,
          currentSecX,
          sampleTrackWidth,
          elevToY,
          scaleTopElev,
          topY,
          options.selectedElementId,
          undefined,
          offsets
        );
        currentSecX += sampleTrackWidth + 6;
      }

      // 6. Biostratigraphic Fossil Range Chart Column
      let fossilColSvg = '';
      if (visibleTaxa.length > 0) {
        const fRes = renderFossilChartTrack(currentSecX);
        fossilColSvg = fRes.svg;
        currentSecX += fRes.width;
      }

      // 7. Right-Side Biozones Column
      let rightBiozonesColSvg = '';
      if (
        layout.showBiozoneColumn !== false &&
        biozoneOnRight &&
        section.biozones &&
        section.biozones.length > 0
      ) {
        const biozoneWidth = layout.biozoneColumnWidth || 64;
        rightBiozonesColSvg = renderBiozonesColumn(
          section,
          currentSecX,
          biozoneWidth,
          elevToY,
          scaleTopElev,
          options,
          isFa,
          undefined,
          offsets
        );
        currentSecX += biozoneWidth + 12;
      }

      sectionsSvg += `
        <g id="section-${section.id}">
          ${chronoColSvg}
          ${leftBiozonesColSvg}
          ${scaleSvg}
          ${leftSamplesSvg}
          ${layersSvg}
          ${rightSamplesSvg}
          ${fossilColSvg}
          ${rightBiozonesColSvg}
        </g>
      `;
    }

    sectionOutputs.push({
      id: section.id,
      leftX: startSecX,
      rightX: currentSecX,
      lithoLeftX,
      lithoRightX
    });

    currentSecX += 36;
  });

  // 8. Publication Legend + Unconformity + Graphical Scale Bar + Project Info Box
  const defaultLegendTitle =
    legendLang === 'fa'
      ? 'راهنمای لیتولوژی و علائم چینه‌شناسی'
      : legendLang === 'en'
      ? 'Lithological & Stratigraphic Legend'
      : 'راهنمای لیتولوژی و علائم (Legend)';
  const legendTitleText = legendModComp?.title || layout.legendTitle || defaultLegendTitle;
  const itemBoxW = legendModComp?.config.swatchWidth || layout.legendBoxWidth || 64;
  const itemBoxH = legendModComp?.config.swatchHeight || layout.legendBoxHeight || 26;
  const itemGapY = layout.legendRowGap || 34;
  const legendFontSz = legendModComp?.fontSize || layout.legendFontSize || 13;

  const unconformityLabelText =
    legendLang === 'fa'
      ? 'ناپیوستگی فرسایشی'
      : legendLang === 'en'
      ? 'Unconformity'
      : 'ناپیوستگی (Unconformity)';
  const scaleTitleText =
    scaleBarModComp?.title ||
    (legendLang === 'fa' ? 'مقیاس' : legendLang === 'en' ? 'Scale' : 'مقیاس (Scale)');

  let rightLegendSvg = '';
  const showScaleBarActive = hasModularList
    ? Boolean(scaleBarModComp)
    : layout.showScaleBar !== false;

  const rightSidebarStartX = currentSecX + 12;
  const infoBoxReserveTop = infoBoxModComp ? (infoBoxModComp.height || 128) + 22 : 0;

  if (showLegendActive && isRightLegend && effectiveLegendPatterns.length > 0) {
    const legendX = rightSidebarStartX;
    const legendHeightPx = 50 + effectiveLegendPatterns.length * itemGapY + 105;
    const legendStartY = Math.max(
      chartAreaY + infoBoxReserveTop + 16,
      chartBottomY - legendHeightPx
    );

    const scaleMeters =
      scaleBarModComp?.config.scaleBarMeters || layout.scaleBarMeters || 4;
    const scaleBarPx = Math.max(48, Math.min(110, Math.round(scaleMeters * scaleRatio)));
    const unconfY = legendStartY + 42 + effectiveLegendPatterns.length * itemGapY + 8;
    const scaleBarY = hasUnconformity ? unconfY + 26 : unconfY + 4;

    const isLegendSelected =
      !options.isExport &&
      options.selectedType === 'component' &&
      legendModComp &&
      options.selectedElementId === legendModComp.id;

    const legendKey = legendModComp ? `comp-${legendModComp.id}` : 'figure-legend-right';
    const { dx: legDx, dy: legDy } = getOffsetXY(legendKey);

    rightLegendSvg = `
      <g id="${legendKey}" data-comp-id="${legendModComp?.id || ''}" class="cursor-move" transform="translate(${legendX + legDx}, ${legendStartY + legDy})">
        <g id="figure-legend-right">
        ${
          isLegendSelected
            ? `<rect x="-6" y="-4" width="${itemBoxW + 175}" height="${legendHeightPx}" rx="6" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>`
            : ''
        }
        <text x="0" y="18" font-family="Georgia, 'Times New Roman', serif" font-size="20" font-weight="700" fill="#0f172a">
          ${escapeXml(legendTitleText)}
        </text>
        ${effectiveLegendPatterns
          .map((pat, idx) => {
            const iy = 34 + idx * itemGapY;
            const label = formatLegendPatternLabel(pat);
            return `
              <g transform="translate(0, ${iy})">
                <rect x="0" y="0" width="${itemBoxW}" height="${itemBoxH}" fill="${pat.defaultBgColor}" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="0" y="0" width="${itemBoxW}" height="${itemBoxH}" fill="url(#pat-${pat.id})" stroke="#0f172a" stroke-width="1.5"/>
                <text x="${itemBoxW + 10}" y="${itemBoxH / 2 + 4.5}" font-family="Georgia, 'Times New Roman', serif" font-size="${legendFontSz}" font-weight="700" fill="#0f172a">
                  ${escapeXml(label)}
                </text>
              </g>
            `;
          })
          .join('')}

        ${
          hasUnconformity
            ? `
        <!-- Unconformity Symbol -->
        <g transform="translate(0, ${unconfY - legendStartY})">
          <path d="${generateContactPath(0, 6, itemBoxW - 6, 'unconformity', 8, 2.8)}" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <text x="${itemBoxW + 10}" y="10" font-family="Georgia, 'Times New Roman', serif" font-size="${legendFontSz}" font-weight="700" fill="#0f172a">
            ${escapeXml(unconformityLabelText)}
          </text>
        </g>
        `
            : ''
        }

        ${
          showScaleBarActive
            ? `
        <!-- Graphical Scale Bar -->
        <g id="${scaleBarModComp ? `comp-${scaleBarModComp.id}` : 'figure-scale-bar'}" data-comp-id="${scaleBarModComp?.id || ''}" class="cursor-move" transform="translate(${getOffsetXY(scaleBarModComp ? `comp-${scaleBarModComp.id}` : 'figure-scale-bar').dx}, ${scaleBarY - legendStartY + getOffsetXY(scaleBarModComp ? `comp-${scaleBarModComp.id}` : 'figure-scale-bar').dy})">
          <rect x="0" y="0" width="${scaleBarPx / 2}" height="9" fill="#0f172a" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="${scaleBarPx / 2}" y="0" width="${scaleBarPx / 2}" height="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
          <text x="${scaleBarPx + 10}" y="9" font-family="Georgia, 'Times New Roman', serif" font-size="${legendFontSz}" font-weight="700" fill="#0f172a">
            ${escapeXml(scaleTitleText)}
          </text>
          <text x="0" y="24" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${legendFontSz}" font-weight="700" fill="#0f172a">
            0
          </text>
          <text x="${scaleBarPx}" y="24" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${legendFontSz}" font-weight="700" fill="#0f172a">
            ${scaleMeters}${project.unit}
          </text>
        </g>
        `
            : ''
        }

        ${
          layout.legendNotes
            ? `<text x="0" y="${scaleBarY - legendStartY + 42}" font-size="10.5" fill="#334155">${escapeXml(layout.legendNotes)}</text>`
            : ''
        }
        </g>
      </g>
    `;
    currentSecX = Math.max(currentSecX, legendX + itemBoxW + 185);
  } else if (showScaleBarActive && scaleBarModComp && isRightLegend) {
    // Standalone Scale Bar when right legend is not shown
    const sbX = rightSidebarStartX;
    const sbY = chartBottomY - 60;
    const scaleMeters =
      scaleBarModComp.config.scaleBarMeters || layout.scaleBarMeters || 4;
    const scaleBarPx = Math.max(48, Math.min(110, Math.round(scaleMeters * scaleRatio)));
    const { dx: sbDx, dy: sbDy } = getOffsetXY(`comp-${scaleBarModComp.id}`);
    rightLegendSvg += `
      <g id="comp-${scaleBarModComp.id}" data-comp-id="${scaleBarModComp.id}" class="cursor-move" transform="translate(${sbX + sbDx}, ${sbY + sbDy})">
        <rect x="0" y="0" width="${scaleBarPx / 2}" height="9" fill="#0f172a" stroke="#0f172a" stroke-width="1.2"/>
        <rect x="${scaleBarPx / 2}" y="0" width="${scaleBarPx / 2}" height="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
        <text x="${scaleBarPx + 10}" y="9" font-family="Georgia, 'Times New Roman', serif" font-size="12" font-weight="700" fill="#0f172a">
          ${escapeXml(scaleTitleText)}
        </text>
        <text x="0" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0</text>
        <text x="${scaleBarPx}" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${scaleMeters}${project.unit}</text>
      </g>
    `;
    currentSecX = Math.max(currentSecX, sbX + scaleBarPx + 75);
  }

  // Optional Project Info Box (Metadata Table stacked cleanly in the upper-right sidebar)
  let projectInfoBoxSvg = '';
  if (infoBoxModComp) {
    const infoX = infoBoxModComp.x ?? rightSidebarStartX;
    const infoY = infoBoxModComp.y ?? chartAreaY;
    const boxW = infoBoxModComp.width || 225;
    const boxH = infoBoxModComp.height || 128;
    const sec0 = project.sections[0];
    const rows = [
      ['Section', infoBoxModComp.config.sectionName || sec0?.name || '-'],
      ['Formation', infoBoxModComp.config.formationName || sec0?.formationName || '-'],
      ['Locality', infoBoxModComp.config.region || sec0?.region || '-'],
      ['Author', infoBoxModComp.config.geologist || sec0?.geologist || project.author || '-'],
      ['Date', infoBoxModComp.config.date || sec0?.date || '-']
    ];
    const isInfoSelected =
      !options.isExport &&
      options.selectedType === 'component' &&
      options.selectedElementId === infoBoxModComp.id;

    const { dx: infoDx, dy: infoDy } = getOffsetXY(`comp-${infoBoxModComp.id}`);

    projectInfoBoxSvg = `
      <g id="comp-${infoBoxModComp.id}" data-comp-id="${infoBoxModComp.id}" class="cursor-move" transform="translate(${infoX + infoDx}, ${infoY + infoDy})">
        <rect x="0" y="0" width="${boxW}" height="${boxH}" rx="3" fill="${infoBoxModComp.fillColor || '#f8fafc'}" stroke="${isInfoSelected ? '#2563eb' : infoBoxModComp.strokeColor || '#0f172a'}" stroke-width="${isInfoSelected ? '2.2' : '1.3'}"/>
        <rect x="0" y="0" width="${boxW}" height="24" rx="3" fill="#0f172a"/>
        <text x="${boxW / 2}" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">
          ${escapeXml(infoBoxModComp.title || 'Project Information')}
        </text>
        ${rows
          .map(
            (r, idx) => `
          <line x1="0" y1="${24 + idx * 20}" x2="${boxW}" y2="${24 + idx * 20}" stroke="#cbd5e1" stroke-width="0.8"/>
          <text x="8" y="${38 + idx * 20}" font-size="9.5" font-weight="700" fill="#334155">${escapeXml(r[0])}:</text>
          <text x="72" y="${38 + idx * 20}" font-size="9.5" font-weight="600" fill="#0f172a">${escapeXml(r[1])}</text>
        `
          )
          .join('')}
      </g>
    `;
    if (infoBoxModComp.x === undefined) {
      currentSecX = Math.max(currentSecX, infoX + boxW + 16);
    }
  }

  // Dynamically expand pageWidth if multi-section or wide fossil chart exceeds basePageWidth
  const pageWidth = Math.max(basePageWidth, currentSecX + marginRight);
  const contentWidth = pageWidth - marginLeft - marginRight;
  const contentHeight = pageHeight - marginTop - marginBottom;

  const headerTitleText =
    titleModComp?.config.text || titleModComp?.title || layout.title || '';
  const headerSubtitleText =
    subtitleModComp?.config.text || subtitleModComp?.title || layout.subtitle || '';

  // Render Header (if title / figureNumber / subtitle set)
  const titleHeaderSvg = hasTitleHeader
    ? `
    <g id="figure-header" transform="translate(${marginLeft}, ${marginTop})">
      ${
        layout.figureNumber
          ? `
        <text x="0" y="18" font-family="${layout.fontFamily}" font-size="13.5" font-weight="700" fill="#0f172a">
          ${escapeXml(layout.figureNumber)}
        </text>
      `
          : ''
      }
      ${
        headerTitleText
          ? `
        <g id="${titleModComp ? `comp-${titleModComp.id}` : 'figure-title'}" data-comp-id="${titleModComp?.id || ''}" class="cursor-move"${getOffsetAttr(titleModComp ? `comp-${titleModComp.id}` : 'figure-title')}>
          <text x="${layout.figureNumber ? 68 : 0}" y="18" font-family="${layout.fontFamily}" font-size="${titleModComp?.fontSize || 15}" font-weight="700" fill="${titleModComp?.strokeColor || '#0f172a'}">
            ${escapeXml(headerTitleText)}
          </text>
        </g>
      `
          : ''
      }
      ${
        headerSubtitleText
          ? `
        <g id="${subtitleModComp ? `comp-${subtitleModComp.id}` : 'figure-subtitle'}" data-comp-id="${subtitleModComp?.id || ''}" class="cursor-move"${getOffsetAttr(subtitleModComp ? `comp-${subtitleModComp.id}` : 'figure-subtitle')}>
          <text x="0" y="37" font-family="${layout.fontFamily}" font-size="${subtitleModComp?.fontSize || 11.5}" fill="${subtitleModComp?.strokeColor || '#334155'}">
            ${escapeXml(headerSubtitleText)}
          </text>
        </g>
      `
          : ''
      }
      ${
        layout.author || layout.affiliation
          ? `
        <text x="${contentWidth}" y="18" text-anchor="end" font-family="${layout.fontFamily}" font-size="10" fill="#475569">
          ${escapeXml([layout.author, layout.affiliation].filter(Boolean).join(' | '))}
        </text>
      `
          : ''
      }
      <line x1="0" y1="45" x2="${contentWidth}" y2="45" stroke="#cbd5e1" stroke-width="1"/>
    </g>
  `
    : '';

  // Render Optional User-Approved Full-Width Rectangular Section Banner at Top of Canvas
  let sectionBannerSvg = '';
  if (activeBannerSection) {
    const bannerY = marginTop + (hasTitleHeader ? 52 : 4);
    const bannerKey = `section-banner-${activeBannerSection.id}`;
    const { dx: bDx, dy: bDy } = getOffsetXY(bannerKey);
    const isBannerSelected =
      !options.isExport &&
      options.selectedType === 'section' &&
      options.selectedElementId === activeBannerSection.id;

    const bannerW = activeBannerSection.headerBannerWidth || contentWidth;
    const bannerH = Math.max(36, activeBannerSection.headerBannerHeight || 52);

    const secTitle = activeBannerSection.name || 'Stratigraphic Section';
    const secFormation = activeBannerSection.formationName || '—';
    const secRegion = activeBannerSection.region || '—';
    const secAge = activeBannerSection.ageRange || activeBannerSection.rockUnit || '';
    const secCoords = activeBannerSection.coordinates || '';
    const secGeo = activeBannerSection.geologist || project.author || '';

    const col1W = Math.round(bannerW * 0.34);
    const col2W = Math.round(bannerW * 0.33);
    const midY = Math.round(bannerH / 2);

    sectionBannerSvg = `
      <g id="${bannerKey}" data-section-id="${activeBannerSection.id}" class="cursor-pointer" transform="translate(${marginLeft + bDx}, ${bannerY + bDy})">
        <rect x="0" y="0" width="${bannerW}" height="${bannerH}" rx="4"
              fill="${activeBannerSection.headerBannerBgColor || '#ffffff'}"
              stroke="${isBannerSelected ? '#276749' : '#0f172a'}"
              stroke-width="${isBannerSelected ? '2.5' : '1.5'}"/>
        <line x1="0" y1="${midY}" x2="${bannerW}" y2="${midY}" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="${col1W}" y1="0" x2="${col1W}" y2="${bannerH}" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="${col1W + col2W}" y1="0" x2="${col1W + col2W}" y2="${bannerH}" stroke="#cbd5e1" stroke-width="1"/>

        <!-- Top Row (100% English): Section | Formation | Locality -->
        <text x="10" y="${Math.round(midY * 0.65)}" font-family="${layout.fontFamily}" font-size="11" font-weight="700" fill="#0f172a">
          Section: <tspan font-weight="600" fill="#334155">${escapeXml(secTitle)}</tspan>
        </text>
        <text x="${col1W + 10}" y="${Math.round(midY * 0.65)}" font-family="${layout.fontFamily}" font-size="11" font-weight="700" fill="#0f172a">
          Formation: <tspan font-weight="600" fill="#334155">${escapeXml(secFormation)}</tspan>
        </text>
        <text x="${col1W + col2W + 10}" y="${Math.round(midY * 0.65)}" font-family="${layout.fontFamily}" font-size="11" font-weight="700" fill="#0f172a">
          Locality: <tspan font-weight="600" fill="#334155">${escapeXml(secRegion)}</tspan>
        </text>

        <!-- Bottom Row (100% English): Age / Unit | Coordinates | Geologist -->
        <text x="10" y="${Math.round(midY + midY * 0.65)}" font-family="${layout.fontFamily}" font-size="10" font-weight="700" fill="#0f172a">
          Age / Unit: <tspan font-weight="500" fill="#475569">${escapeXml(secAge || '—')}</tspan>
        </text>
        <text x="${col1W + 10}" y="${Math.round(midY + midY * 0.65)}" font-family="${layout.fontFamily}" font-size="10" font-weight="700" fill="#0f172a">
          Coordinates: <tspan font-weight="500" fill="#475569">${escapeXml(secCoords || '—')}</tspan>
        </text>
        <text x="${col1W + col2W + 10}" y="${Math.round(midY + midY * 0.65)}" font-family="${layout.fontFamily}" font-size="10" font-weight="700" fill="#0f172a">
          Geologist: <tspan font-weight="500" fill="#475569">${escapeXml(secGeo || '—')}</tspan>
        </text>
      </g>
    `;
  }

  const headerSvg = `${titleHeaderSvg}${sectionBannerSvg}`;

  // Render Correlation Lines between sections
  let correlationsSvg = '';
  if (
    project.correlationLines &&
    project.correlationLines.length > 0 &&
    sectionOutputs.length >= 2
  ) {
    correlationsSvg = `<g id="correlation-ties">`;
    project.correlationLines.forEach((tie) => {
      const outA = sectionOutputs.find((o) => o.id === tie.sectionAId);
      const outB = sectionOutputs.find((o) => o.id === tie.sectionBId);
      if (!outA || !outB) return;

      const yA = elevToY(tie.elevationA);
      const yB = elevToY(tie.elevationB);
      const xA = outA.lithoRightX;
      const xB = outB.lithoLeftX;

      const dashAttr =
        tie.style === 'dashed'
          ? 'stroke-dasharray="6,4"'
          : tie.style === 'dotted'
          ? 'stroke-dasharray="2,3"'
          : '';

      correlationsSvg += `
        <g id="tie-${tie.id}" class="cursor-pointer">
          <line x1="${xA}" y1="${yA}" x2="${xB}" y2="${yB}" stroke="${tie.color || '#2563eb'}" stroke-width="${tie.width || 2}" ${dashAttr}/>
          <circle cx="${xA}" cy="${yA}" r="4" fill="${tie.color || '#2563eb'}" stroke="#ffffff" stroke-width="1"/>
          <circle cx="${xB}" cy="${yB}" r="4" fill="${tie.color || '#2563eb'}" stroke="#ffffff" stroke-width="1"/>
          <text x="${(xA + xB) / 2}" y="${(yA + yB) / 2 - 6}" text-anchor="middle" font-size="9" font-weight="700" fill="${tie.color || '#2563eb'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">
            ${escapeXml(tie.name)}
          </text>
        </g>
      `;
    });
    correlationsSvg += `</g>`;
  }

  // Render Automatic Deduplicated Legend at bottom of the chart (default position: 'bottom')
  let bottomLegendSvg = '';
  if (showLegendActive && !isRightLegend && effectiveLegendPatterns.length > 0) {
    const legendY = pageHeight - marginBottom - bottomLegendHeight + 8;
    const itemHeight = 22;
    const cols = legendCols;

    const scaleMeters =
      scaleBarModComp?.config.scaleBarMeters || layout.scaleBarMeters || 4;
    const scaleBarPx = Math.max(48, Math.min(95, Math.round(scaleMeters * scaleRatio)));

    const bLegKey = legendModComp ? `comp-${legendModComp.id}` : 'figure-legend';
    const { dx: bLegDx, dy: bLegDy } = getOffsetXY(bLegKey);
    bottomLegendSvg = `
      <g id="${bLegKey}" data-comp-id="${legendModComp?.id || ''}" class="cursor-move" transform="translate(${marginLeft + bLegDx}, ${legendY + bLegDy})">
        <g id="figure-legend">
        <rect x="0" y="0" width="${contentWidth}" height="${bottomLegendHeight - 10}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2" rx="4"/>
        <text x="14" y="18" font-size="11" font-weight="700" fill="#0f172a">
          ${escapeXml(legendTitleText)}
        </text>
        ${
          hasUnconformity
            ? `
          <g transform="translate(${Math.max(200, contentWidth - (showScaleBarActive ? 310 : 175))}, 6)">
            <path d="${generateContactPath(0, 8, 36, 'unconformity', 7, 2.5)}" fill="none" stroke="#0f172a" stroke-width="1.5"/>
            <text x="42" y="11" font-size="9.5" font-weight="700" fill="#0f172a">
              ${escapeXml(unconformityLabelText)}
            </text>
          </g>
        `
            : ''
        }
        ${
          showScaleBarActive
            ? `
          <g transform="translate(${Math.max(320, contentWidth - scaleBarPx - 95)}, 7)">
            <rect x="0" y="0" width="${scaleBarPx / 2}" height="7" fill="#0f172a" stroke="#0f172a" stroke-width="1"/>
            <rect x="${scaleBarPx / 2}" y="0" width="${scaleBarPx / 2}" height="7" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
            <text x="${scaleBarPx + 6}" y="7" font-size="9" font-weight="700" fill="#0f172a">
              0–${scaleMeters}${project.unit} (${escapeXml(scaleTitleText)})
            </text>
          </g>
        `
            : ''
        }
        <line x1="10" y1="23" x2="${contentWidth - 10}" y2="23" stroke="#cbd5e1" stroke-width="0.8"/>
        ${effectiveLegendPatterns
          .map((pat, idx) => {
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const ix = 14 + col * (contentWidth / cols);
            const iy = 30 + row * itemHeight;
            const label = formatLegendPatternLabel(pat);
            return `
            <g transform="translate(${ix}, ${iy})">
              <rect x="0" y="0" width="30" height="15" fill="${pat.defaultBgColor}" stroke="#0f172a" stroke-width="1.1"/>
              <rect x="0" y="0" width="30" height="15" fill="url(#pat-${pat.id})" stroke="#0f172a" stroke-width="1.1"/>
              <text x="36" y="11.5" font-size="9.5" font-weight="700" fill="#0f172a">
                ${escapeXml(label)}
              </text>
            </g>
          `;
          })
          .join('')}
        </g>
      </g>
    `;
  }

  const pageBorderSvg = layout.showFigureBorder
    ? `<rect x="${marginLeft}" y="${marginTop}" width="${contentWidth}" height="${contentHeight}" fill="none" stroke="#0f172a" stroke-width="1.2"/>`
    : '';

  // Render Freeform Canvas Text Annotations (written by clicking anywhere on the canvas)
  let annotationsSvg = '';
  if (project.annotations && project.annotations.length > 0) {
    annotationsSvg = `<g id="canvas-annotations">
      ${project.annotations
        .map((ann) => {
          const isSelected =
            !options.isExport &&
            options.selectedType === 'annotation' &&
            options.selectedElementId === ann.id;
          const fSize = ann.fontSize || 14;
          const fWeight = ann.bold ? '700' : '500';
          const fStyle = ann.italic ? 'italic' : 'normal';
          const fFamily = ann.fontFamily || "Georgia, 'Times New Roman', Vazirmatn, serif";
          const fill = ann.color || '#0f172a';
          const rot = ann.rotation || 0;
          const lines = (ann.text || '').split('\n');
          const maxLineChars = Math.max(...lines.map((l) => l.length), 3);
          const approxW = Math.max(36, Math.round(maxLineChars * fSize * 0.58 + 16));
          const approxH = Math.max(22, Math.round(lines.length * (fSize * 1.28) + 8));

          return `
            <g id="annotation-${ann.id}" class="cursor-pointer" transform="translate(${ann.x}, ${ann.y}) rotate(${rot})">
              <rect x="-6" y="${-fSize - 2}" width="${approxW}" height="${approxH}" rx="4"
                    fill="${ann.backgroundColor || (isSelected ? '#eff6ff' : 'transparent')}"
                    fill-opacity="${ann.backgroundColor ? '0.92' : isSelected ? '0.6' : '0.01'}"
                    stroke="${isSelected ? '#2563eb' : ann.showBorder ? '#0f172a' : 'none'}"
                    stroke-width="${isSelected ? '1.8' : ann.showBorder ? '1.2' : '0'}"
                    ${isSelected ? 'stroke-dasharray="4,2"' : ''}/>
              ${lines
                .map(
                  (line, lIdx) => `
                <text x="0" y="${lIdx * Math.round(fSize * 1.28)}"
                      font-family="${fFamily}"
                      font-size="${fSize}"
                      font-weight="${fWeight}"
                      font-style="${fStyle}"
                      fill="${fill}"
                      direction="ltr">
                  ${escapeXml(line)}
                </text>
              `
                )
                .join('')}
            </g>
          `;
        })
        .join('')}
    </g>`;
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 ${pageWidth} ${pageHeight}"
         width="${pageWidth}"
         height="${pageHeight}"
         style="background-color: #ffffff; font-family: ${layout.fontFamily || 'Vazirmatn, Inter, system-ui, sans-serif'};">
      ${defsSvg}
      ${pageBorderSvg}
      ${headerSvg}
      ${correlationsSvg}
      ${sectionsSvg}
      ${rightLegendSvg}
      ${projectInfoBoxSvg}
      ${bottomLegendSvg}
      ${annotationsSvg}
    </svg>
  `.trim();
}

/**
 * Renders the vertical Sample No. spine and ticks (matches Image 1 and Image 2)
 */
function renderSampleSpineTrack(
  section: StratigraphicSection,
  x: number,
  width: number,
  elevToY: (elev: number) => number,
  scaleTopElev: number,
  headerTopY: number,
  selectedElementId?: string | null,
  customTitle?: string,
  offsets?: Record<string, { x: number; y: number }>
): string {
  const spineX = width - 4;
  return `
    <g id="samples-col-${section.id}" transform="translate(${x}, 0)">
      <line x1="${spineX}" y1="${elevToY(0)}" x2="${spineX}" y2="${elevToY(scaleTopElev)}" stroke="#0f172a" stroke-width="1.8"/>
      <text x="${spineX}" y="${headerTopY - 8}" transform="rotate(-90, ${spineX}, ${headerTopY - 8})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="11.5" font-weight="700" fill="#0f172a">
        ${escapeXml(customTitle || 'Sample No.')}
      </text>
      ${section.samples
        .map((s) => {
          const y = elevToY(s.elevation);
          const showLbl = s.showLabel !== false && Boolean(s.number);
          const isSelected = selectedElementId === s.id;
          const strokeColor = s.isOutOfBounds ? '#dc2626' : isSelected ? '#2563eb' : '#0f172a';
          const guideSvg = s.showGuideLine
            ? `<line x1="${spineX}" y1="${y}" x2="${spineX + 18}" y2="${y}" stroke="#64748b" stroke-width="0.9" stroke-dasharray="2,2"/>`
            : '';
          const sOff = offsets?.[`sample-${s.id}`];
          const sOffAttr = sOff && (sOff.x !== 0 || sOff.y !== 0) ? ` transform="translate(${sOff.x}, ${sOff.y})"` : '';

          return `
            <g id="sample-${s.id}" class="cursor-pointer"${sOffAttr}>
              <rect x="0" y="${y - 7}" width="${width}" height="14" fill="transparent"/>
              ${
                isSelected
                  ? `<rect x="1" y="${y - 7}" width="${width - 2}" height="14" rx="3" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.3"/>`
                  : ''
              }
              ${guideSvg}
              <line x1="${spineX - 7}" y1="${y}" x2="${spineX}" y2="${y}" stroke="${strokeColor}" stroke-width="${isSelected ? '2.4' : '1.8'}"/>
              ${
                showLbl
                  ? `<text x="${spineX - 9}" y="${y + 4}" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="10.5" font-weight="700" fill="${strokeColor}">${escapeXml(
                      s.number
                    )}</text>`
                  : ''
              }
            </g>
          `;
        })
        .join('')}
    </g>
  `;
}

/**
 * Renders the vertical Biozones column (with rotated vertical multiline labels like Image 2)
 */
function renderBiozonesColumn(
  section: StratigraphicSection,
  x: number,
  width: number,
  elevToY: (elev: number) => number,
  scaleTopElev: number,
  options: RenderOptions,
  isFa: boolean,
  customTitle?: string,
  offsets?: Record<string, { x: number; y: number }>
): string {
  const topY = elevToY(scaleTopElev);
  const botY = elevToY(0);
  const colH = Math.max(2, botY - topY);

  return `
    <g id="biozones-col-${section.id}" transform="translate(${x}, 0)">
      <rect x="0" y="${topY}" width="${width}" height="${colH}" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="${width / 2 + 4}" y="${topY - 8}" transform="rotate(-90, ${width / 2 + 4}, ${topY - 8})" text-anchor="start" font-family="Georgia, 'Times New Roman', serif" font-size="12" font-weight="700" fill="#0f172a">
        ${escapeXml(customTitle || 'Biozones')}
      </text>
      ${section.biozones
        .map((bz, idx) => {
          const yTop = elevToY(bz.topElevation);
          const yBot = elevToY(bz.bottomElevation);
          const h = Math.max(2, yBot - yTop);
          const isSelected = options.selectedElementId === bz.id;
          const label = isFa && bz.nameFa ? bz.nameFa : bz.name;
          const bgFill =
            bz.color && bz.color !== '#ffffff'
              ? bz.color
              : idx % 2 === 0
              ? '#e2e2e2'
              : '#ffffff';
          const fillOp = bz.opacity !== undefined ? bz.opacity : 0.85;
          const dashAttr =
            bz.borderStyle === 'dashed'
              ? 'stroke-dasharray="5,3"'
              : bz.borderStyle === 'dotted'
              ? 'stroke-dasharray="2,2"'
              : '';

          // Split long biozone names into 2 or 3 vertical lines for crisp academic appearance
          const lines = splitBiozoneLabel(label);
          const lineSpacing = 12;
          const startOffsetX = width / 2 - ((lines.length - 1) * lineSpacing) / 2 + 3.5;
          const midY = yTop + h / 2;
          const bOff = offsets?.[`biozone-${bz.id}`];
          const bOffAttr = bOff && (bOff.x !== 0 || bOff.y !== 0) ? ` transform="translate(${bOff.x}, ${bOff.y})"` : '';

          return `
            <g id="biozone-${bz.id}" class="cursor-pointer"${bOffAttr}>
              <rect x="0" y="${yTop}" width="${width}" height="${h}" fill="${bgFill}" fill-opacity="${fillOp}" stroke="${
            isSelected ? '#2563eb' : '#0f172a'
          }" stroke-width="${isSelected ? '2.2' : '1.4'}" ${dashAttr}/>
              ${lines
                .map((ln, lIdx) => {
                  const lx = startOffsetX + lIdx * lineSpacing;
                  const isItalic =
                    lIdx < lines.length - 1 &&
                    !ln.toLowerCase().includes('biozone') &&
                    !ln.toLowerCase().includes('not zoned') &&
                    !ln.toLowerCase().includes('interval') &&
                    !ln.toLowerCase().includes('range');
                  if (bz.labelOrientation === 'horizontal') {
                    return `<text x="${width / 2}" y="${midY + (lIdx - (lines.length - 1) / 2) * lineSpacing}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="9.5" font-style="${isItalic ? 'italic' : 'normal'}" font-weight="700" fill="#0f172a">${escapeXml(ln)}</text>`;
                  }
                  return `
                    <text x="${lx}" y="${midY}" transform="rotate(-90, ${lx}, ${midY})" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="10" font-style="${
                    isItalic ? 'italic' : 'normal'
                  }" font-weight="700" fill="#0f172a">
                      ${escapeXml(ln)}
                    </text>
                  `;
                })
                .join('')}
            </g>
          `;
        })
        .join('')}
    </g>
  `;
}

function splitTaxonNameTwoLines(name: string): string[] {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) return [name];
  return [parts[0], parts.slice(1).join(' ')];
}

function splitBiozoneLabel(label: string): string[] {
  if (label.includes('\n')) return label.split('\n');
  if (label.length <= 20) return [label];
  const words = label.split(/\s+/);
  if (words.length <= 2) return [label];
  if (words.length === 3) {
    return [`${words[0]} ${words[1]}`, words[2]];
  }
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

function escapeXml(unsafe: string): string {
  if (!unsafe) return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
