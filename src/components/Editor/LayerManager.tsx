/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Layer, Sample & Chronostratigraphy Panel
 * Features Interactive Geological & Stratigraphic Layer Selector Catalog (21 Standard USGS/ISO Lithologies),
 * custom layer parameters (thickness, contact boundary, weathering profile), and direct in-list layer editing.
 */

import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_LITHOLOGY_PATTERNS } from '../../constants/defaultPatterns';
import { getPatternSubgroup, SUBGROUP_LABELS } from '../../constants/patternNormalizer';
import { STANDARD_CHRONO_PRESETS } from '../../constants/chronoTimeScale';
import { subdivideChronoRectangle } from '../../constants/canvasToolboxConfig';
import { ContactType, BedEdgeStyle, LithologyPattern, LithologySubgroup, UnitType } from '../../types/stratigraphy';
import { convertUnitValue } from '../../services/svgRenderer';
import { NumericInput } from '../Common/NumericInput';
import {
  Plus,
  Layers,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Sparkles,
  MapPin,
  Clock,
  Sliders,
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  Scissors
} from 'lucide-react';

type LithoCategoryFilter =
  | 'all'
  | 'sedimentary_carbonate'
  | 'sedimentary_clastic'
  | 'other_geological';

const LithoPatternBox: React.FC<{
  pattern?: LithologyPattern;
  uniqueKey: string;
  bgColor?: string;
  width: number;
  height: number;
}> = ({ pattern, uniqueKey, bgColor, width, height }) => {
  const pat = pattern || DEFAULT_LITHOLOGY_PATTERNS[2]; // fallback limestone
  const bg = bgColor || pat.defaultBgColor || '#ffffff';
  const stroke = pat.defaultStrokeColor || '#0f172a';
  const patId = `lm-swatch-${uniqueKey}-${pat.id}`;
  const resolvedDef = useMemo(
    () =>
      pat.svgPatternDef
        .replace(/var\(--pat-bg,\s*[^)]+\)/g, 'none')
        .replace(/var\(--pat-stroke,\s*[^)]+\)/g, stroke),
    [pat.svgPatternDef, stroke]
  );

  return (
    <svg width={width} height={height} className="block pointer-events-none">
      <defs>
        <pattern
          id={patId}
          width={pat.width}
          height={pat.height}
          patternUnits="userSpaceOnUse"
        >
          {pat.imageUrl ? (
            <image
              href={pat.imageUrl}
              x="0"
              y="0"
              width={pat.width}
              height={pat.height}
              preserveAspectRatio="xMidYMid slice"
            />
          ) : (
            <g dangerouslySetInnerHTML={{ __html: resolvedDef }} />
          )}
        </pattern>
      </defs>
      <rect width={width} height={height} fill={bg} />
      <rect width={width} height={height} fill={`url(#${patId})`} />
    </svg>
  );
};

