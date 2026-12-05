/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Contextual Geological Properties Inspector Panel
 * Supports Layers, Samples, Taxa, Biozones, Chrono/Rock Units, Correlation Tie-Lines & Section Metadata
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_LITHOLOGY_PATTERNS, GRAIN_SIZE_ORDER } from '../../constants/defaultPatterns';
import { SEDIMENTARY_STRUCTURES } from '../../constants/sedimentaryStructures';
import { ContactType, GrainSizeClass, BiozoneType, UnitType } from '../../types/stratigraphy';
import {
  getMatchingChronoUnitsForComponent,
  subdivideChronoRectangle,
  subdivideChronoColumnIntoBoxes
} from '../../constants/canvasToolboxConfig';
import { convertUnitValue } from '../../services/svgRenderer';
import { NumericInput } from '../Common/NumericInput';
import {
  Sliders,
  X,
  Trash2,
  AlertTriangle,
  Plus,
  Eye,
  EyeOff,
  Copy,
  ArrowUp,
  ArrowDown,
  Scissors
} from 'lucide-react';

export const PropertiesPanel: React.FC<{
  onCloseMobile?: () => void;
}> = ({ onCloseMobile }) => {
  const {
    project,
    activeSection,
    canvasComponents,
    selectedElementId,
    selectedType,
    selectElement,
    addLayer,
    updateLayer,
    deleteLayer,
    addSample,
    updateSample,
    deleteSample,
    addTaxon,
    updateTaxon,
    deleteTaxon,
    addBiozone,
    updateBiozone,
    deleteBiozone,
    addChronoUnit,
    updateChronoUnit,
    deleteChronoUnit,
    updateTieLine,
    deleteTieLine,
    updateAnnotation,
    deleteAnnotation,
    updateCanvasComponent,
    removeCanvasComponent,
    duplicateCanvasComponent,
    reorderCanvasComponent,
    toggleCanvasComponentVisibility,
    updateActiveSection,
    updateProject,
    convertProjectUnit,
    t,
    language
  } = useApp();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [convertOnUnitChange, setConvertOnUnitChange] = useState(true);

  if (!activeSection) return null;

  const isFa = language === 'fa';
  const patternMap = new Map<string, typeof DEFAULT_LITHOLOGY_PATTERNS[0]>();
  DEFAULT_LITHOLOGY_PATTERNS.forEach((p) => patternMap.set(p.id, p));
  (project.customPatterns || []).forEach((p) => patternMap.set(p.id, p));
  const allPatterns = Array.from(patternMap.values());

  const selectedLayer =
    selectedType === 'layer' ? activeSection.layers.find((l) => l.id === selectedElementId) : null;
  const selectedSample =
    selectedType === 'sample' ? activeSection.samples.find((s) => s.id === selectedElementId) : null;
  const selectedTaxon =
    selectedType === 'taxon' ? activeSection.taxa.find((tx) => tx.id === selectedElementId) : null;
  const selectedBiozone =
    selectedType === 'biozone' ? activeSection.biozones.find((b) => b.id === selectedElementId) : null;
  const selectedChrono =
    selectedType === 'chrono' ? activeSection.chronoUnits.find((c) => c.id === selectedElementId) : null;
  const selectedTie =
    selectedType === 'tie' ? project.correlationLines.find((tl) => tl.id === selectedElementId) : null;
  const selectedAnnotation =
    selectedType === 'annotation'
      ? (project.annotations || []).find((a) => a.id === selectedElementId)
      : null;
  const selectedComponent =
    selectedType === 'component'
      ? canvasComponents.find((c) => c.id === selectedElementId) || null
      : null;

  return (
    <div className="w-full bg-white border border-[#D7E2DA] rounded-2xl shadow-sm flex flex-col select-none text-[#17251D] overflow-hidden">
      {/* Header */}
      <div className="p-3.5 border-b border-[#D7E2DA] bg-[#F5F8F6] flex items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-bold text-[#17251D] flex items-center gap-2 truncate">
          <Sliders className="w-4 h-4 text-[#276749] shrink-0" />
          <span className="truncate">
            {selectedLayer
              ? `${isFa ? 'ویرایش لایه' : 'Edit Bed'}: ${selectedLayer.name}`
              : selectedSample
              ? `${isFa ? 'ویرایش نمونه' : 'Edit Sample'}: ${selectedSample.number}`
              : selectedTaxon
              ? `${isFa ? 'گونه فسیلی' : 'Taxon'}: ${selectedTaxon.scientificName}`
              : selectedBiozone
              ? `${isFa ? 'زیست‌زون' : 'Biozone'}: ${selectedBiozone.name}`
              : selectedChrono
              ? `${isFa ? 'واحد سنگی/زمانی' : 'Rock/Chrono Unit'}: ${selectedChrono.nameEn}`
              : selectedTie
              ? `${isFa ? 'خط همبستگی' : 'Tie Line'}: ${selectedTie.name}`
              : selectedAnnotation
              ? `${isFa ? 'متن روی بوم' : 'Canvas Text'}: ${selectedAnnotation.text}`
              : selectedComponent
              ? `${isFa ? 'تنظیمات جزء بوم' : 'Component'}: ${isFa ? selectedComponent.titleFa : selectedComponent.title}`
              : isFa
              ? 'مشخصات مقطع چینه‌شناسی'
              : 'Section Properties'}
          </span>
        </h2>

        <div className="flex items-center gap-1">
          {selectedElementId && (
            <button
              onClick={() => {
                selectElement(null);
                setConfirmDelete(false);
              }}
              className="min-w-[38px] min-h-[38px] px-2.5 bg-[#EAF2ED] hover:bg-[#D7E2DA] rounded-lg text-xs font-semibold text-[#17251D] flex items-center gap-1 cursor-pointer transition"
              title={isFa ? 'لغو انتخاب' : 'Deselect'}
            >
              <span>{isFa ? 'بستن' : 'Clear'}</span>
            </button>
          )}
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-[#EAF2ED] text-[#17251D] hover:bg-[#D7E2DA]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-4 text-sm">
        {/* ================= 1. LAYER INSPECTOR ================= */}
        {selectedLayer && (
          <>
            {/* Elevation Readout Badge */}
            <div className="p-3 rounded-xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-1.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#46564C] font-medium">{isFa ? 'بازه ارتفاعی لایه:' : 'Stratigraphic Interval:'}</span>
                <span className="font-mono font-bold text-[#276749] ltr-num">
                  {selectedLayer.bottomElevation.toFixed(2)} – {selectedLayer.topElevation.toFixed(2)} {activeSection.unit}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#46564C] pt-1.5 border-t border-[#D7E2DA]">
                <span>
                  {isFa ? 'نمونه‌های داخل لایه:' : 'Samples in bed:'}{' '}
                  <strong className="text-amber-800 font-mono">
                    {
                      activeSection.samples.filter(
                        (s) =>
                          s.elevation >= selectedLayer.bottomElevation - 1e-6 &&
                          s.elevation <= selectedLayer.topElevation + 1e-6
                      ).length
                    }
                  </strong>
                </span>
                <span>
                  {isFa ? 'گونه‌های فسیلی عبوری:' : 'Taxa in interval:'}{' '}
                  <strong className="text-indigo-800 font-mono">
                    {
                      activeSection.taxa.filter((tx) =>
                        tx.ranges.some(
                          (r) =>
                            r.lad >= selectedLayer.bottomElevation &&
                            r.fad <= selectedLayer.topElevation
                        )
                      ).length
                    }
                  </strong>
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.layerName}</label>
              <input
                type="text"
                value={selectedLayer.name}
                onChange={(e) => updateLayer(selectedLayer.id, { name: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:border-[#276749] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.lithology}</label>
              <select
                value={selectedLayer.lithologyId}
                onChange={(e) => {
                  const pat = allPatterns.find((p) => p.id === e.target.value);
                  updateLayer(selectedLayer.id, {
                    lithologyId: e.target.value,
                    color: pat?.defaultBgColor || selectedLayer.color
                  });
                }}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:border-[#276749] focus:outline-none"
              >
                {allPatterns.map((p) => (
                  <option key={p.id} value={p.id}>
                    {isFa ? `${p.nameFa} (${p.nameEn})` : p.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Layer & Column Dimensions Card */}
            <div className="p-3 bg-white border border-[#276749]/30 rounded-xl space-y-2.5 shadow-xs">
              <span className="block text-xs font-bold text-[#276749]">
                {isFa ? 'ابعاد هندسی لایه و ستون لیتولوژی (عرض و ضخامت)' : 'Layer & Column Dimensions (Width & Height)'}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {isFa ? 'عرض ستون لیتولوژی (px)' : 'Column Width (px)'}
                  </label>
                  <NumericInput
                    min={40}
                    max={600}
                    step={5}
                    value={activeSection.columnWidth || 140}
                    onChange={(val) => {
                      if (val >= 40) {
                        updateActiveSection({ columnWidth: val });
                        const lc = canvasComponents.find((c) => c.type === 'lithology_column');
                        if (lc) {
                          updateCanvasComponent(lc.id, { width: val });
                        }
                      }
                    }}
                    className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#F5F8F6] border border-[#276749]/40 rounded-xl text-[#17251D] font-mono font-bold text-xs focus:border-[#276749] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {t.thickness} ({selectedLayer.inputUnit || activeSection.unit})
                  </label>
                  {(() => {
                    const layUnit: UnitType = selectedLayer.inputUnit || activeSection.unit;
                    const dispVal =
                      selectedLayer.displayThickness !== undefined && selectedLayer.inputUnit
                        ? selectedLayer.displayThickness
                        : convertUnitValue(selectedLayer.thickness, activeSection.unit, layUnit);
                    return (
                      <div className="flex items-center gap-1">
                        <NumericInput
                          min={0.001}
                          value={dispVal}
                          onChange={(val) => {
                            if (val > 0) {
                              const conv = convertUnitValue(val, layUnit, activeSection.unit);
                              updateLayer(selectedLayer.id, {
                                thickness: Math.max(0.0001, conv),
                                inputUnit: layUnit,
                                displayThickness: val
                              });
                            }
                          }}
                          className="w-full min-h-[40px] px-2 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-xs focus:border-[#276749] focus:outline-none"
                        />
                        <select
                          value={layUnit}
                          onChange={(e) => {
                            const nextU = e.target.value as UnitType;
                            const conv = convertUnitValue(dispVal, nextU, activeSection.unit);
                            updateLayer(selectedLayer.id, {
                              thickness: Math.max(0.0001, conv),
                              inputUnit: nextU,
                              displayThickness: dispVal
                            });
                          }}
                          className="min-h-[40px] px-1.5 bg-[#EAF2ED] border border-[#276749]/50 rounded-xl text-[#276749] font-bold text-xs cursor-pointer"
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

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'رنگ زمینه' : 'Fill Color'}
                </label>
                <div className="flex items-center gap-1.5 min-h-[40px] px-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl">
                  <input
                    type="color"
                    value={selectedLayer.color || '#ffffff'}
                    onChange={(e) => updateLayer(selectedLayer.id, { color: e.target.value })}
                    className="w-7 h-7 rounded border border-[#D7E2DA] bg-transparent cursor-pointer shrink-0"
                  />
                  <span className="font-mono text-[10px] text-[#46564C] ltr-num truncate font-bold">
                    {selectedLayer.color}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'رنگ خطوط' : 'Stroke'}
                </label>
                <div className="flex items-center gap-1.5 min-h-[40px] px-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl">
                  <input
                    type="color"
                    value={selectedLayer.strokeColor || '#0f172a'}
                    onChange={(e) => updateLayer(selectedLayer.id, { strokeColor: e.target.value })}
                    className="w-7 h-7 rounded border border-[#D7E2DA] bg-transparent cursor-pointer shrink-0"
                  />
                  <span className="font-mono text-[10px] text-[#46564C] ltr-num truncate font-bold">
                    {selectedLayer.strokeColor || '#0f172a'}
                  </span>
                </div>
              </div>
            </div>

            {/* Associated Formation & Member */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                  {isFa ? 'سازند (Formation)' : 'Formation'}
                </label>
                <input
                  type="text"
                  value={selectedLayer.formation || ''}
                  onChange={(e) => updateLayer(selectedLayer.id, { formation: e.target.value })}
                  placeholder={activeSection.formationName || 'e.g. Dalichai Fm.'}
                  className="w-full min-h-[38px] px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                  {isFa ? 'عضو / واحد فرعی (Member)' : 'Member / Sub-unit'}
                </label>
                <input
                  type="text"
                  value={selectedLayer.member || ''}
                  onChange={(e) => updateLayer(selectedLayer.id, { member: e.target.value })}
                  placeholder={isFa ? 'اختیاری' : 'Optional'}
                  className="w-full min-h-[38px] px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                />
              </div>
            </div>

            {/* Grain Size / Texture */}
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.grainSize}</label>
              <select
                value={selectedLayer.grainSize || ''}
                onChange={(e) => {
                  const gs = e.target.value as GrainSizeClass;
                  const item = GRAIN_SIZE_ORDER.find((g) => g.id === gs);
                  updateLayer(selectedLayer.id, {
                    grainSize: gs || undefined,
                    weatheringProfile: item ? item.widthMultiplier : selectedLayer.weatheringProfile
                  });
                }}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:border-[#276749] focus:outline-none"
              >
                <option value="">{isFa ? 'پیش‌فرض / استاندارد' : 'Standard Width'}</option>
                {GRAIN_SIZE_ORDER.map((g) => (
                  <option key={g.id} value={g.id}>
                    {isFa ? `${g.labelFa} (${g.label})` : g.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Weathering Profile Width Slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[#17251D] font-semibold">{t.weatheringProfile}</label>
                <span className="font-mono text-[#276749] font-bold ltr-num">
                  {Math.round((selectedLayer.weatheringProfile ?? 0.8) * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.3"
                max="1.0"
                step="0.05"
                value={selectedLayer.weatheringProfile ?? 0.8}
                onChange={(e) =>
                  updateLayer(selectedLayer.id, { weatheringProfile: parseFloat(e.target.value) })
                }
                className="w-full h-2 accent-[#276749] cursor-pointer"
              />
            </div>

            {/* Right-Edge Weathering Profile Geometry (Scalloped / Nodular / Straight) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                  {isFa ? 'فرم لبه هوازدگی ستون' : 'Right-Edge Profile'}
                </label>
                <select
                  value={selectedLayer.edgeStyle || 'auto'}
                  onChange={(e) =>
                    updateLayer(selectedLayer.id, { edgeStyle: e.target.value as any })
                  }
                  className="w-full min-h-[38px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium focus:outline-none"
                >
                  <option value="auto">{isFa ? 'خودکار (بر اساس نوع سنگ)' : 'Auto (By Lithology)'}</option>
                  <option value="scalloped">{isFa ? 'لوب‌دار منحنی (مارن / آهک رسی)' : 'Scalloped Lobes (Marl)'}</option>
                  <option value="nodular">{isFa ? 'پلکانی / گرهکی (سنگ‌آهک)' : 'Nodular Ledges (Limestone)'}</option>
                  <option value="straight">{isFa ? 'خط صاف کلاسیک' : 'Straight Vertical Edge'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                  {isFa ? 'تعداد لوب‌ها در لایه' : 'Lobe / Sub-bed Count'}
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  placeholder={isFa ? 'خودکار' : 'Auto'}
                  value={selectedLayer.lobeCount || ''}
                  onChange={(e) => {
                    const v = parseInt(e.target.value);
                    updateLayer(selectedLayer.id, { lobeCount: !isNaN(v) && v > 0 ? v : undefined });
                  }}
                  className="w-full min-h-[38px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs focus:outline-none"
                />
              </div>

              <label className="sm:col-span-2 flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={Boolean(selectedLayer.hideBedLabel)}
                  onChange={(e) => updateLayer(selectedLayer.id, { hideBedLabel: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span>
                  {isFa
                    ? 'عدم نمایش متن داخل این لایه (سبک تمیز مقالات ISI)'
                    : 'Hide text inside bed (Clean journal figure style)'}
                </span>
              </label>
            </div>

            {/* Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">{t.bottomContact}</label>
                <select
                  value={selectedLayer.bottomContact}
                  onChange={(e) =>
                    updateLayer(selectedLayer.id, { bottomContact: e.target.value as ContactType })
                  }
                  className="w-full min-h-[42px] px-2.5 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:outline-none"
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
                <label className="block text-[#17251D] font-semibold mb-1.5">{t.topContact}</label>
                <select
                  value={selectedLayer.topContact}
                  onChange={(e) =>
                    updateLayer(selectedLayer.id, { topContact: e.target.value as ContactType })
                  }
                  className="w-full min-h-[42px] px-2.5 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:outline-none"
                >
                  <option value="sharp">{t.sharpContact}</option>
                  <option value="gradational">{t.gradationalContact}</option>
                  <option value="erosional">{t.erosionalContact}</option>
                  <option value="wavy">{t.wavyContact}</option>
                  <option value="unconformity">{t.unconformity}</option>
                  <option value="fault">{t.faultContact}</option>
                </select>
              </div>
            </div>

            {/* Sedimentary Structures & Textural Attributes (Section 10) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-[#17251D] font-semibold">
                  {isFa ? 'بافت‌ها و ساختارهای رسوبی لایه (بخش ۱۰)' : t.sedStructures}
                </label>
                {selectedLayer.sedStructures && selectedLayer.sedStructures.length > 0 && (
                  <button
                    type="button"
                    onClick={() => updateLayer(selectedLayer.id, { sedStructures: [] })}
                    className="text-[11px] text-rose-700 hover:underline font-bold cursor-pointer"
                  >
                    {isFa ? 'پاک کردن همه' : 'Clear All'}
                  </button>
                )}
              </div>
              <select
                value={selectedLayer.sedStructures?.[0] || ''}
                onChange={(e) =>
                  updateLayer(selectedLayer.id, {
                    sedStructures: e.target.value ? [e.target.value] : []
                  })
                }
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:outline-none"
              >
                <option value="">{isFa ? 'انتخاب سریع یا بدون ساختار رسوبی' : 'None / Quick Select'}</option>
                {SEDIMENTARY_STRUCTURES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {isFa ? `${s.nameFa} (${s.name})` : s.name}
                  </option>
                ))}
              </select>

              {/* Multi-select visual badges for all 25 structures & textures */}
              <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto p-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl">
                {SEDIMENTARY_STRUCTURES.map((s) => {
                  const activeList = selectedLayer.sedStructures || [];
                  const isChecked = activeList.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        const next = isChecked
                          ? activeList.filter((id) => id !== s.id)
                          : [...activeList, s.id];
                        updateLayer(selectedLayer.id, { sedStructures: next });
                      }}
                      className={`p-1.5 rounded-lg border text-start flex items-center gap-1.5 transition cursor-pointer ${
                        isChecked
                          ? 'bg-black text-white border-black font-bold'
                          : 'bg-white text-[#17251D] border-[#D7E2DA] hover:border-black'
                      }`}
                      title={isFa ? s.descriptionFa || s.nameFa : s.description || s.name}
                    >
                      <svg
                        width="22"
                        height="18"
                        viewBox="0 0 22 18"
                        className="shrink-0 rounded bg-white border border-neutral-300"
                      >
                        <path d={s.svgPath} fill="none" stroke="#0f172a" strokeWidth="1.2" />
                      </svg>
                      <span className="text-[10px] leading-tight truncate">
                        {isFa ? s.nameFa : s.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.description}</label>
              <textarea
                rows={3}
                value={selectedLayer.description || ''}
                onChange={(e) => updateLayer(selectedLayer.id, { description: e.target.value })}
                className="w-full px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-medium text-sm focus:border-[#276749] focus:outline-none"
                placeholder={isFa ? 'یادداشت‌های پتروگرافی و صحرایی...' : 'Field and petrographic notes...'}
              />
            </div>

            {/* Delete with confirmation */}
            <div className="pt-2">
              {confirmDelete ? (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-2">
                  <p className="text-xs text-rose-800 font-bold">{t.confirmDelete}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        deleteLayer(selectedLayer.id);
                        setConfirmDelete(false);
                      }}
                      className="flex-1 min-h-[42px] bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-sm cursor-pointer"
                    >
                      {t.delete}
                    </button>
                    <button
                      onClick={() => setConfirmDelete(false)}
                      className="flex-1 min-h-[42px] bg-[#EAF2ED] text-[#17251D] rounded-lg text-sm font-semibold cursor-pointer"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>
                    {t.delete} ({selectedLayer.name})
                  </span>
                </button>
              )}
            </div>
          </>
        )}

        {/* ================= 2. SAMPLE INSPECTOR ================= */}
        {selectedSample && (
          <>
            {selectedSample.isOutOfBounds && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    {isFa ? 'نمونه خارج از محدوده ارتفاعی ستون است!' : 'Sample is outside column range!'}
                  </p>
                  <p className="text-[11px] text-rose-700 mt-0.5">
                    {selectedSample.validationWarning}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">{t.sampleNumber}</label>
                <input
                  type="text"
                  value={selectedSample.number}
                  onChange={(e) => updateSample(selectedSample.id, { number: e.target.value })}
                  className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-sm ltr-num"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">{t.sampleName}</label>
                <input
                  type="text"
                  value={selectedSample.name}
                  onChange={(e) => updateSample(selectedSample.id, { name: e.target.value })}
                  className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
                />
              </div>
            </div>

            {/* Position Mode: Absolute vs Relative to Layer */}
            <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
              <label className="block text-xs text-[#17251D] font-semibold">
                {isFa ? 'نحوه تعیین موقعیت نمونه:' : 'Sample Positioning Mode:'}
              </label>
              <div className="grid grid-cols-2 gap-1.5 bg-white p-1 rounded-lg border border-[#D7E2DA] text-xs">
                <button
                  type="button"
                  onClick={() => updateSample(selectedSample.id, { positionMode: 'absolute' })}
                  className={`py-1.5 rounded font-semibold cursor-pointer ${
                    (selectedSample.positionMode || 'absolute') === 'absolute'
                      ? 'bg-[#276749] text-white'
                      : 'text-[#46564C] hover:text-[#17251D]'
                  }`}
                >
                  {isFa ? 'ارتفاع مطلق از قاعده' : 'Absolute Elevation'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const currentLayer =
                      activeSection.layers.find((l) => l.id === selectedSample.layerId) ||
                      activeSection.layers[0];
                    const offset = currentLayer
                      ? Math.max(0, Number((selectedSample.elevation - currentLayer.bottomElevation).toFixed(3)))
                      : 0;
                    updateSample(selectedSample.id, {
                      positionMode: 'relative_to_layer',
                      layerId: currentLayer?.id,
                      offsetFromLayerBase: offset
                    });
                  }}
                  className={`py-1.5 rounded font-semibold cursor-pointer ${
                    selectedSample.positionMode === 'relative_to_layer'
                      ? 'bg-[#276749] text-white'
                      : 'text-[#46564C] hover:text-[#17251D]'
                  }`}
                >
                  {isFa ? 'متصل به لایه (نسبی)' : 'Relative to Bed'}
                </button>
              </div>

              {selectedSample.positionMode === 'relative_to_layer' ? (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'لایه مرجع' : 'Target Bed'}
                    </label>
                    <select
                      value={selectedSample.layerId || activeSection.layers[0]?.id || ''}
                      onChange={(e) => updateSample(selectedSample.id, { layerId: e.target.value })}
                      className="w-full min-h-[38px] px-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                    >
                      {activeSection.layers.map((l, idx) => (
                        <option key={l.id} value={l.id}>
                          #{idx + 1} {l.name} ({l.bottomElevation}-{l.topElevation}{activeSection.unit})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? `فاصله از کف لایه (${activeSection.unit})` : `Offset from Base (${activeSection.unit})`}
                    </label>
                    <NumericInput
                      min={0}
                      value={selectedSample.offsetFromLayerBase ?? 0}
                      onChange={(val) =>
                        updateSample(selectedSample.id, {
                          offsetFromLayerBase: Math.max(0, val)
                        })
                      }
                      className="w-full min-h-[38px] px-2.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div className="col-span-2 text-[11px] text-[#276749] font-mono font-bold">
                    {isFa ? 'ارتفاع مطلق محاسبه‌شده:' : 'Calculated Elevation:'}{' '}
                    <strong>
                      {selectedSample.elevation} {activeSection.unit}
                    </strong>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs text-[#17251D] font-semibold mb-1">
                    {t.sampleElev} ({activeSection.unit})
                  </label>
                  <NumericInput
                    value={selectedSample.elevation}
                    onChange={(val) => updateSample(selectedSample.id, { elevation: val })}
                    className="w-full min-h-[40px] px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">{t.symbol}</label>
                <select
                  value={selectedSample.symbol}
                  onChange={(e) => updateSample(selectedSample.id, { symbol: e.target.value as any })}
                  className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-medium"
                >
                  <option value="tick">{isFa ? 'خط تیره کناری (Tick)' : 'Tick Mark (Journal)'}</option>
                  <option value="circle">{isFa ? 'دایره (Circle)' : 'Circle'}</option>
                  <option value="square">{isFa ? 'مربع (Square)' : 'Square'}</option>
                  <option value="triangle">{isFa ? 'مثلث (Triangle)' : 'Triangle'}</option>
                  <option value="diamond">{isFa ? 'لوزی (Diamond)' : 'Diamond'}</option>
                  <option value="star">{isFa ? 'ستاره (Star)' : 'Star'}</option>
                </select>
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">{t.color}</label>
                <input
                  type="color"
                  value={selectedSample.color || '#0f172a'}
                  onChange={(e) => updateSample(selectedSample.id, { color: e.target.value })}
                  className="w-full h-[40px] rounded-xl border border-[#D7E2DA] bg-transparent cursor-pointer"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 p-2.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-xs font-medium">
              <label className="flex items-center gap-2 text-[#17251D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedSample.showLabel !== false}
                  onChange={(e) => updateSample(selectedSample.id, { showLabel: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span>{isFa ? 'نمایش شماره نمونه در ستون' : 'Show sample number label'}</span>
              </label>
              <label className="flex items-center gap-2 text-[#17251D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedSample.showGuideLine !== false}
                  onChange={(e) => updateSample(selectedSample.id, { showGuideLine: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span>{isFa ? 'نمایش خط راهنمای افقی نمونه' : 'Show horizontal guide line'}</span>
              </label>
            </div>

            <div>
              <label className="block text-[#17251D] font-semibold mb-1 text-xs">{t.description}</label>
              <textarea
                rows={2}
                value={selectedSample.description || ''}
                onChange={(e) => updateSample(selectedSample.id, { description: e.target.value })}
                placeholder={isFa ? 'توضیحات مقطع نازک یا فسیل‌های نمونه...' : 'Thin section or paleontological notes...'}
                className="w-full px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-medium"
              />
            </div>

            <button
              onClick={() => deleteSample(selectedSample.id)}
              className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold transition cursor-pointer"
            >
              {t.delete}
            </button>
          </>
        )}

        {/* ================= 3. TAXON INSPECTOR ================= */}
        {selectedTaxon && (
          <>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.scientificName}</label>
              <input
                type="text"
                dir="ltr"
                value={selectedTaxon.scientificName}
                onChange={(e) => updateTaxon(selectedTaxon.id, { scientificName: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-serif italic text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.authorRef}</label>
              <input
                type="text"
                dir="ltr"
                value={selectedTaxon.authorReference || ''}
                onChange={(e) => updateTaxon(selectedTaxon.id, { authorReference: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
              />
            </div>

            {/* Multi-segment Ranges Editor */}
            <div className="space-y-2.5 p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#17251D]">
                  {isFa ? 'بازه‌های حضور (FAD / LAD)' : 'Range Intervals (FAD / LAD)'}
                </span>
                <div className="flex items-center gap-1.5">
                  <select
                    value={selectedTaxon.inputUnit || activeSection.unit}
                    onChange={(e) =>
                      updateTaxon(selectedTaxon.id, { inputUnit: e.target.value as UnitType })
                    }
                    className="px-2 py-1 bg-white border border-indigo-200 rounded-lg text-[11px] font-bold text-indigo-700 cursor-pointer"
                  >
                    <option value="m">{isFa ? 'واحد: متر (m)' : 'Unit: m'}</option>
                    <option value="cm">{isFa ? 'واحد: سانتی‌متر (cm)' : 'Unit: cm'}</option>
                    <option value="mm">{isFa ? 'واحد: میلی‌متر (mm)' : 'Unit: mm'}</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      const lastLad =
                        selectedTaxon.ranges[selectedTaxon.ranges.length - 1]?.lad || 5;
                      updateTaxon(selectedTaxon.id, {
                        ranges: [
                          ...selectedTaxon.ranges,
                          {
                            fad: Number((lastLad + 2).toFixed(2)),
                            lad: Number((lastLad + 6).toFixed(2)),
                            lineStyle: 'solid',
                            intermediateOccurrences: []
                          }
                        ]
                      });
                    }}
                    className="px-2.5 py-1 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{isFa ? 'افزودن بازه جدید' : 'Add Segment'}</span>
                  </button>
                </div>
              </div>

              {selectedTaxon.ranges.map((seg, idx) => {
                const taxUnit: UnitType = selectedTaxon.inputUnit || activeSection.unit;
                const dispFad = convertUnitValue(seg.fad, activeSection.unit, taxUnit);
                const dispLad = convertUnitValue(seg.lad, activeSection.unit, taxUnit);
                return (
                  <div
                    key={idx}
                    className="p-2.5 bg-white rounded-lg border border-[#D7E2DA] space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[#46564C] font-semibold">
                        {isFa ? `بازه #${idx + 1}` : `Segment #${idx + 1}`}
                      </span>
                      {selectedTaxon.ranges.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = selectedTaxon.ranges.filter((_, i) => i !== idx);
                            updateTaxon(selectedTaxon.id, { ranges: next });
                          }}
                          className="text-rose-600 hover:text-rose-800 text-[11px] font-bold cursor-pointer"
                        >
                          {t.delete}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-[10px] text-[#46564C] font-semibold block mb-0.5">
                          FAD ({taxUnit})
                        </label>
                        <NumericInput
                          value={dispFad}
                          onChange={(val) => {
                            const r = [...selectedTaxon.ranges];
                            const conv = convertUnitValue(val, taxUnit, activeSection.unit);
                            r[idx] = { ...r[idx], fad: conv };
                            updateTaxon(selectedTaxon.id, { ranges: r, inputUnit: taxUnit });
                          }}
                          className="w-full px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-[#17251D] font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[#46564C] font-semibold block mb-0.5">
                          LAD ({taxUnit})
                        </label>
                        <NumericInput
                          value={dispLad}
                          onChange={(val) => {
                            const r = [...selectedTaxon.ranges];
                            const conv = convertUnitValue(val, taxUnit, activeSection.unit);
                            r[idx] = { ...r[idx], lad: conv };
                            updateTaxon(selectedTaxon.id, { ranges: r, inputUnit: taxUnit });
                          }}
                          className="w-full px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-[#17251D] font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[#46564C] font-semibold block mb-0.5">
                          {isFa ? 'نوع خط' : 'Style'}
                        </label>
                        <select
                          value={seg.lineStyle || selectedTaxon.lineStyle || 'solid'}
                          onChange={(e) => {
                            const r = [...selectedTaxon.ranges];
                            r[idx] = { ...r[idx], lineStyle: e.target.value as any };
                            updateTaxon(selectedTaxon.id, { ranges: r });
                          }}
                          className="w-full px-1.5 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-[#17251D] font-medium"
                        >
                          <option value="solid">{isFa ? 'پیوسته' : 'Solid'}</option>
                          <option value="dashed">{isFa ? 'خط‌چین' : 'Dashed'}</option>
                          <option value="dotted">{isFa ? 'نقطه‌چین' : 'Dotted'}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'سبک خط پیش‌فرض' : 'Default Line Style'}
                </label>
                <select
                  value={selectedTaxon.lineStyle || 'solid'}
                  onChange={(e) => updateTaxon(selectedTaxon.id, { lineStyle: e.target.value as any })}
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-medium"
                >
                  <option value="solid">{isFa ? 'پیوسته (Solid)' : 'Confirmed (Solid)'}</option>
                  <option value="dashed">{isFa ? 'ناپیوسته / تفسیری (Dashed)' : 'Inferred (Dashed)'}</option>
                  <option value="dotted">{isFa ? 'نقطه‌چین (Dotted)' : 'Questionable (Dotted)'}</option>
                </select>
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">{t.color}</label>
                <input
                  type="color"
                  value={selectedTaxon.color || '#0f172a'}
                  onChange={(e) => updateTaxon(selectedTaxon.id, { color: e.target.value })}
                  className="w-full h-[40px] rounded-xl border border-[#D7E2DA] bg-transparent cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                {isFa ? 'یادداشت زیست‌چینه‌شناسی' : 'Biostratigraphic Note'}
              </label>
              <textarea
                rows={2}
                value={selectedTaxon.notes || selectedTaxon.description || ''}
                onChange={(e) =>
                  updateTaxon(selectedTaxon.id, { notes: e.target.value, description: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-medium"
              />
            </div>

            <button
              onClick={() => deleteTaxon(selectedTaxon.id)}
              className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold transition cursor-pointer"
            >
              {t.delete}
            </button>
          </>
        )}

        {/* ================= 4. BIOZONE INSPECTOR ================= */}
        {selectedBiozone && (
          <>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.biozoneName}</label>
              <input
                type="text"
                value={selectedBiozone.name}
                onChange={(e) => updateBiozone(selectedBiozone.id, { name: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.biozoneType}</label>
              <select
                value={selectedBiozone.type}
                onChange={(e) => updateBiozone(selectedBiozone.id, { type: e.target.value as BiozoneType })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
              >
                <option value="range_zone">{t.rangeZone}</option>
                <option value="interval_zone">{t.intervalZone}</option>
                <option value="assemblage_zone">{t.assemblageZone}</option>
                <option value="lineage_zone">{t.lineageZone}</option>
                <option value="abundance_zone">{t.abundanceZone}</option>
                <option value="barren_zone">
                  {isFa ? 'ناحیه فاقد زون / فسیل (Not zoned / Barren)' : 'Barren / Not zoned'}
                </option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {t.bottomElev} ({activeSection.unit})
                </label>
                <NumericInput
                  value={selectedBiozone.bottomElevation}
                  onChange={(val) => updateBiozone(selectedBiozone.id, { bottomElevation: val })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {t.topElev} ({activeSection.unit})
                </label>
                <NumericInput
                  value={selectedBiozone.topElevation}
                  onChange={(val) => updateBiozone(selectedBiozone.id, { topElevation: val })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'مرجع علمی زون' : 'Author / Reference'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedBiozone.authorReference || ''}
                  onChange={(e) => updateBiozone(selectedBiozone.id, { authorReference: e.target.value })}
                  placeholder="e.g. Woollam & Riding, 1983"
                  className="w-full min-h-[40px] px-3 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'جهت متن در ستون' : 'Label Orientation'}
                </label>
                <select
                  value={selectedBiozone.labelOrientation || 'vertical'}
                  onChange={(e) =>
                    updateBiozone(selectedBiozone.id, { labelOrientation: e.target.value as any })
                  }
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-medium"
                >
                  <option value="vertical">{isFa ? 'عمودی (-90°)' : 'Vertical (-90°)'}</option>
                  <option value="horizontal">{isFa ? 'افقی' : 'Horizontal'}</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => deleteBiozone(selectedBiozone.id)}
              className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold transition cursor-pointer"
            >
              {t.delete}
            </button>
          </>
        )}

        {/* ================= 5. CORRELATION TIE-LINE INSPECTOR ================= */}
        {selectedTie && (
          <>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.lineName}</label>
              <input
                type="text"
                value={selectedTie.name}
                onChange={(e) => updateTieLine(selectedTie.id, { name: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {t.elevA} ({project.unit})
                </label>
                <NumericInput
                  value={selectedTie.elevationA}
                  onChange={(val) => updateTieLine(selectedTie.id, { elevationA: val })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {t.elevB} ({project.unit})
                </label>
                <NumericInput
                  value={selectedTie.elevationB}
                  onChange={(val) => updateTieLine(selectedTie.id, { elevationB: val })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                />
              </div>
            </div>
            <button
              onClick={() => deleteTieLine(selectedTie.id)}
              className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold transition cursor-pointer"
            >
              {t.delete}
            </button>
          </>
        )}

        {/* ================= 5B. CHRONO / ROCK UNIT INSPECTOR (SUBDIVISIBLE INDEPENDENT RECTANGLES) ================= */}
        {selectedChrono && (
          <>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">
                {isFa ? 'متن داخل این مستطیل (انگلیسی / لاتین)' : 'Rectangle Text (English)'}
              </label>
              <input
                type="text"
                dir="ltr"
                value={selectedChrono.nameEn}
                onChange={(e) => updateChronoUnit(selectedChrono.id, { nameEn: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">
                {isFa ? 'نام فارسی (اختیاری)' : 'Persian Name (Optional)'}
              </label>
              <input
                type="text"
                value={selectedChrono.nameFa || ''}
                onChange={(e) => updateChronoUnit(selectedChrono.id, { nameFa: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
              />
            </div>

            {/* SUBDIVIDE THIS RECTANGLE INTO MULTIPLE INDEPENDENT CUSTOM-SIZED BOXES */}
            <div className="p-3.5 bg-zinc-950 text-white rounded-2xl border border-zinc-800 space-y-3 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                  <Scissors className="w-4 h-4 shrink-0" />
                  <span>
                    {isFa
                      ? 'بخش‌بندی این مستطیل به چند مستطیل مستقل'
                      : 'Subdivide into Multiple Independent Boxes'}
                  </span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 font-mono">
                  {selectedChrono.columnHeader || selectedChrono.level}
                </span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                {isFa
                  ? 'می‌توانید این مستطیل (دوران، دوره، اپوچ یا سن) را با یک ضربه به ۲، ۳، ۴ یا چند مستطیل کاملاً مستقل تقسیم کنید و اندازه، ارتفاع و عرض هر کدام را جداگانه تنظیم نمایید:'
                  : 'Split this Era, Period, Epoch, or Age rectangle into 2, 3, 4, or more independent rectangles and customize each box size:'}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[2, 3, 4, 5].map((parts) => (
                  <button
                    key={parts}
                    type="button"
                    onClick={() => {
                      const nextUnits = subdivideChronoRectangle(
                        activeSection.chronoUnits || [],
                        selectedChrono,
                        parts
                      );
                      updateActiveSection({ chronoUnits: nextUnits });
                    }}
                    className="min-h-[38px] px-2 py-1.5 rounded-xl bg-white hover:bg-emerald-500 text-black hover:text-white font-extrabold text-xs flex items-center justify-center gap-1 transition cursor-pointer shadow-2xs"
                  >
                    <Scissors className="w-3 h-3 shrink-0" />
                    <span>{isFa ? `${parts} مستطیل` : `${parts} Boxes`}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  const topE = selectedChrono.topElevation || 10;
                  const defaultH = Math.max(
                    2,
                    Number(((selectedChrono.topElevation - selectedChrono.bottomElevation) * 0.5).toFixed(1))
                  );
                  const newId = `cu_${Date.now()}`;
                  addChronoUnit({
                    id: newId,
                    level: selectedChrono.level,
                    columnHeader: selectedChrono.columnHeader || selectedChrono.level,
                    nameEn: `${selectedChrono.level} Box`,
                    nameFa: `${selectedChrono.level} Box`,
                    bottomElevation: topE,
                    topElevation: Number((topE + defaultH).toFixed(2)),
                    color: '#ffffff',
                    customWidth: selectedChrono.customWidth,
                    textOrientation: selectedChrono.textOrientation || 'vertical'
                  });
                }}
                className="w-full min-h-[38px] py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {isFa
                    ? '+ افزودن یک مستطیل مستقل جدید در بالای این مستطیل'
                    : '+ Add New Independent Box Above This One'}
                </span>
              </button>
            </div>

            {/* Chrono Box & Column Dimensions Card (Independent Height, Independent Width & Column Width) */}
            {(() => {
              const matchingChronoComp = canvasComponents.find(
                (c) =>
                  c.config?.chronoLevel?.toLowerCase() === selectedChrono.level?.toLowerCase() ||
                  ((selectedChrono.level === 'Era' || selectedChrono.level === 'Eon') && c.type === 'era_column') ||
                  (selectedChrono.level === 'Period' && c.type === 'period_column') ||
                  ((selectedChrono.level === 'Series' || selectedChrono.level === 'Epoch') &&
                    c.type === 'series_column') ||
                  ((selectedChrono.level === 'Stage' || selectedChrono.level === 'Age') &&
                    c.type === 'stage_age_column') ||
                  ((selectedChrono.level === 'Formation' ||
                    selectedChrono.level === 'RockUnit' ||
                    selectedChrono.level === 'Member') &&
                    c.type === 'rock_unit_column')
              );
              const currentChronoWidth =
                selectedChrono.customWidth ||
                matchingChronoComp?.width ||
                (selectedChrono.level === 'Period'
                  ? 38
                  : selectedChrono.level === 'Series' || selectedChrono.level === 'Epoch'
                  ? 40
                  : 42);
              const intervalHeight = Math.max(
                0,
                Number((selectedChrono.topElevation - selectedChrono.bottomElevation).toFixed(2))
              );

              // Sibling rectangles in the same column
              const siblingUnits = (activeSection.chronoUnits || [])
                .filter(
                  (u) =>
                    (u.columnHeader || u.level || '').toLowerCase() ===
                    (selectedChrono.columnHeader || selectedChrono.level || '').toLowerCase()
                )
                .sort((a, b) => a.bottomElevation - b.bottomElevation);

              return (
                <div className="p-3 bg-white border-2 border-black/15 rounded-xl space-y-3 shadow-2xs">
                  <span className="block text-xs font-extrabold text-black">
                    {isFa
                      ? 'تنظیم سایز و ابعاد دلخواه این مستطیل مستقل (طول، ارتفاع و عرض)'
                      : 'Custom Size & Dimensions of This Independent Box'}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[#17251D] font-bold mb-1 text-[11px]">
                        {isFa
                          ? `سایز / ارتفاع (${activeSection.unit})`
                          : `Box Height (${activeSection.unit})`}
                      </label>
                      <NumericInput
                        min={0.05}
                        step={0.5}
                        value={intervalHeight}
                        onChange={(val) => {
                          if (val > 0) {
                            const newTop = Number((selectedChrono.bottomElevation + val).toFixed(2));
                            const delta = Number((newTop - selectedChrono.topElevation).toFixed(2));
                            // Update this rectangle and shift subsequent adjacent rectangles smoothly
                            const updatedList = (activeSection.chronoUnits || []).map((u) => {
                              if (u.id === selectedChrono.id) {
                                return { ...u, topElevation: newTop };
                              }
                              const sameCol =
                                (u.columnHeader || u.level || '').toLowerCase() ===
                                (selectedChrono.columnHeader || selectedChrono.level || '').toLowerCase();
                              if (
                                sameCol &&
                                u.bottomElevation >= selectedChrono.topElevation - 0.01 &&
                                delta !== 0
                              ) {
                                return {
                                  ...u,
                                  bottomElevation: Number((u.bottomElevation + delta).toFixed(2)),
                                  topElevation: Number((u.topElevation + delta).toFixed(2))
                                };
                              }
                              return u;
                            });
                            updateActiveSection({ chronoUnits: updatedList });
                          }
                        }}
                        className="w-full min-h-[38px] px-2 py-1 bg-[#F5F8F6] border border-black/30 rounded-lg text-black font-mono font-extrabold text-xs focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[#17251D] font-bold mb-1 text-[11px]">
                        {isFa ? 'عرض این مستطیل (px)' : 'Box Width (px)'}
                      </label>
                      <NumericInput
                        min={20}
                        max={400}
                        step={2}
                        value={currentChronoWidth}
                        onChange={(val) => {
                          if (val >= 20) {
                            updateChronoUnit(selectedChrono.id, { customWidth: val });
                            if (matchingChronoComp) {
                              updateCanvasComponent(matchingChronoComp.id, { width: val });
                            }
                          }
                        }}
                        className="w-full min-h-[38px] px-2 py-1 bg-[#F5F8F6] border border-black/30 rounded-lg text-black font-mono font-extrabold text-xs focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[#17251D] font-bold mb-1 text-[11px]">
                        {isFa ? 'اندازه فونت متن' : 'Font Size (px)'}
                      </label>
                      <NumericInput
                        min={6}
                        max={32}
                        step={0.5}
                        value={selectedChrono.fontSize || 11}
                        onChange={(val) => {
                          if (val >= 6) {
                            updateChronoUnit(selectedChrono.id, { fontSize: val });
                          }
                        }}
                        className="w-full min-h-[38px] px-2 py-1 bg-[#F5F8F6] border border-black/30 rounded-lg text-black font-mono font-extrabold text-xs focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Quick list of all independent rectangles inside this same column */}
                  {siblingUnits.length > 1 && (
                    <div className="pt-2 border-t border-zinc-200 space-y-1.5">
                      <span className="block text-[11px] font-extrabold text-[#276749]">
                        {isFa
                          ? `همه مستطیل‌های مستقل در ستون «${selectedChrono.columnHeader || selectedChrono.level}» (${siblingUnits.length} مستطیل):`
                          : `All Independent Boxes in "${selectedChrono.columnHeader || selectedChrono.level}" (${siblingUnits.length}):`}
                      </span>
                      <div className="space-y-1.5 max-h-56 overflow-y-auto pe-1">
                        {siblingUnits.map((sib, sIdx) => {
                          const isCurr = sib.id === selectedChrono.id;
                          const sibH = Number((sib.topElevation - sib.bottomElevation).toFixed(2));
                          return (
                            <div
                              key={sib.id}
                              onClick={() => selectElement(sib.id, 'chrono')}
                              className={`p-2 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer transition ${
                                isCurr
                                  ? 'bg-black text-white border-black font-bold'
                                  : 'bg-zinc-50 hover:bg-zinc-100 text-black border-zinc-300'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-extrabold ${
                                    isCurr ? 'bg-emerald-500 text-black' : 'bg-zinc-200 text-black'
                                  }`}
                                >
                                  #{sIdx + 1}
                                </span>
                                <span className="truncate font-bold">{sib.nameEn}</span>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0 font-mono text-[11px]">
                                <span>
                                  {sib.bottomElevation}–{sib.topElevation}
                                  {activeSection.unit} ({sibH}
                                  {activeSection.unit})
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {t.bottomElev} ({activeSection.unit})
                </label>
                <NumericInput
                  value={selectedChrono.bottomElevation}
                  onChange={(val) => updateChronoUnit(selectedChrono.id, { bottomElevation: val })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {t.topElev} ({activeSection.unit})
                </label>
                <NumericInput
                  value={selectedChrono.topElevation}
                  onChange={(val) => updateChronoUnit(selectedChrono.id, { topElevation: val })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">
                  {isFa ? 'عنوان سرستون (دوران/دوره/اپوچ/سن)' : 'Column Header'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedChrono.columnHeader || selectedChrono.level}
                  onChange={(e) => updateChronoUnit(selectedChrono.id, { columnHeader: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">{t.color}</label>
                <input
                  type="color"
                  value={selectedChrono.color || '#ffffff'}
                  onChange={(e) => updateChronoUnit(selectedChrono.id, { color: e.target.value })}
                  className="w-full h-[42px] rounded-xl border border-[#D7E2DA] bg-transparent cursor-pointer"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-bold mb-1 text-xs">
                  {isFa ? 'سن نسبی / مطلق' : 'Age / Ma'}
                </label>
                <input
                  type="text"
                  value={selectedChrono.ageRangeMa || ''}
                  onChange={(e) => updateChronoUnit(selectedChrono.id, { ageRangeMa: e.target.value })}
                  placeholder="e.g. 168.2 - 165.3 Ma"
                  className="w-full min-h-[42px] px-2.5 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-bold mb-1 text-xs">
                  {isFa ? 'جهت متن در کادر' : 'Text Orientation'}
                </label>
                <select
                  value={selectedChrono.textOrientation || 'vertical'}
                  onChange={(e) =>
                    updateChronoUnit(selectedChrono.id, { textOrientation: e.target.value as any })
                  }
                  className="w-full min-h-[42px] px-3 py-2 bg-white border-2 border-[#276749] rounded-xl text-[#17251D] font-bold text-sm shadow-xs focus:ring-2 focus:ring-[#276749]/30 focus:outline-none cursor-pointer"
                >
                  <option value="vertical" className="bg-white text-[#17251D] font-bold text-sm py-1">
                    {isFa ? 'عمودی (-90°)' : 'Vertical (-90°)'}
                  </option>
                  <option value="horizontal" className="bg-white text-[#17251D] font-bold text-sm py-1">
                    {isFa ? 'افقی (Horizontal)' : 'Horizontal'}
                  </option>
                </select>
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(selectedChrono.isDashedTop)}
                onChange={(e) => updateChronoUnit(selectedChrono.id, { isDashedTop: e.target.checked })}
                className="w-4 h-4 accent-[#276749] rounded"
              />
              <span>{isFa ? 'مرز بالایی خط‌چین (احتمالی)' : 'Dashed Top Boundary (Uncertain)'}</span>
            </label>
            <button
              onClick={() => deleteChronoUnit(selectedChrono.id)}
              className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold transition cursor-pointer"
            >
              {t.delete}
            </button>
          </>
        )}

        {/* ================= 5C. CANVAS TEXT ANNOTATION INSPECTOR ================= */}
        {selectedAnnotation && (
          <>
            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">
                {isFa ? 'متن نوشته روی بوم (انگلیسی / فارسی)' : 'Canvas Text Content'}
              </label>
              <textarea
                rows={3}
                dir="ltr"
                value={selectedAnnotation.text}
                onChange={(e) => updateAnnotation(selectedAnnotation.id, { text: e.target.value })}
                className="w-full px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-serif font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'اندازه قلم (px)' : 'Font Size (px)'}
                </label>
                <NumericInput
                  min={8}
                  max={64}
                  value={selectedAnnotation.fontSize || 14}
                  onChange={(val) => updateAnnotation(selectedAnnotation.id, { fontSize: val })}
                  className="w-full min-h-[40px] px-3 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'رنگ متن' : 'Text Color'}
                </label>
                <input
                  type="color"
                  value={selectedAnnotation.color || '#0f172a'}
                  onChange={(e) => updateAnnotation(selectedAnnotation.id, { color: e.target.value })}
                  className="w-full h-[40px] rounded-xl border border-[#D7E2DA] bg-transparent cursor-pointer"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'مختصات X' : 'X Coordinate'}
                </label>
                <NumericInput
                  value={selectedAnnotation.x}
                  onChange={(val) => updateAnnotation(selectedAnnotation.id, { x: val })}
                  className="w-full min-h-[40px] px-3 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5 text-xs">
                  {isFa ? 'مختصات Y' : 'Y Coordinate'}
                </label>
                <NumericInput
                  value={selectedAnnotation.y}
                  onChange={(val) => updateAnnotation(selectedAnnotation.id, { y: val })}
                  className="w-full min-h-[40px] px-3 py-1.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-xs font-bold"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => updateAnnotation(selectedAnnotation.id, { bold: !selectedAnnotation.bold })}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                  selectedAnnotation.bold
                    ? 'bg-[#276749] border-[#276749] text-white'
                    : 'bg-[#EAF2ED] border-[#D7E2DA] text-[#17251D]'
                }`}
              >
                Bold
              </button>
              <button
                type="button"
                onClick={() =>
                  updateAnnotation(selectedAnnotation.id, { italic: !selectedAnnotation.italic })
                }
                className={`px-3 py-1.5 rounded-lg text-xs italic font-bold border cursor-pointer ${
                  selectedAnnotation.italic
                    ? 'bg-[#276749] border-[#276749] text-white'
                    : 'bg-[#EAF2ED] border-[#D7E2DA] text-[#17251D]'
                }`}
              >
                Italic
              </button>
              <button
                type="button"
                onClick={() =>
                  updateAnnotation(selectedAnnotation.id, {
                    rotation: selectedAnnotation.rotation === -90 ? 0 : -90
                  })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  selectedAnnotation.rotation === -90
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-[#EAF2ED] border-[#D7E2DA] text-[#17251D]'
                }`}
              >
                {selectedAnnotation.rotation === -90
                  ? isFa
                    ? 'عمودی (-90°)'
                    : 'Vertical (-90°)'
                  : isFa
                  ? 'افقی (0°)'
                  : 'Horizontal (0°)'}
              </button>
            </div>
            <button
              onClick={() => deleteAnnotation(selectedAnnotation.id)}
              className="w-full min-h-[44px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold transition cursor-pointer"
            >
              {t.delete}
            </button>
          </>
        )}

        {/* ================= 5D. MODULAR CANVAS COMPONENT INSPECTOR ================= */}
        {selectedComponent && (
          <div className="space-y-3.5">
            {/* Quick Action Bar: Hide/Show, Reorder, Duplicate */}
            <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#276749]">
                  {isFa ? selectedComponent.titleFa : selectedComponent.title}
                </span>
                <span className="text-[11px] font-mono font-bold text-[#46564C]">
                  {isFa ? `ترتیب: #${selectedComponent.order}` : `Order: #${selectedComponent.order}`}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleCanvasComponentVisibility(selectedComponent.id)}
                  className="py-1.5 px-2 rounded-lg bg-white border border-[#D7E2DA] hover:bg-[#EAF2ED] text-[#17251D] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition"
                >
                  {selectedComponent.visible ? (
                    <>
                      <Eye className="w-3.5 h-3.5 text-[#276749]" />
                      <span>{isFa ? 'فعال' : 'Shown'}</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-[#5F7065]" />
                      <span>{isFa ? 'مخفی' : 'Hidden'}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => reorderCanvasComponent(selectedComponent.id, 'up')}
                  className="py-1.5 px-2 rounded-lg bg-white border border-[#D7E2DA] hover:bg-[#EAF2ED] text-[#17251D] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition"
                  title={isFa ? 'انتقال به چپ در نمودار' : 'Move Left'}
                >
                  <ArrowUp className="w-3.5 h-3.5 text-[#276749]" />
                  <span>{isFa ? 'چپ' : 'Left'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => reorderCanvasComponent(selectedComponent.id, 'down')}
                  className="py-1.5 px-2 rounded-lg bg-white border border-[#D7E2DA] hover:bg-[#EAF2ED] text-[#17251D] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition"
                  title={isFa ? 'انتقال به راست در نمودار' : 'Move Right'}
                >
                  <ArrowDown className="w-3.5 h-3.5 text-[#276749]" />
                  <span>{isFa ? 'راست' : 'Right'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => duplicateCanvasComponent(selectedComponent.id)}
                  className="py-1.5 px-2 rounded-lg bg-white border border-[#D7E2DA] hover:bg-[#EAF2ED] text-[#17251D] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition"
                >
                  <Copy className="w-3.5 h-3.5 text-[#276749]" />
                  <span>{isFa ? 'تکثیر' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Common Visual Properties: Title, Width, Font Size, Colors */}
            <div className="space-y-3 p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                  {isFa ? 'عنوان سرستون / برچسب روی نمودار' : 'Column / Component Title'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedComponent.title}
                  onChange={(e) =>
                    updateCanvasComponent(selectedComponent.id, {
                      title: e.target.value,
                      config: { ...selectedComponent.config, text: e.target.value }
                    })
                  }
                  className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {isFa ? 'عرض (Width)' : 'Width (px)'}
                  </label>
                  <NumericInput
                    min={20}
                    max={600}
                    value={selectedComponent.width}
                    onChange={(val) =>
                      updateCanvasComponent(selectedComponent.id, {
                        width: Math.max(20, val)
                      })
                    }
                    className="w-full min-h-[38px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {isFa ? 'ارتفاع (Height)' : 'Height (px)'}
                  </label>
                  <NumericInput
                    min={20}
                    max={1200}
                    value={selectedComponent.height || 0}
                    onChange={(val) =>
                      updateCanvasComponent(selectedComponent.id, {
                        height: val > 0 ? val : undefined
                      })
                    }
                    placeholder={isFa ? 'خودکار' : 'Auto'}
                    className="w-full min-h-[38px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {isFa ? 'اندازه قلم' : 'Font Size'}
                  </label>
                  <NumericInput
                    min={7}
                    max={36}
                    value={selectedComponent.fontSize || 11}
                    onChange={(val) =>
                      updateCanvasComponent(selectedComponent.id, {
                        fontSize: Math.max(7, val)
                      })
                    }
                    className="w-full min-h-[38px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {isFa ? 'رنگ خطوط و متن' : 'Stroke / Text Color'}
                  </label>
                  <input
                    type="color"
                    value={selectedComponent.strokeColor || '#0f172a'}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, { strokeColor: e.target.value })
                    }
                    className="w-full h-[36px] rounded-lg border border-[#D7E2DA] bg-transparent cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-[#17251D] font-semibold mb-1 text-xs">
                    {isFa ? 'ضخامت خطوط (px)' : 'Stroke Width (px)'}
                  </label>
                  <NumericInput
                    min={0.5}
                    max={6}
                    value={selectedComponent.strokeWidth || 1.3}
                    onChange={(val) =>
                      updateCanvasComponent(selectedComponent.id, {
                        strokeWidth: Math.max(0.5, val)
                      })
                    }
                    className="w-full min-h-[36px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            {/* TYPE-SPECIFIC CONTEXTUAL SETTINGS */}
            {(selectedComponent.type === 'thickness_axis' ||
              selectedComponent.type === 'depth_axis') && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات محور ضخامت / ارتفاع' : 'Thickness / Depth Axis Settings'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'ارتفاع شروع' : 'Start Elevation'}
                    </label>
                    <NumericInput
                      value={selectedComponent.config.minElevation ?? 0}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { minElevation: val }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'ارتفاع پایان (سقف محور)' : 'End Elevation'}
                    </label>
                    <NumericInput
                      min={0.5}
                      value={selectedComponent.config.maxElevation ?? 10}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { maxElevation: Math.max(0.5, val) }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'فاصله خطوط اصلی' : 'Major Step'}
                    </label>
                    <NumericInput
                      min={0.1}
                      value={selectedComponent.config.majorStep ?? project.layout.scaleInterval}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { majorStep: Math.max(0.1, val) }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'تقسیمات فرعی' : 'Subdivisions'}
                    </label>
                    <NumericInput
                      min={1}
                      max={10}
                      value={selectedComponent.config.minorSubdivisions ?? 5}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { minorSubdivisions: Math.max(1, Math.round(val)) }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={selectedComponent.config.showNumbers !== false}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { showNumbers: e.target.checked }
                      })
                    }
                    className="w-4 h-4 accent-[#276749] rounded"
                  />
                  <span>{isFa ? 'نمایش اعداد مدرج روی محور' : 'Show scale numbers'}</span>
                </label>
              </div>
            )}

            {selectedComponent.type === 'lithology_column' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات ستون لیتولوژی' : 'Lithology Column Settings'}
                </h4>
                <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedComponent.config.showBedNumbers !== false}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { showBedNumbers: e.target.checked }
                      })
                    }
                    className="w-4 h-4 accent-[#276749] rounded"
                  />
                  <span>{isFa ? 'نمایش شماره لایه‌ها' : 'Show bed numbers'}</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedComponent.config.showContacts !== false}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { showContacts: e.target.checked }
                      })
                    }
                    className="w-4 h-4 accent-[#276749] rounded"
                  />
                  <span>{isFa ? 'نمایش مرزهای چینه‌ای و ناپیوستگی' : 'Show layer contacts'}</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedComponent.config.showWeathering !== false}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { showWeathering: e.target.checked }
                      })
                    }
                    className="w-4 h-4 accent-[#276749] rounded"
                  />
                  <span>{isFa ? 'نمایش نیمرخ هوازدگی لبه ستون' : 'Show weathering profile'}</span>
                </label>
                <button
                  type="button"
                  onClick={() => addLayer()}
                  className="w-full min-h-[38px] py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isFa ? 'افزودن لایه جدید به ستون لیتولوژی' : 'Add New Bed to Column'}</span>
                </button>
              </div>
            )}

            {(selectedComponent.type === 'era_column' ||
              selectedComponent.type === 'rock_unit_column' ||
              selectedComponent.type === 'period_column' ||
              selectedComponent.type === 'series_column' ||
              selectedComponent.type === 'stage_age_column') && (
              <div className="p-3.5 bg-[#F5F8F6] border-2 border-black/15 rounded-2xl space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-extrabold text-black flex items-center gap-1.5">
                    <Scissors className="w-4 h-4 text-[#276749]" />
                    <span>
                      {isFa
                        ? 'بخش‌بندی ستون (دوران / دوره / اپوچ / سن) به چند مستطیل مستقل'
                        : 'Subdivide Column into Independent Custom-Sized Boxes'}
                    </span>
                  </h4>
                </div>

                {/* Quick Subdivision Bar: Split large rectangle into 1, 2, 3, 4, 5, 6 independent rectangles */}
                <div className="p-3 bg-zinc-950 text-white rounded-xl space-y-2.5">
                  <span className="block text-[11px] font-bold text-emerald-400">
                    {isFa
                      ? 'تبدیل مستطیل بزرگ این ستون به چند مستطیل مستقل (قابل تغییر سایز جداگانه):'
                      : 'Split Large Column Rectangle into Independent Boxes:'}
                  </span>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((count) => {
                      const maxE =
                        activeSection.maxScaleElevation ||
                        (activeSection.layers.length > 0
                          ? Math.max(...activeSection.layers.map((l) => l.topElevation))
                          : 10);
                      const minE = activeSection.baseElevation || 0;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => {
                            const updated = subdivideChronoColumnIntoBoxes(
                              activeSection.chronoUnits || [],
                              selectedComponent,
                              minE,
                              maxE,
                              count
                            );
                            updateActiveSection({ chronoUnits: updated });
                          }}
                          className="min-h-[36px] px-1.5 py-1 rounded-lg bg-white hover:bg-emerald-500 text-black hover:text-white font-extrabold text-xs transition cursor-pointer"
                        >
                          {isFa ? `${count} بخش` : `${count}x`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Direct list of independent rectangles inside this Chrono / Rock Unit column */}
                {(() => {
                  const matchingUnits = getMatchingChronoUnitsForComponent(
                    selectedComponent,
                    activeSection.chronoUnits || []
                  );

                  if (matchingUnits.length === 0) {
                    return (
                      <div>
                        <label className="block text-[11px] text-[#276749] font-bold mb-1">
                          {isFa
                            ? 'متن داخل مستطیل (نام دوران / دوره / اپوچ / سن / سازند)'
                            : 'Text Inside Rectangle (Era / Period / Epoch / Age)'}
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={selectedComponent.config.boxText || ''}
                          onChange={(e) =>
                            updateCanvasComponent(selectedComponent.id, {
                              config: {
                                ...selectedComponent.config,
                                boxText: e.target.value
                              }
                            })
                          }
                          placeholder={isFa ? 'مثلاً Jurassic یا Bajocian...' : 'e.g. Jurassic / Bajocian...'}
                          className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-[#276749]/60 rounded-lg text-[#17251D] font-bold text-xs"
                        />
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-black">
                          {isFa
                            ? `مستطیل‌های مستقل این ستون (${matchingUnits.length} مستطیل):`
                            : `Independent Rectangles (${matchingUnits.length}):`}
                        </span>
                      </div>
                      {matchingUnits.map((cu, idx) => {
                        const boxHeight = Math.max(
                          0,
                          Number((cu.topElevation - cu.bottomElevation).toFixed(2))
                        );
                        const boxWidth = cu.customWidth || selectedComponent.width || 42;
                        return (
                          <div
                            key={cu.id}
                            className="p-3 bg-white border-2 border-zinc-200 hover:border-black/40 rounded-xl space-y-2.5 shadow-2xs transition"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-extrabold text-black flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-md bg-black text-white font-mono text-[10px]">
                                  #{idx + 1}
                                </span>
                                <span>
                                  {isFa ? `مستطیل مستقل #${idx + 1}` : `Independent Box #${idx + 1}`}
                                </span>
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextUnits = subdivideChronoRectangle(
                                      activeSection.chronoUnits || [],
                                      cu,
                                      2
                                    );
                                    updateActiveSection({ chronoUnits: nextUnits });
                                  }}
                                  className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-300 text-[10px] font-extrabold flex items-center gap-1 cursor-pointer transition"
                                  title={
                                    isFa
                                      ? 'تقسیم همین مستطیل به ۲ مستطیل مستقل'
                                      : 'Split this rectangle into 2 independent boxes'
                                  }
                                >
                                  <Scissors className="w-3 h-3" />
                                  <span>{isFa ? 'تقسیم به ۲' : 'Split in 2'}</span>
                                </button>
                                {matchingUnits.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => deleteChronoUnit(cu.id)}
                                    className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white text-[10px] font-bold cursor-pointer transition"
                                  >
                                    {isFa ? 'حذف' : 'Delete'}
                                  </button>
                                )}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-zinc-600 font-bold mb-0.5">
                                {isFa ? 'متن داخل این مستطیل:' : 'Text Inside Box:'}
                              </label>
                              <input
                                type="text"
                                dir="ltr"
                                value={cu.nameEn}
                                onChange={(e) =>
                                  updateChronoUnit(cu.id, {
                                    nameEn: e.target.value,
                                    nameFa: e.target.value
                                  })
                                }
                                placeholder={isFa ? 'متن داخل مستطیل...' : 'Text inside box...'}
                                className="w-full min-h-[38px] px-3 py-1.5 bg-[#F5F8F6] border border-zinc-300 rounded-lg text-black font-bold text-xs focus:border-black focus:outline-none"
                              />
                            </div>

                            {/* Custom Height/Size + Custom Width + Color */}
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <label className="block text-[10px] text-[#276749] font-extrabold mb-0.5">
                                  {isFa
                                    ? `سایز / ارتفاع (${activeSection.unit})`
                                    : `Height (${activeSection.unit})`}
                                </label>
                                <NumericInput
                                  min={0.05}
                                  step={0.5}
                                  value={boxHeight}
                                  onChange={(val) => {
                                    if (val > 0) {
                                      const newTop = Number((cu.bottomElevation + val).toFixed(2));
                                      const delta = Number((newTop - cu.topElevation).toFixed(2));
                                      const matchingIds = new Set(matchingUnits.map((m) => m.id));
                                      const updated = (activeSection.chronoUnits || []).map((u) => {
                                        if (u.id === cu.id) {
                                          return { ...u, topElevation: newTop };
                                        }
                                        if (
                                          matchingIds.has(u.id) &&
                                          u.bottomElevation >= cu.topElevation - 0.01 &&
                                          delta !== 0
                                        ) {
                                          return {
                                            ...u,
                                            bottomElevation: Number((u.bottomElevation + delta).toFixed(2)),
                                            topElevation: Number((u.topElevation + delta).toFixed(2))
                                          };
                                        }
                                        return u;
                                      });
                                      updateActiveSection({ chronoUnits: updated });
                                    }
                                  }}
                                  className="w-full px-2 py-1 bg-emerald-50/70 border border-emerald-400 rounded text-black font-mono text-xs font-extrabold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] text-[#46564C] font-bold mb-0.5">
                                  {isFa ? 'عرض مستطیل (px)' : 'Width (px)'}
                                </label>
                                <NumericInput
                                  min={20}
                                  max={400}
                                  step={2}
                                  value={boxWidth}
                                  onChange={(val) => {
                                    if (val >= 20) {
                                      updateChronoUnit(cu.id, { customWidth: val });
                                    }
                                  }}
                                  className="w-full px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-black font-mono text-xs font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] text-[#46564C] font-bold mb-0.5">
                                  {isFa ? 'رنگ مستطیل' : 'Box Color'}
                                </label>
                                <input
                                  type="color"
                                  value={cu.color || '#ffffff'}
                                  onChange={(e) =>
                                    updateChronoUnit(cu.id, { color: e.target.value })
                                  }
                                  className="w-full h-[28px] rounded border border-[#D7E2DA] bg-transparent cursor-pointer"
                                />
                              </div>
                            </div>

                            {/* Exact Base & Top Elevation + Orientation */}
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">
                                  {isFa ? `کف (${activeSection.unit})` : `Base (${activeSection.unit})`}
                                </label>
                                <NumericInput
                                  value={cu.bottomElevation}
                                  onChange={(val) =>
                                    updateChronoUnit(cu.id, { bottomElevation: val })
                                  }
                                  className="w-full px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-[#17251D] font-mono text-xs font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">
                                  {isFa ? `سقف (${activeSection.unit})` : `Top (${activeSection.unit})`}
                                </label>
                                <NumericInput
                                  value={cu.topElevation}
                                  onChange={(val) =>
                                    updateChronoUnit(cu.id, { topElevation: val })
                                  }
                                  className="w-full px-2 py-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-[#17251D] font-mono text-xs font-bold"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">
                                  {isFa ? 'جهت متن' : 'Orient'}
                                </label>
                                <select
                                  value={cu.textOrientation || selectedComponent.config.textOrientation || 'vertical'}
                                  onChange={(e) =>
                                    updateChronoUnit(cu.id, {
                                      textOrientation: e.target.value as 'vertical' | 'horizontal'
                                    })
                                  }
                                  className="w-full h-[28px] px-1 bg-[#F5F8F6] border border-[#D7E2DA] rounded text-[#17251D] text-[11px] font-bold"
                                >
                                  <option value="vertical">{isFa ? 'عمودی' : 'Vert'}</option>
                                  <option value="horizontal">{isFa ? 'افقی' : 'Horiz'}</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}

                <div>
                  <label className="block text-[11px] text-[#17251D] font-bold mb-1">
                    {isFa ? 'جهت پیش‌فرض متن واحدها در ستون' : 'Default Column Text Orientation'}
                  </label>
                  <select
                    value={selectedComponent.config.textOrientation || 'vertical'}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { textOrientation: e.target.value as any }
                      })
                    }
                    className="w-full min-h-[40px] px-3 bg-white border-2 border-[#276749] rounded-xl text-[#17251D] font-bold text-xs shadow-xs focus:ring-2 focus:ring-[#276749]/30 focus:outline-none cursor-pointer"
                  >
                    <option value="vertical" className="bg-white text-[#17251D] font-bold text-xs py-1">
                      {isFa ? 'عمودی (-90°)' : 'Vertical (-90°)'}
                    </option>
                    <option value="horizontal" className="bg-white text-[#17251D] font-bold text-xs py-1">
                      {isFa ? 'افقی (Horizontal)' : 'Horizontal'}
                    </option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const matching = getMatchingChronoUnitsForComponent(
                      selectedComponent,
                      activeSection.chronoUnits || []
                    );
                    const highestTop =
                      matching.length > 0
                        ? Math.max(...matching.map((u) => u.topElevation))
                        : activeSection.baseElevation || 0;
                    const maxE =
                      activeSection.maxScaleElevation ||
                      (activeSection.layers.length > 0
                        ? Math.max(...activeSection.layers.map((l) => l.topElevation))
                        : 10);
                    const nextBot = matching.length > 0 ? highestTop : 0;
                    const nextTop =
                      nextBot < maxE ? maxE : Number((nextBot + Math.max(4, maxE * 0.25)).toFixed(2));
                    const newCuId = `cu_${Date.now()}`;
                    addChronoUnit({
                      id: newCuId,
                      level:
                        selectedComponent.config.chronoLevel ||
                        (selectedComponent.type === 'era_column'
                          ? 'Era'
                          : selectedComponent.type === 'period_column'
                          ? 'Period'
                          : selectedComponent.type === 'series_column'
                          ? 'Epoch'
                          : selectedComponent.type === 'stage_age_column'
                          ? 'Age'
                          : 'Formation'),
                      columnHeader: selectedComponent.config.chronoHeader || selectedComponent.title,
                      nameEn: `Box #${matching.length + 1}`,
                      nameFa: `Box #${matching.length + 1}`,
                      bottomElevation: nextBot,
                      topElevation: nextTop,
                      color: '#ffffff',
                      textOrientation: selectedComponent.config.textOrientation || 'vertical'
                    });
                  }}
                  className="w-full min-h-[42px] py-2 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {isFa
                      ? '+ افزودن مستطیل مستقل جدید به این ستون'
                      : '+ Add New Independent Box to This Column'}
                  </span>
                </button>
              </div>
            )}

            {selectedComponent.type === 'sample_column' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات ستون نمونه‌ها' : 'Sample Column Settings'}
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    const nextNum = String(activeSection.samples.length + 1);
                    addSample({
                      id: `smp_${Date.now()}`,
                      number: nextNum,
                      name: `S-${nextNum}`,
                      elevation: 1.0,
                      positionMode: 'absolute',
                      type: 'microfossil',
                      symbol: 'tick',
                      color: '#0f172a',
                      showLabel: true
                    });
                  }}
                  className="w-full min-h-[38px] py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isFa ? 'ثبت نمونه جدید در ستون' : 'Add Sample Point'}</span>
                </button>
              </div>
            )}

            {(selectedComponent.type === 'fossil_chart' ||
              selectedComponent.type === 'taxon_labels' ||
              selectedComponent.type === 'species_guide_lines') && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات نمودار فسیلی و نام تاکسون‌ها' : 'Fossil Chart Settings'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'فاصله ستون گونه‌ها (px)' : 'Taxon Column Spacing'}
                    </label>
                    <NumericInput
                      min={14}
                      max={60}
                      value={selectedComponent.config.colWidth ?? 24}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { colWidth: Math.max(14, val) }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'زاویه نام گونه‌ها' : 'Label Angle'}
                    </label>
                    <select
                      value={selectedComponent.config.labelAngle ?? -90}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { labelAngle: Number(e.target.value) as any }
                        })
                      }
                      className="w-full min-h-[34px] px-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                    >
                      <option value={-90}>-90° (Vertical)</option>
                      <option value={-60}>-60° (Angled)</option>
                      <option value={-45}>-45° (Diagonal)</option>
                    </select>
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedComponent.config.showDots !== false}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { showDots: e.target.checked }
                      })
                    }
                    className="w-4 h-4 accent-[#276749] rounded"
                  />
                  <span>{isFa ? 'نمایش نقاط سیاه حضور فسیل' : 'Show occurrence dots'}</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedComponent.config.italicNames !== false}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { italicNames: e.target.checked }
                      })
                    }
                    className="w-4 h-4 accent-[#276749] rounded"
                  />
                  <span>{isFa ? 'فونت ایتالیک علمی (Italic)' : 'Italic scientific names'}</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const newTaxId = `tax_${Date.now()}`;
                    addTaxon({
                      id: newTaxId,
                      scientificName: 'New Taxon sp.',
                      group: 'dinoflagellate',
                      ranges: [{ fad: 1, lad: 6, lineStyle: 'solid', intermediateOccurrences: [] }],
                      lineStyle: 'solid',
                      lineWidth: 1.8,
                      color: '#0f172a',
                      isVisible: true
                    });
                  }}
                  className="w-full min-h-[38px] py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isFa ? 'افزودن تاکسون / گونه جدید' : 'Add New Taxon'}</span>
                </button>
              </div>
            )}

            {selectedComponent.type === 'biozone_column' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات ستون زیست‌زون‌ها' : 'Biozone Column Settings'}
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    addBiozone({
                      id: `bz_${Date.now()}`,
                      name: 'New Biozone',
                      type: 'assemblage_zone',
                      bottomElevation: 0,
                      topElevation: 5,
                      color: '#e2e8f0',
                      labelOrientation: 'vertical'
                    });
                  }}
                  className="w-full min-h-[38px] py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isFa ? 'افزودن زیست‌زون جدید' : 'Add Biozone'}</span>
                </button>
              </div>
            )}

            {selectedComponent.type === 'fad_lad_marker' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات افق FAD / LAD' : 'FAD / LAD Datum Settings'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'نوع افق' : 'Datum Type'}
                    </label>
                    <select
                      value={selectedComponent.config.datumType || 'FAD'}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { datumType: e.target.value as 'FAD' | 'LAD' }
                        })
                      }
                      className="w-full min-h-[36px] px-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                    >
                      <option value="FAD">FAD (First Appearance)</option>
                      <option value="LAD">LAD (Last Appearance)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? `ارتفاع (${activeSection.unit})` : `Elevation (${activeSection.unit})`}
                    </label>
                    <NumericInput
                      value={selectedComponent.config.elevation ?? 4}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { elevation: val }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                    {isFa ? 'نام گونه شاخص' : 'Index Taxon Name'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={selectedComponent.config.taxonName || ''}
                    onChange={(e) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { taxonName: e.target.value }
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] italic font-serif text-xs font-semibold"
                  />
                </div>
              </div>
            )}

            {selectedComponent.type === 'lithology_legend' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات راهنمای لیتولوژی (Legend)' : 'Lithology Legend Settings'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'جایگاه راهنما' : 'Position'}
                    </label>
                    <select
                      value={selectedComponent.config.legendPosition || 'right'}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { legendPosition: e.target.value as 'right' | 'bottom' }
                        })
                      }
                      className="w-full min-h-[36px] px-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                    >
                      <option value="right">{isFa ? 'سمت راست ستون' : 'Right of Chart'}</option>
                      <option value="bottom">{isFa ? 'پایین صفحه' : 'Bottom of Page'}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'عرض نمونه پترن (px)' : 'Swatch Width'}
                    </label>
                    <NumericInput
                      min={24}
                      max={120}
                      value={selectedComponent.config.swatchWidth ?? 54}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { swatchWidth: Math.max(24, val) }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedComponent.type === 'scale_bar' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات مقیاس گرافیکی' : 'Graphic Scale Bar Settings'}
                </h4>
                <div>
                  <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                    {isFa ? `طول مقیاس (${activeSection.unit})` : `Scale Bar Length (${activeSection.unit})`}
                  </label>
                  <NumericInput
                    min={0.5}
                    value={selectedComponent.config.scaleBarMeters ?? 4}
                    onChange={(val) =>
                      updateCanvasComponent(selectedComponent.id, {
                        config: { scaleBarMeters: Math.max(0.5, val) }
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                  />
                </div>
              </div>
            )}

            {selectedComponent.type === 'project_info_box' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'فیلدهای کادر اطلاعات پروژه' : 'Project Info Box Fields'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">Section</label>
                    <input
                      type="text"
                      value={selectedComponent.config.sectionName || ''}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { sectionName: e.target.value }
                        })
                      }
                      className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">Formation</label>
                    <input
                      type="text"
                      value={selectedComponent.config.formationName || ''}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { formationName: e.target.value }
                        })
                      }
                      className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">Locality</label>
                    <input
                      type="text"
                      value={selectedComponent.config.region || ''}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { region: e.target.value }
                        })
                      }
                      className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#46564C] font-semibold mb-0.5">Author</label>
                    <input
                      type="text"
                      value={selectedComponent.config.geologist || ''}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { geologist: e.target.value }
                        })
                      }
                      className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-xs font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedComponent.type === 'highlight_box' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات کادر محدوده‌ای رنگی' : 'Interval Highlight Box Settings'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'ارتفاع قاعده' : 'Bottom Elevation'}
                    </label>
                    <NumericInput
                      value={selectedComponent.config.bottomElevation ?? 2}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { bottomElevation: val }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'ارتفاع سقف' : 'Top Elevation'}
                    </label>
                    <NumericInput
                      value={selectedComponent.config.topElevation ?? 6}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { topElevation: val }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'رنگ پس‌زمینه' : 'Highlight Fill'}
                    </label>
                    <input
                      type="color"
                      value={selectedComponent.fillColor || '#fef08a'}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, { fillColor: e.target.value })
                      }
                      className="w-full h-[36px] rounded-lg border border-[#D7E2DA] bg-transparent cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'برچسب بازه' : 'Interval Label'}
                    </label>
                    <input
                      type="text"
                      value={selectedComponent.config.label || selectedComponent.title}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          title: e.target.value,
                          config: { label: e.target.value }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedComponent.type === 'custom_line_label' && (
              <div className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl space-y-2.5">
                <h4 className="text-xs font-bold text-[#276749]">
                  {isFa ? 'تنظیمات خط و برچسب سفارشی' : 'Custom Line & Label Settings'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'ارتفاع خط' : 'Elevation'}
                    </label>
                    <NumericInput
                      value={selectedComponent.config.elevation ?? 5}
                      onChange={(val) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { elevation: val }
                        })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#46564C] font-semibold mb-1">
                      {isFa ? 'نوع خط' : 'Line Style'}
                    </label>
                    <select
                      value={selectedComponent.config.lineStyle || 'dashed'}
                      onChange={(e) =>
                        updateCanvasComponent(selectedComponent.id, {
                          config: { lineStyle: e.target.value as any }
                        })
                      }
                      className="w-full min-h-[36px] px-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-medium"
                    >
                      <option value="solid">{isFa ? 'پیوسته' : 'Solid'}</option>
                      <option value="dashed">{isFa ? 'خط‌چین' : 'Dashed'}</option>
                      <option value="dotted">{isFa ? 'نقطه‌چین' : 'Dotted'}</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => removeCanvasComponent(selectedComponent.id)}
              className="w-full min-h-[42px] py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 rounded-xl font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>
                {isFa
                  ? 'حذف این جزء از بوم (داده‌های علمی حفظ می‌شوند)'
                  : 'Remove Component from Canvas (Preserves Data)'}
              </span>
            </button>
          </div>
        )}

        {/* ================= 6. SECTION METADATA (Default when nothing selected or section selected) ================= */}
        {(!selectedElementId || selectedType === 'section') && (
          <div className="space-y-4">
            <div className="p-3 bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-xs sm:text-sm text-[#17251D] font-medium leading-relaxed">
              {isFa
                ? 'برای ویرایش هر لایه، نمونه یا فسیل، روی آن در نمودار یا در فهرست لایه‌ها ضربه بزنید. در زیر می‌توانید مشخصات مقطع و نمایش مستطیل سراسری بالای بوم را تنظیم کنید.'
                : 'Tap any bed, sample, or fossil on the chart to inspect its properties, or configure section metadata and the top rectangular banner below.'}
            </div>

            <div>
              <label className="text-[#17251D] font-semibold block mb-1.5">{t.sectionName}</label>
              <input
                type="text"
                value={activeSection.name}
                onChange={(e) => updateActiveSection({ name: e.target.value })}
                className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-semibold text-sm focus:border-[#276749] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.formationName}</label>
              <input
                type="text"
                value={activeSection.formationName || ''}
                onChange={(e) => updateActiveSection({ formationName: e.target.value })}
                className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
                placeholder={isFa ? 'مانند سازند دلیچای / سازند استاندارد' : 'e.g. Dalichai / Standard Formation'}
              />
            </div>

            <div>
              <label className="block text-[#17251D] font-semibold mb-1.5">{t.region}</label>
              <input
                type="text"
                value={activeSection.region || ''}
                onChange={(e) => updateActiveSection({ region: e.target.value })}
                className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
                placeholder={isFa ? 'مانند البرز مرکزی / زاگرس' : 'e.g. Central Alborz / Zagros'}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">{t.geologist}</label>
                <input
                  type="text"
                  value={activeSection.geologist || ''}
                  onChange={(e) => updateActiveSection({ geologist: e.target.value })}
                  className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-[#17251D] font-semibold mb-1.5">{t.unit}</label>
                <select
                  value={activeSection.unit}
                  onChange={(e) => {
                    const u = e.target.value as UnitType;
                    if (convertOnUnitChange) {
                      convertProjectUnit(u);
                    } else {
                      updateActiveSection({ unit: u });
                      updateProject({ ...project, unit: u });
                    }
                  }}
                  className="w-full min-h-[40px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm font-medium"
                >
                  <option value="m">{isFa ? 'متر (m)' : 'Meter (m)'}</option>
                  <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'Centimeter (cm)'}</option>
                  <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'Millimeter (mm)'}</option>
                  <option value="ft">{isFa ? 'فوت (ft)' : 'Feet (ft)'}</option>
                </select>
              </div>
            </div>

            {/* Top Rectangular Section Info Banner Card */}
            <div className="p-3.5 rounded-2xl bg-[#EAF2ED] border-2 border-[#276749]/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#17251D]">
                  {isFa
                    ? 'مستطیل اطلاعات مقطع بالای بوم (Top Section Banner)'
                    : 'Section Info Header Banner at Top of Canvas'}
                </span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#276749] border border-[#276749]/30">
                  100% English
                </span>
              </div>
              <p className="text-[11px] text-[#46564C] leading-relaxed font-medium">
                {isFa
                  ? 'این مستطیل مشخصات مقطع (Section, Formation, Locality, Age, Coordinates, Geologist) را در بالای بوم به زبان استاندارد بین‌المللی (انگلیسی) نمایش می‌دهد و می‌توانید طول و عرض آن را تنظیم کنید.'
                  : 'Displays standard section metadata (Section, Formation, Locality, Age, Coordinates, Geologist) in an international English banner above the log with customizable width and height.'}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateActiveSection({ showHeaderBanner: true })}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeSection.showHeaderBanner
                      ? 'bg-[#276749] text-white shadow-xs'
                      : 'bg-white border border-[#276749] text-[#276749] hover:bg-[#EAF2ED]'
                  }`}
                >
                  {isFa
                    ? 'تأیید و نمایش مستطیل بالای بوم'
                    : 'Confirm & Show Top Banner'}
                </button>
                <button
                  type="button"
                  onClick={() => updateActiveSection({ showHeaderBanner: false })}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    !activeSection.showHeaderBanner
                      ? 'bg-slate-200 text-[#17251D]'
                      : 'bg-rose-600 text-white hover:bg-rose-700 shadow-xs'
                  }`}
                >
                  {isFa ? 'پاک کردن / عدم نمایش' : 'Remove / Hide Top Banner'}
                </button>
              </div>

              {activeSection.showHeaderBanner && (
                <div className="pt-2 border-t border-[#276749]/20 space-y-2.5">
                  <span className="block text-xs font-bold text-[#17251D]">
                    {isFa ? 'تنظیم ابعاد مستطیل بالای بوم (عرض و ارتفاع)' : 'Banner Dimensions (Width & Height)'}
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-bold text-[#17251D]">
                          {isFa ? 'عرض مستطیل (px)' : 'Banner Width (px)'}
                        </label>
                        {activeSection.headerBannerWidth && (
                          <button
                            type="button"
                            onClick={() => updateActiveSection({ headerBannerWidth: undefined })}
                            className="text-[10px] text-[#276749] hover:underline font-bold"
                          >
                            {isFa ? 'خودکار' : 'Auto'}
                          </button>
                        )}
                      </div>
                      <NumericInput
                        min={100}
                        max={2000}
                        step={10}
                        value={activeSection.headerBannerWidth || 0}
                        placeholder={isFa ? 'خودکار (کل عرض بوم)' : 'Auto (Full width)'}
                        onChange={(val) =>
                          updateActiveSection({
                            headerBannerWidth: val > 0 ? val : undefined
                          })
                        }
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#276749]/40 rounded-xl text-[#17251D] font-mono font-bold text-xs focus:border-[#276749] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#17251D] mb-1">
                        {isFa ? 'ارتفاع مستطیل (px)' : 'Banner Height (px)'}
                      </label>
                      <NumericInput
                        min={36}
                        max={300}
                        step={4}
                        value={activeSection.headerBannerHeight || 52}
                        onChange={(val) =>
                          updateActiveSection({
                            headerBannerHeight: Math.max(36, val)
                          })
                        }
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#276749]/40 rounded-xl text-[#17251D] font-mono font-bold text-xs focus:border-[#276749] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs text-[#17251D] font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={convertOnUnitChange}
                onChange={(e) => setConvertOnUnitChange(e.target.checked)}
                className="w-4 h-4 accent-[#276749] rounded"
              />
              <span>
                {isFa
                  ? 'تبدیل خودکار مقادیر ضخامت و ارتفاع هنگام تغییر واحد (m / cm / mm / ft)'
                  : 'Automatically convert thickness & elevation values when switching unit'}
              </span>
            </label>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[#17251D] font-semibold">
                  {isFa ? 'فاصله خطوط مقیاس عمودی' : 'Scale Tick Interval'} ({activeSection.unit})
                </label>
                <span className="font-mono text-[#276749] font-bold ltr-num">
                  {project.layout.scaleInterval} {activeSection.unit}
                </span>
              </div>
              <NumericInput
                min={0.1}
                value={project.layout.scaleInterval}
                onChange={(val) =>
                  updateProject({
                    ...project,
                    layout: {
                      ...project.layout,
                      scaleInterval: Math.max(0.1, val)
                    }
                  })
                }
                className="w-full min-h-[42px] px-3 py-2 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono font-bold text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[#17251D] font-semibold">
                  {isFa ? 'عرض گرافیکی ستون (px)' : 'Column Width (px)'}
                </label>
                <span className="font-mono text-[#276749] font-bold ltr-num">
                  {activeSection.columnWidth} px
                </span>
              </div>
              <input
                type="range"
                min="80"
                max="260"
                step="10"
                value={activeSection.columnWidth}
                onChange={(e) =>
                  updateActiveSection({ columnWidth: parseInt(e.target.value) || 130 })
                }
                className="w-full h-2 accent-[#276749] cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