export const LayerManager: React.FC<{
  onOpenMobileInspector?: () => void;
}> = ({ onOpenMobileInspector }) => {
  const {
    project,
    activeSection,
    setActiveSectionId,
    updateActiveSection,
    addSection,
    t,
    language,
    selectedElementId,
    selectElement,
    setCanvasSheetVisible,
    addLayer,
    updateLayer,
    deleteLayer,
    duplicateLayer,
    reorderLayers,
    addSample,
    deleteSample,
    addChronoUnit,
    deleteChronoUnit
  } = useApp();

  const [panelTab, setPanelTab] = useState<'layers' | 'samples' | 'chrono'>('layers');
  const [showSectionDetails, setShowSectionDetails] = useState(true);
  const [askBannerConsent, setAskBannerConsent] = useState(false);
  const [multiAddCount, setMultiAddCount] = useState(3);
  const [showMultiAdd, setShowMultiAdd] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Geological & Stratigraphic Layer Catalog state in the Layers section
  const [showLithoCatalog, setShowLithoCatalog] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<LithoCategoryFilter>('all');
  const [subgroupFilter, setSubgroupFilter] = useState<LithologySubgroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLithoId, setSelectedLithoId] = useState<string>('limestone');
  const [newLayerThickness, setNewLayerThickness] = useState<number>(2.0);
  const [newLayerUnit, setNewLayerUnit] = useState<UnitType>('m');
  const [newLayerName, setNewLayerName] = useState<string>('');
  const [newLayerBottomContact, setNewLayerBottomContact] = useState<ContactType>('sharp');
  const [newLayerEdgeStyle, setNewLayerEdgeStyle] = useState<BedEdgeStyle>('auto');

  // Quick sample form state
  const [sampleNum, setSampleNum] = useState('');
  const [sampleElev, setSampleElev] = useState<number>(1.0);
  const [sampleMode, setSampleMode] = useState<'absolute' | 'relative_to_layer'>('absolute');
  const [sampleLayerId, setSampleLayerId] = useState<string>('');
  const [sampleOffset, setSampleOffset] = useState<number>(0.5);

  // Quick chrono / rock unit form state
  const [chronoMode, setChronoMode] = useState<'iugs' | 'custom_rock'>('custom_rock');
  const [chronoPresetIdx, setChronoPresetIdx] = useState<number>(13); // Maastrichtian default
  const [customUnitNameEn, setCustomUnitNameEn] = useState('Bajocian');
  const [customUnitNameFa, setCustomUnitNameFa] = useState('باژوسین');
  const [customUnitHeader, setCustomUnitHeader] = useState<
    'Era' | 'Period' | 'Epoch' | 'Series' | 'Age' | 'Rock Unit' | 'Member'
  >('Age');
  const [customUnitColor, setCustomUnitColor] = useState('#ffffff');
  const [chronoBot, setChronoBot] = useState<number>(0);
  const [chronoTop, setChronoTop] = useState<number>(10);

  const isFa = language === 'fa';

  const allPatterns = useMemo(() => {
    const map = new Map<string, (typeof DEFAULT_LITHOLOGY_PATTERNS)[0]>();
    DEFAULT_LITHOLOGY_PATTERNS.forEach((p) => map.set(p.id, p));
    (project.customPatterns || []).forEach((p) => map.set(p.id, p));
    return Array.from(map.values());
  }, [project.customPatterns]);

  const filteredPatterns = useMemo(() => {
    return allPatterns.filter((pat) => {
      if (subgroupFilter !== 'all') {
        const sg = pat.isCustom ? 'custom' : getPatternSubgroup(pat);
        if (sg !== subgroupFilter) return false;
      } else {
        if (categoryFilter === 'sedimentary_carbonate' && pat.category !== 'sedimentary_carbonate') {
          return false;
        }
        if (categoryFilter === 'sedimentary_clastic' && pat.category !== 'sedimentary_clastic') {
          return false;
        }
        if (
          categoryFilter === 'other_geological' &&
          (pat.category === 'sedimentary_carbonate' || pat.category === 'sedimentary_clastic')
        ) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          pat.nameFa.toLowerCase().includes(q) ||
          pat.nameEn.toLowerCase().includes(q) ||
          pat.id.toLowerCase().includes(q) ||
          (pat.description || '').toLowerCase().includes(q) ||
          (pat.descriptionFa || '').toLowerCase().includes(q) ||
          (pat.subgroupFa || '').toLowerCase().includes(q) ||
          (pat.synonyms || []).some((s) => s.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [allPatterns, categoryFilter, subgroupFilter, searchQuery]);

  if (!activeSection) return null;

  const layers = activeSection.layers;
  const totalThickness = layers.reduce((sum, l) => sum + l.thickness, 0);
  const selectedPatternObj =
    allPatterns.find((p) => p.id === selectedLithoId) || allPatterns[0];

  // Default weathering profile based on lithology
  const getDefaultWeatheringForLitho = (lithoId: string): number => {
    const pat = allPatterns.find((p) => p.id === lithoId);
    const sg = pat ? getPatternSubgroup(pat) : 'clastic';
    if (
      lithoId.includes('marl') ||
      lithoId.includes('shale') ||
      lithoId.includes('clay') ||
      lithoId.includes('peat') ||
      sg === 'coal_organic'
    ) {
      return 0.58;
    }
    if (sg === 'unconsolidated' || lithoId.includes('silt') || lithoId.includes('mud')) {
      return 0.66;
    }
    if (sg === 'igneous_plutonic' || sg === 'igneous_volcanic' || sg === 'metamorphic') {
      return 0.9;
    }
    if (
      sg === 'carbonate' ||
      lithoId.includes('limestone') ||
      lithoId.includes('dolostone') ||
      lithoId.includes('conglomerate') ||
      lithoId.includes('breccia') ||
      lithoId.includes('chert')
    ) {
      return 0.88;
    }
    return 0.78;
  };

  // Add a layer using a chosen geological pattern and custom unit (m, cm, mm)
  const handleAddGeologicalLayer = (lithoIdToAdd = selectedLithoId) => {
    const pat = allPatterns.find((p) => p.id === lithoIdToAdd) || selectedPatternObj;
    const bedNum = layers.length + 1;
    const autoName = newLayerName.trim()
      ? newLayerName.trim()
      : isFa
      ? `لایه ${bedNum} - ${pat.nameFa}`
      : `Bed ${bedNum} (${pat.nameEn})`;

    const rawVal = Math.max(0.001, Number(newLayerThickness) || 1.5);
    const convertedThick = convertUnitValue(rawVal, newLayerUnit, activeSection.unit);

    addLayer({
      name: autoName,
      lithologyId: pat.id,
      thickness: Math.max(0.0001, convertedThick),
      inputUnit: newLayerUnit,
      displayThickness: rawVal,
      color: pat.defaultBgColor || '#ffffff',
      bottomContact: newLayerBottomContact,
      topContact: 'sharp',
      edgeStyle: newLayerEdgeStyle,
      weatheringProfile: getDefaultWeatheringForLitho(pat.id)
    });
    setNewLayerName('');
  };

  const moveLayer = (index: number, direction: 'up' | 'down') => {
    const newIdx = direction === 'up' ? index + 1 : index - 1;
    if (newIdx < 0 || newIdx >= layers.length) return;
    const copy = [...layers];
    const temp = copy[index];
    copy[index] = copy[newIdx];
    copy[newIdx] = temp;
    reorderLayers(copy);
  };

  const handleAddMultiple = () => {
    const count = Math.min(30, Math.max(1, multiAddCount));
    const newBeds = [...layers];
    const pat = selectedPatternObj;
    for (let i = 0; i < count; i++) {
      const num = newBeds.length + 1;
      newBeds.push({
        id: `lay_${Date.now()}_${i}`,
        order: num - 1,
        name: isFa ? `لایه ${num} (${pat.nameFa})` : `Bed ${num} (${pat.nameEn})`,
        lithologyId: pat.id,
        thickness: Math.max(0.05, Number(newLayerThickness) || 1.5),
        bottomElevation: 0,
        topElevation: 0,
        weatheringProfile: getDefaultWeatheringForLitho(pat.id),
        edgeStyle: newLayerEdgeStyle,
        color: pat.defaultBgColor || '#ffffff',
        bottomContact: newLayerBottomContact,
        topContact: 'sharp',
        description: ''
      });
    }
    reorderLayers(newBeds);
    setShowMultiAdd(false);
  };

  const handleAddSampleQuick = () => {
    const nextIdx = activeSection.samples.length + 1;
    const code = sampleNum.trim() || String(nextIdx).padStart(2, '0');
    const targetLayerId = sampleLayerId || layers[0]?.id;
    const targetLayer = layers.find((l) => l.id === targetLayerId);

    const computedElev =
      sampleMode === 'relative_to_layer' && targetLayer
        ? Number((targetLayer.bottomElevation + sampleOffset).toFixed(2))
        : Number(sampleElev.toFixed(2));

    addSample({
      id: `smp_${Date.now()}`,
      number: code,
      name: `${isFa ? 'نمونه' : 'Sample'} ${code}`,
      elevation: computedElev,
      positionMode: sampleMode,
      layerId: sampleMode === 'relative_to_layer' ? targetLayerId : undefined,
      offsetFromLayerBase: sampleMode === 'relative_to_layer' ? sampleOffset : undefined,
      type: 'thin_section',
      symbol: 'tick',
      showLabel: true,
      color: '#0f172a'
    });
    setSampleNum('');
  };

  const handleExportSamplesCsv = () => {
    const header =
      'ID,SampleNumber,Name,Elevation,Unit,PositionMode,LayerId,OffsetFromLayerBase,Type\n';
    const rows = activeSection.samples
      .map(
        (s) =>
          `"${s.id}","${s.number}","${s.name}",${s.elevation},"${activeSection.unit}","${
            s.positionMode || 'absolute'
          }","${s.layerId || ''}",${s.offsetFromLayerBase ?? ''},"${s.type}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeSection.name.replace(/\s+/g, '_')}_samples.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleAddChronoQuick = () => {
    const bot = Math.min(chronoBot, chronoTop - 0.1);
    const top = Math.max(bot + 0.2, chronoTop);

    if (chronoMode === 'custom_rock') {
      if (!customUnitNameEn.trim()) return;
      addChronoUnit({
        id: `cu_${Date.now()}`,
        level: customUnitHeader === 'Rock Unit' ? 'Formation' : (customUnitHeader as any),
        columnHeader: customUnitHeader,
        nameEn: customUnitNameEn.trim(),
        nameFa: customUnitNameFa.trim() || customUnitNameEn.trim(),
        bottomElevation: Number(bot.toFixed(2)),
        topElevation: Number(top.toFixed(2)),
        color: customUnitColor
      });
      return;
    }

    const preset = STANDARD_CHRONO_PRESETS[chronoPresetIdx] || STANDARD_CHRONO_PRESETS[0];
    addChronoUnit({
      id: `cu_${Date.now()}`,
      level: preset.level as any,
      columnHeader: preset.level,
      nameEn: preset.name,
      nameFa: preset.nameFa,
      bottomElevation: Number(bot.toFixed(2)),
      topElevation: Number(top.toFixed(2)),
      color: preset.color
    });
  };

  return (
    <div className="w-full bg-white border border-[#D7E2DA] rounded-2xl shadow-sm flex flex-col select-none text-[#17251D] overflow-hidden">
      {/* Section Selector, Section Metadata (Name, Formation, Locality) & Top Banner Permission */}
      <div className="p-3.5 border-b border-[#D7E2DA] bg-[#F5F8F6] space-y-3 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <select
            aria-label={isFa ? 'انتخاب مقطع' : 'Select Section'}
            value={activeSection.id}
            onChange={(e) => setActiveSectionId(e.target.value)}
            className="flex-1 min-h-[38px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-xs sm:text-sm font-bold text-[#17251D] focus:outline-none focus:border-[#276749]"
          >
            {project.sections.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {sec.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowSectionDetails((v) => !v)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition ${
              showSectionDetails
                ? 'bg-[#276749] border-[#276749] text-white shadow-xs'
                : 'bg-white border-[#D7E2DA] text-[#17251D] hover:bg-[#EAF2ED]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{isFa ? 'مشخصات مقطع و کادر بالای بوم' : 'Section Info & Top Box'}</span>
          </button>

          <button
            onClick={() =>
              addSection(
                isFa
                  ? `مقطع ${project.sections.length + 1}`
                  : `Section ${project.sections.length + 1}`
              )
            }
            className="min-h-[38px] px-3 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-xs font-bold text-[#276749] flex items-center gap-1 shrink-0 cursor-pointer"
            title={t.newSection}
          >
            <Plus className="w-4 h-4" />
            <span>{isFa ? 'مقطع جدید' : 'New Sec'}</span>
          </button>
        </div>

        {/* Section Metadata Form + Optional Top Rectangular Banner Permission */}
        {showSectionDetails && (
          <div className="p-3 rounded-xl bg-white border border-[#D7E2DA] space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#17251D]">
                {isFa
                  ? 'مشخصات مقطع چینه‌شناسی (نام مقطع، سازند، مکان و...):'
                  : 'Section Metadata (Name, Formation, Locality):'}
              </span>
              {activeSection.showHeaderBanner && (
                <button
                  type="button"
                  onClick={() => {
                    updateActiveSection({ showHeaderBanner: false });
                    setAskBannerConsent(false);
                  }}
                  className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{isFa ? 'پاک کردن کادر از بالای بوم' : 'Remove Top Box'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-[#46564C] font-semibold block mb-1">
                  {isFa ? 'نام مقطع:' : 'Section Name:'}
                </label>
                <input
                  type="text"
                  value={activeSection.name || ''}
                  onChange={(e) => {
                    updateActiveSection({ name: e.target.value });
                    setAskBannerConsent(true);
                  }}
                  placeholder={isFa ? 'مثلاً: برش چینه‌شناسی دلیچای' : 'Section Name'}
                  className="w-full px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] font-semibold"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#46564C] font-semibold block mb-1">
                  {isFa ? 'نام سازند (Formation):' : 'Formation:'}
                </label>
                <input
                  type="text"
                  value={activeSection.formationName || ''}
                  onChange={(e) => {
                    updateActiveSection({ formationName: e.target.value });
                    setAskBannerConsent(true);
                  }}
                  placeholder={isFa ? 'مثلاً: سازند دلیچای' : 'Formation Name'}
                  className="w-full px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] font-semibold"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#46564C] font-semibold block mb-1">
                  {isFa ? 'مکان و موقعیت (Locality):' : 'Locality / Region:'}
                </label>
                <input
                  type="text"
                  value={activeSection.region || ''}
                  onChange={(e) => {
                    updateActiveSection({ region: e.target.value });
                    setAskBannerConsent(true);
                  }}
                  placeholder={isFa ? 'مثلاً: البرز مرکزی - دماوند' : 'Locality / Region'}
                  className="w-full px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] font-semibold"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#46564C] font-semibold block mb-1">
                  {isFa ? 'سن / واحد سنگی (Age / Rock Unit):' : 'Age / Rock Unit:'}
                </label>
                <input
                  type="text"
                  value={activeSection.ageRange || ''}
                  onChange={(e) => {
                    updateActiveSection({ ageRange: e.target.value });
                    setAskBannerConsent(true);
                  }}
                  placeholder={isFa ? 'مثلاً: ژوراسیک میانی' : 'Age / Rock Unit'}
                  className="w-full px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] font-medium"
                />
              </div>
            </div>

            {/* Permission Box asking user whether to show or remove the full-width top rectangular banner */}
            <div
              className={`p-2.5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 ${
                askBannerConsent
                  ? 'bg-sky-50 border-sky-300'
                  : activeSection.showHeaderBanner
                  ? 'bg-[#EAF2ED] border-[#276749]/40'
                  : 'bg-[#F5F8F6] border-[#D7E2DA]'
              }`}
            >
              <div className="text-[11px] text-[#17251D] font-semibold leading-relaxed">
                {isFa
                  ? 'آیا مایلید مشخصات این مقطع (نام مقطع، سازند، مکان و...) به صورت یک مستطیل سراسری در بالای بوم نوشته شود؟'
                  : 'Show these section details in a full-width rectangular box at the top of the canvas?'}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setCanvasSheetVisible(true);
                    updateActiveSection({ showHeaderBanner: true });
                    setAskBannerConsent(false);
                  }}
                  className="px-3 py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer shadow-2xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isFa ? 'بله، بالای بوم نمایش بده' : 'Yes, Show on Top'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateActiveSection({ showHeaderBanner: false });
                    setAskBannerConsent(false);
                  }}
                  className="px-2.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer shadow-2xs"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{isFa ? 'خیر / پاک کردن' : 'No / Remove'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cumulative Thickness Banner */}
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#D7E2DA] text-xs sm:text-sm">
          <span className="text-[#46564C] font-semibold">{t.totalThickness}:</span>
          <span className="font-mono font-bold text-[#276749] ltr-num">
            {totalThickness.toFixed(2)} {activeSection.unit} ({layers.length}{' '}
            {isFa ? 'لایه' : 'beds'})
          </span>
        </div>

        {/* Sub-navigation Tabs: Beds | Samples | Chrono */}
        <div className="grid grid-cols-3 gap-1 bg-[#F5F8F6] p-1 rounded-xl border border-[#D7E2DA] text-xs sm:text-sm">
          <button
            onClick={() => setPanelTab('layers')}
            className={`min-h-[38px] py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
              panelTab === 'layers'
                ? 'bg-[#276749] text-white shadow-xs'
                : 'text-[#46564C] hover:text-[#17251D]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isFa ? 'لایه‌ها' : 'Beds'} ({layers.length})
            </span>
          </button>
          <button
            onClick={() => setPanelTab('samples')}
            className={`min-h-[38px] py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
              panelTab === 'samples'
                ? 'bg-[#276749] text-white shadow-xs'
                : 'text-[#46564C] hover:text-[#17251D]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isFa ? 'نمونه‌ها' : 'Samples'} ({activeSection.samples.length})
            </span>
          </button>
          <button
            onClick={() => setPanelTab('chrono')}
            className={`min-h-[38px] py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
              panelTab === 'chrono'
                ? 'bg-[#276749] text-white shadow-xs'
                : 'text-[#46564C] hover:text-[#17251D]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isFa ? 'سن/سازند' : 'Chrono'} ({activeSection.chronoUnits.length})
            </span>
          </button>
        </div>
      </div>

      {/* ================= TAB 1: GEOLOGICAL & STRATIGRAPHIC LAYERS ================= */}
      {panelTab === 'layers' && (
        <div className="p-3.5 space-y-3.5">
          {/* GEOLOGICAL & STRATIGRAPHIC LAYER SELECTOR BOX */}
          <div className="bg-white border border-[#D7E2DA] rounded-2xl overflow-hidden shadow-xs">
            {/* Header Toggle */}
            <button
              type="button"
              onClick={() => setShowLithoCatalog(!showLithoCatalog)}
              className="w-full px-3.5 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] flex items-center justify-between gap-2 text-start cursor-pointer transition border-b border-[#D7E2DA]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 text-[#276749] shrink-0" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#17251D] block">
                    {isFa
                      ? 'انتخاب و افزودن لایه‌های زمین‌شناسی و چینه‌شناسی'
                      : 'Select & Add Geological / Stratigraphic Layers'}
                  </span>
                  <span className="text-[11px] text-[#276749] font-semibold block">
                    {isFa
                      ? `لایه انتخابی فعلی: ${selectedPatternObj.nameFa} (${selectedPatternObj.nameEn})`
                      : `Selected: ${selectedPatternObj.nameEn}`}
                  </span>
                </div>
              </div>
              {showLithoCatalog ? (
                <ChevronUp className="w-4 h-4 text-[#46564C] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#46564C] shrink-0" />
              )}
            </button>

            {showLithoCatalog && (
              <div className="p-3 space-y-3 bg-white">
                {/* Category Filter Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[#F5F8F6] p-1 rounded-xl border border-[#D7E2DA] text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('all');
                      setSubgroupFilter('all');
                    }}
                    className={`py-1.5 px-2 rounded-lg font-bold transition cursor-pointer ${
                      categoryFilter === 'all' && subgroupFilter === 'all'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-[#46564C] hover:text-[#17251D]'
                    }`}
                  >
                    {isFa ? `همه (${allPatterns.length})` : `All (${allPatterns.length})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('sedimentary_carbonate');
                      setSubgroupFilter('all');
                    }}
                    className={`py-1.5 px-2 rounded-lg font-bold transition cursor-pointer ${
                      categoryFilter === 'sedimentary_carbonate' && subgroupFilter === 'all'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-[#46564C] hover:text-[#17251D]'
                    }`}
                  >
                    {isFa ? 'کربناته' : 'Carbonate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('sedimentary_clastic');
                      setSubgroupFilter('all');
                    }}
                    className={`py-1.5 px-2 rounded-lg font-bold transition cursor-pointer ${
                      categoryFilter === 'sedimentary_clastic' && subgroupFilter === 'all'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-[#46564C] hover:text-[#17251D]'
                    }`}
                  >
                    {isFa ? 'آواری و سست' : 'Clastic'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('other_geological');
                      setSubgroupFilter('all');
                    }}
                    className={`py-1.5 px-2 rounded-lg font-bold transition cursor-pointer ${
                      categoryFilter === 'other_geological' && subgroupFilter === 'all'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-[#46564C] hover:text-[#17251D]'
                    }`}
                  >
                    {isFa ? 'تبخیری/آذرین/دگرگونی' : 'Other'}
                  </button>
                </div>

                {/* 9 Geological Subgroup Selector Dropdown */}
                <div>
                  <select
                    aria-label={isFa ? 'فیلتر زیرگروه زمین‌شناسی' : 'Geological Subgroup Filter'}
                    value={subgroupFilter}
                    onChange={(e) => {
                      setSubgroupFilter(e.target.value as LithologySubgroup | 'all');
                      setCategoryFilter('all');
                    }}
                    className="w-full min-h-[36px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-xs font-bold text-[#17251D] focus:outline-none focus:border-black"
                  >
                    {(
                      [
                        'all',
                        'clastic',
                        'carbonate',
                        'evaporite_chemical',
                        'coal_organic',
                        'unconsolidated',
                        'igneous_plutonic',
                        'igneous_volcanic',
                        'metamorphic',
                        'mixed_alternation'
                      ] as const
                    ).map((sg) => {
                      const cnt =
                        sg === 'all'
                          ? allPatterns.length
                          : allPatterns.filter((p) => getPatternSubgroup(p) === sg).length;
                      return (
                        <option key={sg} value={sg}>
                          {isFa ? SUBGROUP_LABELS[sg].fa : SUBGROUP_LABELS[sg].en} ({cnt})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Search Input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#5F7065] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isFa
                        ? 'جستجوی لایه زمین‌شناسی (مثلاً: مارن، آهک چرت‌دار، شیل، ماسه‌سنگ...)'
                        : 'Search lithology (e.g. Marl, Limestone, Shale, Sandstone...)'
                    }
                    className="w-full min-h-[36px] ps-8 pe-3 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-xs text-[#17251D] font-medium focus:outline-none focus:border-[#276749]"
                  />
                </div>

                {/* Visual Grid of Geological & Stratigraphic Layer Types */}
                <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pe-1">
                  {filteredPatterns.map((pat) => {
                    const isPicked = selectedLithoId === pat.id;
                    return (
                      <div
                        key={pat.id}
                        onClick={() => setSelectedLithoId(pat.id)}
                        className={`p-2 rounded-xl border transition cursor-pointer flex flex-col justify-between gap-2 ${
                          isPicked
                            ? 'bg-[#EAF2ED] border-[#276749] ring-1 ring-[#276749]/50 shadow-2xs'
                            : 'bg-white border-[#D7E2DA] hover:border-[#276749]/60'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {/* Crisp Geological Vector Pattern Swatch */}
                          <div
                            className="w-12 h-8 rounded border border-[#D7E2DA] shrink-0 overflow-hidden bg-white shadow-inner"
                            style={{ backgroundColor: pat.defaultBgColor || '#ffffff' }}
                          >
                            <LithoPatternBox
                              pattern={pat}
                              uniqueKey={`cat-${pat.id}`}
                              bgColor={pat.defaultBgColor || '#ffffff'}
                              width={48}
                              height={32}
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-[#17251D] leading-tight truncate">
                              {isFa ? pat.nameFa : pat.nameEn}
                            </div>
                            <div className="text-[10px] text-[#46564C] font-serif truncate font-medium">
                              {isFa ? pat.nameEn : pat.nameFa}
                            </div>
                          </div>
                        </div>

                        {/* Direct 1-Tap Add Button for this Specific Geological Layer */}
                        <div className="flex items-center justify-between gap-1 pt-1 border-t border-[#D7E2DA]">
                          <span className="text-[10px] text-[#276749] font-bold flex items-center gap-0.5">
                            {isPicked && <Check className="w-3 h-3" />}
                            {isPicked
                              ? isFa
                                ? 'انتخاب‌شده'
                                : 'Selected'
                              : isFa
                              ? 'انتخاب'
                              : 'Select'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLithoId(pat.id);
                              handleAddGeologicalLayer(pat.id);
                            }}
                            className="px-2 py-1 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-[10px] font-bold flex items-center gap-0.5 cursor-pointer shadow-2xs"
                            title={
                              isFa
                                ? `افزودن مستقیم لایه ${pat.nameFa} به ستون چینه‌شناسی`
                                : `Add ${pat.nameEn} bed directly to column`
                            }
                          >
                            <Plus className="w-3 h-3" />
                            <span>{isFa ? 'افزودن به ستون' : 'Add'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* New Layer Configuration Controls (Thickness, Boundary, Edge Profile, Custom Name) */}
                <div className="p-2.5 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#276749]">
                      {isFa
                        ? `تنظیمات لایه انتخابی (${selectedPatternObj.nameFa}):`
                        : `Selected Layer Settings (${selectedPatternObj.nameEn}):`}
                    </span>
                    {/* Quick Thickness Presets */}
                    <div className="flex items-center gap-1">
                      {[0.5, 1, 2, 5].map((presetVal) => (
                        <button
                          key={presetVal}
                          type="button"
                          onClick={() => setNewLayerThickness(presetVal)}
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono cursor-pointer border ${
                            newLayerThickness === presetVal
                              ? 'bg-[#276749] border-[#276749] text-white font-bold'
                              : 'bg-white border-[#D7E2DA] text-[#17251D] hover:bg-[#EAF2ED]'
                          }`}
                        >
                          {presetVal}
                          {activeSection.unit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[11px] text-[#17251D] font-semibold block mb-1">
                        {isFa
                          ? `طول / ضخامت لایه (${newLayerUnit})`
                          : `Length / Thickness (${newLayerUnit})`}
                      </label>
                      <div className="flex items-center gap-1">
                        <NumericInput
                          min={0.001}
                          value={newLayerThickness}
                          onChange={(val) => setNewLayerThickness(Math.max(0.001, val))}
                          className="flex-1 min-w-0 min-h-[36px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono font-bold text-xs"
                        />
                        <select
                          aria-label={isFa ? 'واحد طول لایه جدید' : 'New Layer Unit'}
                          value={newLayerUnit}
                          onChange={(e) => setNewLayerUnit(e.target.value as UnitType)}
                          className="min-h-[36px] px-2 py-1 bg-white border border-[#276749]/60 rounded-lg text-[#276749] font-bold text-xs focus:outline-none cursor-pointer"
                        >
                          <option value="m">{isFa ? 'متر (m)' : 'm'}</option>
                          <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'cm'}</option>
                          <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'mm'}</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] text-[#17251D] font-semibold block mb-1">
                        {isFa ? 'نام دلخواه لایه (اختیاری)' : 'Bed Name (Optional)'}
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={newLayerName}
                        onChange={(e) => setNewLayerName(e.target.value)}
                        placeholder={
                          isFa
                            ? `لایه ${layers.length + 1} - ${selectedPatternObj.nameFa}`
                            : `Bed ${layers.length + 1}`
                        }
                        className="w-full min-h-[36px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[11px] text-[#17251D] font-semibold block mb-1">
                        {isFa ? 'مرز زیرین لایه (Contact)' : 'Bottom Contact'}
                      </label>
                      <select
                        value={newLayerBottomContact}
                        onChange={(e) => setNewLayerBottomContact(e.target.value as ContactType)}
                        className="w-full min-h-[36px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                      >
                        <option value="sharp">{t.sharpContact}</option>
                        <option value="gradational">{t.gradationalContact}</option>
                        <option value="erosional">{t.erosionalContact}</option>
                        <option value="wavy">{t.wavyContact}</option>
                        <option value="unconformity">{t.unconformity}</option>
                        <option value="fault">{t.faultContact}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] text-[#17251D] font-semibold block mb-1">
                        {isFa ? 'فرم هوازدگی لبه ستون' : 'Weathering Edge'}
                      </label>
                      <select
                        value={newLayerEdgeStyle}
                        onChange={(e) => setNewLayerEdgeStyle(e.target.value as BedEdgeStyle)}
                        className="w-full min-h-[36px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                      >
                        <option value="auto">{isFa ? 'خودکار علمی' : 'Auto (By Rock)'}</option>
                        <option value="scalloped">
                          {isFa ? 'لوب‌دار منحنی (مارن)' : 'Scalloped (Marl)'}
                        </option>
                        <option value="nodular">
                          {isFa ? 'پلکانی / گرهکی (آهک)' : 'Nodular (Limestone)'}
                        </option>
                        <option value="straight">{isFa ? 'صاف کلاسیک' : 'Straight'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Primary Add Selected Geological Layer Button + Batch Button */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleAddGeologicalLayer(selectedLithoId)}
                      className="flex-1 min-h-[42px] bg-[#276749] hover:bg-[#20543B] text-white text-xs sm:text-sm font-bold px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 shadow-2xs transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4 shrink-0" />
                      <span>
                        {isFa
                          ? `افزودن لایه «${selectedPatternObj.nameFa}» (${newLayerThickness} ${newLayerUnit})`
                          : `Add "${selectedPatternObj.nameEn}" (${newLayerThickness} ${newLayerUnit})`}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowMultiAdd(!showMultiAdd)}
                      className="min-h-[42px] px-2.5 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] text-xs font-bold rounded-xl flex items-center gap-1 transition cursor-pointer shrink-0"
                      title={t.addMultipleLayers}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>{isFa ? 'چندلایه' : 'Batch'}</span>
                    </button>
                  </div>

                  {showMultiAdd && (
                    <div className="p-2.5 bg-white border border-[#D7E2DA] rounded-xl flex items-center gap-2 text-xs">
                      <span className="text-[#17251D] font-semibold">
                        {isFa
                          ? `تعداد تکرار لایه (${selectedPatternObj.nameFa}):`
                          : `Count (${selectedPatternObj.nameEn}):`}
                      </span>
                      <NumericInput
                        min={1}
                        max={30}
                        value={multiAddCount}
                        onChange={(val) => setMultiAddCount(Math.max(1, Math.round(val)))}
                        className="w-16 min-h-[34px] px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-mono font-bold"
                      />
                      <button
                        type="button"
                        onClick={handleAddMultiple}
                        className="min-h-[34px] bg-[#276749] hover:bg-[#20543B] text-white px-3 py-1 rounded-lg text-xs font-bold ms-auto cursor-pointer shadow-2xs"
                      >
                        {t.apply}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ACTIVE STRATIGRAPHIC LAYERS LIST IN COLUMN */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-[#17251D]">
                {isFa
                  ? `لایه‌های موجود در ستون چینه‌شناسی (${layers.length} لایه از بالا به پایین):`
                  : `Layers in Stratigraphic Column (${layers.length} beds, top to base):`}
              </span>
            </div>

            {layers.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#F5F8F6] border border-[#D7E2DA] text-center space-y-1.5">
                <p className="text-xs font-bold text-[#17251D]">
                  {isFa
                    ? 'هنوز لایه‌ای به ستون چینه‌شناسی اضافه نشده است'
                    : 'No layers added to the column yet'}
                </p>
                <p className="text-[11px] text-[#46564C] leading-relaxed font-medium">
                  {isFa
                    ? 'از فهرست لایه‌های زمین‌شناسی بالا، نوع سنگ و لیتولوژی دلخواه خود (مانند سنگ آهک، مارن، شیل، ماسه‌سنگ، کنگلومرا و...) را انتخاب کرده و روی «+ افزودن به ستون» بزنید.'
                    : 'Choose any geological rock/lithology type from the catalog above and click "+ Add" to build your column.'}
                </p>
              </div>
            ) : (
              layers
                .slice()
                .reverse()
                .map((layer, revIdx) => {
                  const origIndex = layers.length - 1 - revIdx;
                  const isSelected = selectedElementId === layer.id;
                  const pat = allPatterns.find((p) => p.id === layer.lithologyId);

                  return (
                    <div
                      key={layer.id}
                      onClick={() => {
                        selectElement(layer.id, 'layer');
                      }}
                      className={`p-3 rounded-xl border transition cursor-pointer space-y-2.5 ${
                        isSelected
                          ? 'bg-[#EAF2ED] border-[#276749] text-[#17251D] shadow-xs'
                          : 'bg-white border-[#D7E2DA] text-[#17251D] hover:border-[#276749]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Order Number & Pattern Swatch */}
                        <div className="flex flex-col items-center gap-1 shrink-0">
                          <span className="text-[11px] font-mono font-bold text-[#276749]">
                            #{origIndex + 1}
                          </span>
                          <div
                            className="w-10 h-10 rounded-lg border border-[#D7E2DA] shrink-0 overflow-hidden bg-white"
                            style={{
                              backgroundColor: layer.color || pat?.defaultBgColor || '#ffffff'
                            }}
                          >
                            <LithoPatternBox
                              pattern={pat}
                              uniqueKey={`bed-${layer.id}`}
                              bgColor={layer.color || pat?.defaultBgColor || '#ffffff'}
                              width={40}
                              height={40}
                            />
                          </div>
                        </div>

                        {/* Layer Details & Direct In-Card Geological Type / Thickness Selector */}
                        <div className="flex-1 min-w-0 space-y-1.5" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              dir="ltr"
                              value={layer.name}
                              onChange={(e) => updateLayer(layer.id, { name: e.target.value })}
                              onFocus={() => selectElement(layer.id, 'layer')}
                              className="flex-1 min-w-0 px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-xs font-bold text-[#17251D] focus:outline-none focus:border-[#276749]"
                            />
                            <span className="font-mono text-[11px] text-[#46564C] font-bold ltr-num shrink-0">
                              {layer.bottomElevation.toFixed(2)}–{layer.topElevation.toFixed(2)}
                              {activeSection.unit}
                            </span>
                          </div>

                          {/* Direct Geological Layer Type Dropdown + Thickness Input + Unit (m/cm/mm) right inside the Layers list */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 items-center">
                            <div>
                              <select
                                aria-label={isFa ? 'انتخاب نوع لایه زمین‌شناسی' : 'Select Lithology'}
                                value={layer.lithologyId}
                                onChange={(e) => {
                                  const newPat = allPatterns.find((p) => p.id === e.target.value);
                                  updateLayer(layer.id, {
                                    lithologyId: e.target.value,
                                    color: newPat?.defaultBgColor || layer.color,
                                    weatheringProfile: getDefaultWeatheringForLitho(e.target.value)
                                  });
                                }}
                                className="w-full min-h-[32px] px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-xs text-[#276749] font-bold focus:outline-none focus:border-[#276749]"
                              >
                                {allPatterns.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {isFa ? `${p.nameFa} (${p.nameEn})` : p.nameEn}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {(() => {
                              const layUnit: UnitType = layer.inputUnit || activeSection.unit;
                              const dispVal =
                                layer.displayThickness !== undefined && layer.inputUnit
                                  ? layer.displayThickness
                                  : convertUnitValue(layer.thickness, activeSection.unit, layUnit);
                              return (
                                <div className="flex items-center gap-1">
                                  <NumericInput
                                    min={0.001}
                                    value={dispVal}
                                    onChange={(val) => {
                                      if (val > 0) {
                                        const conv = convertUnitValue(val, layUnit, activeSection.unit);
                                        updateLayer(layer.id, {
                                          thickness: Math.max(0.0001, conv),
                                          inputUnit: layUnit,
                                          displayThickness: val
                                        });
                                      }
                                    }}
                                    className="flex-1 min-w-0 min-h-[32px] px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono font-bold text-xs text-center focus:outline-none focus:border-[#276749]"
                                  />
                                  <select
                                    aria-label={isFa ? 'واحد طول لایه' : 'Layer Unit'}
                                    value={layUnit}
                                    onChange={(e) => {
                                      const nextU = e.target.value as UnitType;
                                      const conv = convertUnitValue(dispVal, nextU, activeSection.unit);
                                      updateLayer(layer.id, {
                                        thickness: Math.max(0.0001, conv),
                                        inputUnit: nextU,
                                        displayThickness: dispVal
                                      });
                                    }}
                                    className="min-h-[32px] px-1.5 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[11px] font-bold text-[#276749] focus:outline-none cursor-pointer"
                                  >
                                    <option value="m">m</option>
                                    <option value="cm">cm</option>
                                    <option value="mm">mm</option>
                                  </select>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      </div>

                      {/* Always-Visible Touch-Friendly Action Bar */}
                      <div
                        className="pt-2 border-t border-[#D7E2DA] flex items-center justify-between gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => moveLayer(origIndex, 'up')}
                            disabled={origIndex === layers.length - 1}
                            className="min-w-[36px] min-h-[34px] px-2 bg-[#F5F8F6] hover:bg-[#EAF2ED] rounded-lg text-[#17251D] disabled:opacity-30 flex items-center justify-center cursor-pointer border border-[#D7E2DA]"
                            title={isFa ? 'انتقال به بالاتر' : 'Move Up'}
                          >
                            <ArrowUp className="w-4 h-4 text-[#276749]" />
                          </button>
                          <button
                            onClick={() => moveLayer(origIndex, 'down')}
                            disabled={origIndex === 0}
                            className="min-w-[36px] min-h-[34px] px-2 bg-[#F5F8F6] hover:bg-[#EAF2ED] rounded-lg text-[#17251D] disabled:opacity-30 flex items-center justify-center cursor-pointer border border-[#D7E2DA]"
                            title={isFa ? 'انتقال به پایین‌تر' : 'Move Down'}
                          >
                            <ArrowDown className="w-4 h-4 text-[#276749]" />
                          </button>
                          <button
                            onClick={() => duplicateLayer(layer.id)}
                            className="min-w-[36px] min-h-[34px] px-2 bg-[#F5F8F6] hover:bg-[#EAF2ED] rounded-lg text-[#17251D] flex items-center justify-center cursor-pointer border border-[#D7E2DA]"
                            title={t.duplicate}
                          >
                            <Copy className="w-4 h-4 text-[#276749]" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {/* Mobile button to open Properties sheet directly */}
                          {onOpenMobileInspector && (
                            <button
                              onClick={() => {
                                selectElement(layer.id, 'layer');
                                onOpenMobileInspector();
                              }}
                              className="lg:hidden min-h-[34px] px-2.5 bg-[#EAF2ED] hover:bg-[#276749] text-[#276749] hover:text-white border border-[#276749]/40 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition"
                            >
                              <Sliders className="w-3.5 h-3.5" />
                              <span>{isFa ? 'ویژگی‌های پیشرفته' : 'More'}</span>
                            </button>
                          )}

                          {confirmDeleteId === layer.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  deleteLayer(layer.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="min-h-[34px] px-2.5 bg-rose-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                              >
                                {isFa ? 'حذف شود' : 'Confirm'}
                              </button>
                              <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[34px] px-2 bg-[#EAF2ED] text-[#17251D] rounded-lg text-xs font-bold cursor-pointer"
                              >
                                {t.cancel}
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteId(layer.id)}
                              className="min-w-[36px] min-h-[34px] px-2 bg-[#F5F8F6] hover:bg-rose-50 rounded-lg text-[#5F7065] hover:text-rose-600 flex items-center justify-center cursor-pointer border border-[#D7E2DA]"
                              title={t.delete}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 2: SAMPLES ================= */}
      {panelTab === 'samples' && (
        <div className="p-3.5 space-y-4">
          <div className="p-3.5 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#17251D]">
                {isFa ? 'افزودن نقطه نمونه‌برداری' : 'Add Sample Horizon'}
              </h3>
              {activeSection.samples.length > 0 && (
                <button
                  onClick={handleExportSamplesCsv}
                  className="px-2.5 py-1 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-lg text-[11px] font-bold text-[#276749] cursor-pointer"
                >
                  {isFa ? 'خروجی CSV نمونه‌ها' : 'Export CSV'}
                </button>
              )}
            </div>

            {/* Positioning Mode Toggle: Absolute vs Relative to Layer */}
            <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-lg border border-[#D7E2DA] text-xs">
              <button
                onClick={() => setSampleMode('absolute')}
                className={`py-1.5 rounded font-bold cursor-pointer ${
                  sampleMode === 'absolute'
                    ? 'bg-[#276749] text-white shadow-2xs'
                    : 'text-[#46564C] hover:text-[#17251D]'
                }`}
              >
                {isFa ? 'ارتفاع مطلق در مقطع' : 'Absolute Elevation'}
              </button>
              <button
                onClick={() => setSampleMode('relative_to_layer')}
                className={`py-1.5 rounded font-bold cursor-pointer ${
                  sampleMode === 'relative_to_layer'
                    ? 'bg-[#276749] text-white shadow-2xs'
                    : 'text-[#46564C] hover:text-[#17251D]'
                }`}
              >
                {isFa ? 'نسبی درون یک لایه' : 'Relative to Layer'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-sm">
              <div>
                <label className="text-xs text-[#17251D] font-semibold block mb-1">{t.sampleNumber}</label>
                <input
                  type="text"
                  placeholder="01"
                  value={sampleNum}
                  onChange={(e) => setSampleNum(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-sm ltr-num font-semibold"
                />
              </div>

              {sampleMode === 'absolute' ? (
                <div>
                  <label className="text-xs text-[#17251D] font-semibold block mb-1">
                    {isFa
                      ? `ارتفاع مطلق (${activeSection.unit})`
                      : `Elevation (${activeSection.unit})`}
                  </label>
                  <NumericInput
                    value={sampleElev}
                    onChange={(val) => setSampleElev(val)}
                    className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-sm font-mono font-bold"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-xs text-[#17251D] font-semibold block mb-1">
                    {isFa
                      ? `فاصله از قاعده لایه (${activeSection.unit})`
                      : `Offset from Base (${activeSection.unit})`}
                  </label>
                  <NumericInput
                    min={0}
                    value={sampleOffset}
                    onChange={(val) => setSampleOffset(val)}
                    className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-sm font-mono font-bold"
                  />
                </div>
              )}
            </div>

            {sampleMode === 'relative_to_layer' && (
              <div>
                <label className="text-xs text-[#17251D] font-semibold block mb-1">
                  {isFa ? 'انتخاب لایه مرجع:' : 'Parent Layer:'}
                </label>
                <select
                  value={sampleLayerId || layers[0]?.id || ''}
                  onChange={(e) => setSampleLayerId(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                >
                  {layers.map((l, idx) => (
                    <option key={l.id} value={l.id}>
                      #{idx + 1} {l.name} ({l.bottomElevation}–{l.topElevation}
                      {activeSection.unit})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={handleAddSampleQuick}
              className="w-full min-h-[42px] bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addSample}</span>
            </button>
          </div>

          <div className="space-y-2">
            {activeSection.samples.length === 0 ? (
              <p className="text-center text-sm text-[#46564C] font-medium py-6">
                {isFa ? 'نمونه‌ای ثبت نشده است.' : 'No samples recorded.'}
              </p>
            ) : (
              activeSection.samples.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    selectElement(s.id, 'sample');
                    if (onOpenMobileInspector) onOpenMobileInspector();
                  }}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${
                    s.isOutOfBounds
                      ? 'bg-rose-50 border-rose-300'
                      : selectedElementId === s.id
                      ? 'bg-[#EAF2ED] border-[#276749]'
                      : 'bg-white border-[#D7E2DA]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-[#17251D] ltr-num">
                        {s.number}
                      </span>
                      <span className="text-xs text-[#276749] font-mono font-bold ltr-num">
                        @ {s.elevation} {activeSection.unit}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F5F8F6] border border-[#D7E2DA] text-[#46564C] font-semibold">
                        {s.positionMode === 'relative_to_layer'
                          ? isFa
                            ? 'نسبی در لایه'
                            : 'Relative'
                          : isFa
                          ? 'مطلق'
                          : 'Absolute'}
                      </span>
                    </div>
                    <p className="text-xs text-[#17251D] font-medium mt-0.5">{s.name}</p>
                    {s.isOutOfBounds && s.validationWarning && (
                      <p className="text-[11px] text-amber-700 font-bold mt-1">
                        ⚠️ {s.validationWarning}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSample(s.id);
                    }}
                    className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg hover:bg-rose-50 text-[#5F7065] hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 3: CHRONOSTRATIGRAPHY & ROCK UNITS (SUBDIVISIBLE INDEPENDENT RECTANGLES) ================= */}
      {panelTab === 'chrono' && (
        <div className="p-3.5 space-y-4">
          <div className="p-3.5 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-lg border border-[#D7E2DA] text-xs">
              <button
                onClick={() => setChronoMode('custom_rock')}
                className={`py-1.5 rounded font-bold cursor-pointer ${
                  chronoMode === 'custom_rock'
                    ? 'bg-black text-white shadow-2xs'
                    : 'text-[#46564C] hover:text-[#17251D]'
                }`}
              >
                {isFa ? 'دوران / دوره / اپوچ / سن / سازند' : 'Era / Period / Epoch / Age'}
              </button>
              <button
                onClick={() => setChronoMode('iugs')}
                className={`py-1.5 rounded font-bold cursor-pointer ${
                  chronoMode === 'iugs'
                    ? 'bg-black text-white shadow-2xs'
                    : 'text-[#46564C] hover:text-[#17251D]'
                }`}
              >
                {isFa ? 'جدول استاندارد (IUGS)' : 'IUGS Time Scale'}
              </button>
            </div>

            {chronoMode === 'iugs' ? (
              <div>
                <label className="text-xs text-[#17251D] font-semibold block mb-1">
                  {isFa
                    ? 'جدول استاندارد بین‌المللی (IUGS v2023/09)'
                    : 'Standard Time Unit (IUGS Chart v2023/09)'}
                </label>
                <select
                  value={chronoPresetIdx}
                  onChange={(e) => setChronoPresetIdx(parseInt(e.target.value) || 0)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-sm font-medium"
                >
                  {STANDARD_CHRONO_PRESETS.map((p, idx) => (
                    <option key={p.name} value={idx}>
                      {isFa ? `${p.nameFa} (${p.name}) - ${p.level}` : `${p.name} (${p.level})`}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-[#17251D] font-bold block mb-1">
                      {isFa ? 'انتخاب ستون (دوران/دوره/اپوچ/سن)' : 'Column Type'}
                    </label>
                    <select
                      value={customUnitHeader}
                      onChange={(e) => setCustomUnitHeader(e.target.value as any)}
                      className="w-full min-h-[38px] px-2 bg-white border border-black/30 rounded-lg text-black text-xs font-extrabold"
                    >
                      <option value="Era">Era (دوران — مثلاً Mesozoic)</option>
                      <option value="Period">Period (دوره — مثلاً Jurassic)</option>
                      <option value="Epoch">Epoch (اپوچ / دور — مثلاً Middle Jurassic)</option>
                      <option value="Age">Age (سن / اشکوب — مثلاً Bajocian)</option>
                      <option value="Series">Series (ردیف زمانی)</option>
                      <option value="Rock Unit">Rock Unit (سازند / واحد سنگی)</option>
                      <option value="Member">Member (عضو سنگی)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[#17251D] font-semibold block mb-1">{t.color}</label>
                    <input
                      type="color"
                      value={customUnitColor}
                      onChange={(e) => setCustomUnitColor(e.target.value)}
                      className="w-full h-[38px] rounded-lg border border-[#D7E2DA] bg-transparent cursor-pointer"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-[#17251D] font-semibold block mb-1">
                    {isFa ? 'متن داخل مستطیل (انگلیسی — مانند Bajocian یا Jurassic)' : 'Text Inside Box (English)'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={customUnitNameEn}
                    onChange={(e) => setCustomUnitNameEn(e.target.value)}
                    className="w-full min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#17251D] font-semibold block mb-1">
                    {isFa ? 'نام فارسی (اختیاری)' : 'Persian Name'}
                  </label>
                  <input
                    type="text"
                    value={customUnitNameFa}
                    onChange={(e) => setCustomUnitNameFa(e.target.value)}
                    className="w-full min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[11px] text-[#17251D] font-bold block mb-1">
                  {t.bottomElev} ({activeSection.unit})
                </label>
                <NumericInput
                  value={chronoBot}
                  onChange={(val) => setChronoBot(val)}
                  className="w-full min-h-[38px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-mono font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] text-[#17251D] font-bold block mb-1">
                  {t.topElev} ({activeSection.unit})
                </label>
                <NumericInput
                  value={chronoTop}
                  onChange={(val) => setChronoTop(val)}
                  className="w-full min-h-[38px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-mono font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] text-[#276749] font-extrabold block mb-1">
                  {isFa ? `سایز/ارتفاع (${activeSection.unit})` : `Size (${activeSection.unit})`}
                </label>
                <NumericInput
                  min={0.1}
                  value={Math.max(0.1, Number((chronoTop - chronoBot).toFixed(2)))}
                  onChange={(val) => {
                    if (val > 0) {
                      setChronoTop(Number((chronoBot + val).toFixed(2)));
                    }
                  }}
                  className="w-full min-h-[38px] px-2 py-1 bg-emerald-50 border border-emerald-400 rounded-lg text-black text-xs font-mono font-extrabold"
                />
              </div>
            </div>
            <button
              onClick={handleAddChronoQuick}
              className="w-full min-h-[42px] bg-black hover:bg-zinc-800 text-white rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>
                {isFa
                  ? `+ افزودن مستطیل مستقل در ستون «${customUnitHeader}»`
                  : `+ Add Independent Box in "${customUnitHeader}"`}
              </span>
            </button>
          </div>

          {/* List of all independent Chrono / Rock Unit rectangles with 1-click Split & Inline Size Editor */}
          <div className="space-y-2.5">
            {activeSection.chronoUnits.map((cu) => {
              const boxSize = Math.max(0, Number((cu.topElevation - cu.bottomElevation).toFixed(2)));
              return (
                <div
                  key={cu.id}
                  onClick={() => {
                    selectElement(cu.id, 'chrono');
                    if (onOpenMobileInspector) onOpenMobileInspector();
                  }}
                  className={`p-3 rounded-xl border-2 space-y-2 cursor-pointer transition ${
                    selectedElementId === cu.id
                      ? 'bg-[#EAF2ED] border-black shadow-xs'
                      : 'border-[#D7E2DA] bg-white hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-4 h-4 rounded border border-zinc-400 shrink-0"
                        style={{ backgroundColor: cu.color }}
                      />
                      <div className="min-w-0">
                        <span className="font-extrabold text-xs sm:text-sm text-black block truncate">
                          {cu.nameEn}
                        </span>
                        <span className="text-[11px] text-[#276749] font-mono font-bold ltr-num">
                          [{cu.columnHeader || cu.level}] {cu.bottomElevation}–{cu.topElevation}
                          {activeSection.unit} ({isFa ? 'سایز:' : 'Size:'} {boxSize}
                          {activeSection.unit})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = subdivideChronoRectangle(
                            activeSection.chronoUnits || [],
                            cu,
                            2
                          );
                          updateActiveSection({ chronoUnits: updated });
                        }}
                        className="min-h-[32px] px-2 rounded-lg bg-black hover:bg-emerald-600 text-white text-[10px] font-extrabold flex items-center gap-1 cursor-pointer transition"
                        title={
                          isFa
                            ? 'بخش‌بندی این مستطیل به ۲ مستطیل مستقل'
                            : 'Split this box into 2 independent rectangles'
                        }
                      >
                        <Scissors className="w-3 h-3" />
                        <span>{isFa ? 'تقسیم به ۲' : 'Split 2x'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = subdivideChronoRectangle(
                            activeSection.chronoUnits || [],
                            cu,
                            3
                          );
                          updateActiveSection({ chronoUnits: updated });
                        }}
                        className="min-h-[32px] px-2 rounded-lg bg-zinc-200 hover:bg-emerald-600 text-black hover:text-white text-[10px] font-extrabold flex items-center gap-1 cursor-pointer transition"
                        title={
                          isFa
                            ? 'بخش‌بندی این مستطیل به ۳ مستطیل مستقل'
                            : 'Split this box into 3 independent rectangles'
                        }
                      >
                        <span>{isFa ? '۳ بخش' : '3x'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteChronoUnit(cu.id)}
                        className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-rose-50 text-[#5F7065] hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
