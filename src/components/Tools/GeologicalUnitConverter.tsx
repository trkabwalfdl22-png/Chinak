/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Geological & Stratigraphic Unit Converter Toolbox
 * جعبه‌ابزار تخصصی تبدیل واحدهای طول و ضخامت چینه‌شناسی
 * (کیلومتر km ⇄ متر m ⇄ سانتی‌متر cm ⇄ میلی‌متر mm)
 * همراه با اتصال مستقیم به لایه‌ها و تاکسون‌های انتخابی روی بوم و محاسبه ضخامت واقعی چینه بر اساس زاویه شیب
 */

import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { UnitType } from '../../types/stratigraphy';
import {
  ArrowRightLeft,
  Copy,
  Check,
  Calculator,
  Compass,
  Layers,
  Sparkles,
  RotateCcw,
  BookOpen,
  X,
  Bug,
  ChevronDown,
  Info,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export type ExtendedUnit = 'km' | 'm' | 'cm' | 'mm' | 'ft' | 'in';

export interface UnitDefinition {
  id: ExtendedUnit;
  nameFa: string;
  nameEn: string;
  symbol: string;
  metersRatio: number;
}

export const GEOLOGICAL_UNITS: UnitDefinition[] = [
  { id: 'km', nameFa: 'کیلومتر', nameEn: 'Kilometer', symbol: 'km', metersRatio: 1000 },
  { id: 'm', nameFa: 'متر', nameEn: 'Meter', symbol: 'm', metersRatio: 1 },
  { id: 'cm', nameFa: 'سانتی‌متر', nameEn: 'Centimeter', symbol: 'cm', metersRatio: 0.01 },
  { id: 'mm', nameFa: 'میلی‌متر', nameEn: 'Millimeter', symbol: 'mm', metersRatio: 0.001 },
  { id: 'ft', nameFa: 'فوت', nameEn: 'Foot', symbol: 'ft', metersRatio: 0.3048 },
  { id: 'in', nameFa: 'اینچ', nameEn: 'Inch', symbol: 'in', metersRatio: 0.0254 }
];

export function convertExtendedUnit(value: number, from: ExtendedUnit, to: ExtendedUnit): number {
  if (from === to || isNaN(value)) return value;
  const fromDef = GEOLOGICAL_UNITS.find((u) => u.id === from) || GEOLOGICAL_UNITS[1];
  const toDef = GEOLOGICAL_UNITS.find((u) => u.id === to) || GEOLOGICAL_UNITS[1];
  const inMeters = value * fromDef.metersRatio;
  const result = inMeters / toDef.metersRatio;
  // Clean decimal precision: avoid 0.0000000000000002 errors
  if (Math.abs(result) >= 100) return Number(result.toFixed(2));
  if (Math.abs(result) >= 1) return Number(result.toFixed(4));
  return Number(result.toFixed(6));
}

interface GeologicalUnitConverterProps {
  isOpen?: boolean;
  onClose?: () => void;
  isFloating?: boolean;
}

export const GeologicalUnitConverter: React.FC<GeologicalUnitConverterProps> = ({
  isOpen = true,
  onClose,
  isFloating = false
}) => {
  const {
    language,
    project,
    activeSection,
    selectedElementId,
    selectedType,
    updateLayer,
    updateTaxon,
    updateBiozone,
    updateChronoUnit,
    convertProjectUnit
  } = useApp();

  const isFa = language === 'fa';

  // Converter state
  const [inputValue, setInputValue] = useState<number>(10);
  const [fromUnit, setFromUnit] = useState<ExtendedUnit>('m');
  const [toUnit, setToUnit] = useState<ExtendedUnit>('cm');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [appliedFeedback, setAppliedFeedback] = useState<string | null>(null);

  // Active Tab within Converter Toolbox
  const [activeTab, setActiveTab] = useState<'quick' | 'matrix' | 'dip' | 'guide'>('quick');

  // Geological Dip / True Thickness state
  const [apparentThickness, setApparentThickness] = useState<number>(12);
  const [apparentUnit, setApparentUnit] = useState<ExtendedUnit>('m');
  const [dipAngle, setDipAngle] = useState<number>(30); // degrees

  // Selected element detection
  const selectedLayer =
    selectedType === 'layer' ? activeSection?.layers.find((l) => l.id === selectedElementId) : null;
  const selectedTaxon =
    selectedType === 'taxon' ? activeSection?.taxa.find((tx) => tx.id === selectedElementId) : null;
  const selectedBiozone =
    selectedType === 'biozone' ? activeSection?.biozones.find((b) => b.id === selectedElementId) : null;
  const selectedChrono =
    selectedType === 'chrono' ? activeSection?.chronoUnits.find((c) => c.id === selectedElementId) : null;

  // Converted result
  const convertedResult = useMemo(() => {
    return convertExtendedUnit(inputValue, fromUnit, toUnit);
  }, [inputValue, fromUnit, toUnit]);

  // True Stratigraphic Thickness calculation (T = L * sin(theta))
  const trueThickness = useMemo(() => {
    const rad = (Math.max(0, Math.min(90, dipAngle)) * Math.PI) / 180;
    const t = apparentThickness * Math.sin(rad);
    return Number(t.toFixed(4));
  }, [apparentThickness, dipAngle]);

  const handleSwapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleApplyToSelected = () => {
    if (selectedLayer && activeSection) {
      // Convert to layer unit or section unit
      const targetUnit: UnitType = (selectedLayer.inputUnit || activeSection.unit || 'm') as UnitType;
      const targetExtended: ExtendedUnit = targetUnit;
      const finalVal = convertExtendedUnit(inputValue, fromUnit, targetExtended);
      const inSecMeters = convertExtendedUnit(inputValue, fromUnit, (activeSection.unit || 'm') as ExtendedUnit);
      
      updateLayer(selectedLayer.id, {
        thickness: Math.max(0.0001, inSecMeters),
        displayThickness: finalVal,
        inputUnit: targetUnit
      });
      setAppliedFeedback(
        isFa
          ? `ضخامت لایه «${selectedLayer.name}» به ${finalVal} ${targetUnit} تنظیم شد.`
          : `Bed "${selectedLayer.name}" thickness set to ${finalVal} ${targetUnit}.`
      );
      setTimeout(() => setAppliedFeedback(null), 3500);
      return;
    }

    if (selectedTaxon && activeSection) {
      const secUnit = (activeSection.unit || 'm') as ExtendedUnit;
      const inSecUnits = convertExtendedUnit(inputValue, fromUnit, secUnit);
      const curRanges = selectedTaxon.ranges || [];
      const fad = curRanges[0]?.fad ?? 0;
      const updatedRanges = curRanges.map((r) => ({
        ...r,
        lad: Math.max(fad + 0.1, inSecUnits)
      }));
      updateTaxon(selectedTaxon.id, {
        ranges: updatedRanges
      });
      setAppliedFeedback(
        isFa
          ? `مرز بالایی (LAD) تاکسون «${selectedTaxon.scientificName}» به ${inSecUnits} ${activeSection.unit} تنظیم شد.`
          : `Taxon "${selectedTaxon.scientificName}" LAD set to ${inSecUnits} ${activeSection.unit}.`
      );
      setTimeout(() => setAppliedFeedback(null), 3500);
      return;
    }

    if (selectedBiozone) {
      const topE = convertExtendedUnit(inputValue, fromUnit, (activeSection?.unit || 'm') as ExtendedUnit);
      updateBiozone(selectedBiozone.id, {
        topElevation: topE
      });
      setAppliedFeedback(
        isFa
          ? `سقف زیست‌زون «${selectedBiozone.name}» به ${topE} تنظیم شد.`
          : `Biozone "${selectedBiozone.name}" top set to ${topE}.`
      );
      setTimeout(() => setAppliedFeedback(null), 3500);
      return;
    }

    if (selectedChrono) {
      const topE = convertExtendedUnit(inputValue, fromUnit, (activeSection?.unit || 'm') as ExtendedUnit);
      updateChronoUnit(selectedChrono.id, {
        topElevation: topE
      });
      setAppliedFeedback(
        isFa
          ? `سقف واحد زمانی «${selectedChrono.nameEn}» به ${topE} تنظیم شد.`
          : `Chrono unit "${selectedChrono.nameEn}" top set to ${topE}.`
      );
      setTimeout(() => setAppliedFeedback(null), 3500);
      return;
    }

    // Default: convert whole project unit if requested
    if (toUnit === 'm' || toUnit === 'cm' || toUnit === 'mm') {
      convertProjectUnit(toUnit);
      setAppliedFeedback(
        isFa
          ? `واحد سراسری مقطع به «${toUnit}» تبدیل گردید.`
          : `Section scale unit converted to "${toUnit}".`
      );
      setTimeout(() => setAppliedFeedback(null), 3500);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className={`bg-white border border-zinc-200 rounded-2xl shadow-xl overflow-hidden text-black select-none ${
        isFloating
          ? 'w-full max-w-lg md:max-w-xl mx-auto'
          : 'w-full'
      }`}
    >
      {/* Header - Sleek Obsidian Black Gradient */}
      <div className="p-3.5 sm:p-4 bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white flex items-center justify-between gap-2 shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Calculator className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold flex items-center gap-2 text-white">
              <span>{isFa ? 'مبدل تخصصی واحدهای چینه‌شناسی' : 'Stratigraphic Unit Converter'}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/15 text-white font-extrabold hidden sm:inline">
                km ⇄ m ⇄ cm ⇄ mm
              </span>
            </h3>
            <p className="text-[11px] text-zinc-300 hidden xs:block font-medium">
              {isFa
                ? 'تبدیل آنی متر، سانتی‌متر، کیلومتر و میلی‌متر با امکان اعمال مستقیم به لایه و تاکسون'
                : 'Instant 2-way conversion for km, m, cm, mm with direct canvas binding'}
            </p>
          </div>
        </div>

        {onClose && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 flex items-center gap-2 text-white font-extrabold text-xs transition cursor-pointer shadow-xs"
              title={isFa ? 'بازگشت به محیط کار و طراحی' : 'Back to Workspace'}
            >
              <ArrowRight className={`w-4 h-4 shrink-0 ${isFa ? '' : 'rotate-180'}`} />
              <span>{isFa ? 'بازگشت به طراحی' : 'Back to Workspace'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer shrink-0"
              title={isFa ? 'بستن مبدل' : 'Close Converter'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Mode Navigation Tabs */}
      <div className="flex items-center gap-1 p-2 bg-zinc-50 border-b border-zinc-200 overflow-x-auto text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('quick')}
          className={`min-h-[34px] px-3 rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'quick'
              ? 'bg-black text-white shadow-xs font-extrabold'
              : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
          }`}
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>{isFa ? 'مبدل سریع دوطرفه' : '2-Way Converter'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('matrix')}
          className={`min-h-[34px] px-3 rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'matrix'
              ? 'bg-black text-white shadow-xs font-extrabold'
              : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isFa ? 'جدول زنده تمام واحدها' : 'Multi-Unit Live'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('dip')}
          className={`min-h-[34px] px-3 rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'dip'
              ? 'bg-black text-white shadow-xs font-extrabold'
              : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>{isFa ? 'ضخامت واقعی بر اساس شیب' : 'True Thickness (Dip)'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('guide')}
          className={`min-h-[34px] px-3 rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
            activeTab === 'guide'
              ? 'bg-black text-white shadow-xs font-extrabold'
              : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{isFa ? 'راهنما و ضرایب' : 'Cheat Sheet'}</span>
        </button>
      </div>

      {/* Applied Feedback Notification */}
      {appliedFeedback && (
        <div className="mx-4 mt-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{appliedFeedback}</span>
        </div>
      )}

      {/* TAB 1: QUICK TWO-WAY CONVERTER */}
      {activeTab === 'quick' && (
        <div className="p-4 sm:p-5 space-y-4 text-sm">
          {/* Quick Preset Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pb-1">
            <span className="text-[11px] font-bold text-[#46564C] me-1">
              {isFa ? 'تبدیل‌های پرکاربرد:' : 'Presets:'}
            </span>

            {[
              { from: 'm', to: 'cm', label: isFa ? 'متر به سانتی‌متر' : 'm → cm' },
              { from: 'cm', to: 'm', label: isFa ? 'سانتی‌متر به متر' : 'cm → m' },
              { from: 'm', to: 'km', label: isFa ? 'متر به کیلومتر' : 'm → km' },
              { from: 'km', to: 'm', label: isFa ? 'کیلومتر به متر' : 'km → m' },
              { from: 'cm', to: 'mm', label: isFa ? 'سانتی‌متر به میلی‌متر' : 'cm → mm' },
              { from: 'mm', to: 'cm', label: isFa ? 'میلی‌متر به سانتی‌متر' : 'mm → cm' },
              { from: 'km', to: 'cm', label: isFa ? 'کیلومتر به سانتی‌متر' : 'km → cm' }
            ].map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setFromUnit(p.from as ExtendedUnit);
                  setToUnit(p.to as ExtendedUnit);
                }}
                className={`min-h-[28px] px-2.5 py-0.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  fromUnit === p.from && toUnit === p.to
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-800 font-bold'
                    : 'bg-[#F5F8F6] border-[#D7E2DA] hover:bg-[#EAF2ED] text-[#17251D]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Interactive Conversion Row */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center bg-[#F5F8F6] border border-[#D7E2DA] p-3.5 rounded-2xl">
            {/* Input Value & From Unit */}
            <div className="md:col-span-5 space-y-1.5">
              <label className="block text-xs font-bold text-[#46564C]">
                {isFa ? 'مقدار ورودی (از واحد):' : 'From:'}
              </label>
              <div className="flex items-center bg-white border border-[#D7E2DA] rounded-xl overflow-hidden focus-within:border-[#276749] shadow-xs">
                <input
                  type="number"
                  step="any"
                  value={isNaN(inputValue) ? '' : inputValue}
                  onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 text-base font-bold font-mono text-[#17251D] focus:outline-none"
                />
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value as ExtendedUnit)}
                  className="bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] font-bold text-xs px-2.5 py-2 border-s border-[#D7E2DA] focus:outline-none cursor-pointer"
                >
                  {GEOLOGICAL_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {isFa ? `${u.nameFa} (${u.symbol})` : `${u.nameEn} (${u.symbol})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center py-1">
              <button
                type="button"
                onClick={handleSwapUnits}
                className="w-9 h-9 rounded-xl bg-white hover:bg-emerald-50 border border-[#D7E2DA] hover:border-emerald-400 text-[#276749] flex items-center justify-center transition cursor-pointer shadow-xs"
                title={isFa ? 'جابه‌جایی واحدها (معکوس)' : 'Swap units'}
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Converted Result & To Unit */}
            <div className="md:col-span-5 space-y-1.5">
              <label className="block text-xs font-bold text-[#46564C]">
                {isFa ? 'نتیجه تبدیل (به واحد):' : 'To:'}
              </label>
              <div className="flex items-center bg-white border border-emerald-400 rounded-xl overflow-hidden shadow-xs">
                <div className="w-full px-3 py-2 text-base font-extrabold font-mono text-[#276749] truncate select-all">
                  {convertedResult}
                </div>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value as ExtendedUnit)}
                  className="bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] font-bold text-xs px-2.5 py-2 border-s border-[#D7E2DA] focus:outline-none cursor-pointer"
                >
                  {GEOLOGICAL_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {isFa ? `${u.nameFa} (${u.symbol})` : `${u.nameEn} (${u.symbol})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Mathematical Formula Banner */}
          <div className="p-3 bg-white border border-[#D7E2DA] rounded-xl flex items-center justify-between text-xs text-[#46564C]">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-[#276749] shrink-0" />
              <span className="font-mono font-bold text-[#17251D]">
                {inputValue} {fromUnit} = {convertedResult} {toUnit}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(`${convertedResult} ${toUnit}`, 'quick-res')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#276749] font-bold text-xs cursor-pointer border border-[#D7E2DA]"
            >
              {copiedKey === 'quick-res' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isFa ? 'کپی شد' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isFa ? 'کپی نتیجه' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>

          {/* Action Row: Apply Directly to Canvas Element */}
          <div className="pt-2 border-t border-[#D7E2DA] flex flex-wrap items-center justify-between gap-2.5">
            <div className="text-xs text-[#46564C] flex items-center gap-1.5">
              {selectedLayer ? (
                <span className="font-bold text-[#276749] flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  {isFa ? `لایه انتخاب‌شده: «${selectedLayer.name}»` : `Selected bed: "${selectedLayer.name}"`}
                </span>
              ) : selectedTaxon ? (
                <span className="font-bold text-indigo-700 flex items-center gap-1">
                  <Bug className="w-3.5 h-3.5" />
                  {isFa ? `تاکسون انتخاب‌شده: «${selectedTaxon.scientificName}»` : `Selected taxon: "${selectedTaxon.scientificName}"`}
                </span>
              ) : (
                <span>{isFa ? 'هیچ جزئی روی بوم انتخاب نشده است.' : 'No canvas element selected.'}</span>
              )}
            </div>

            <button
              type="button"
              onClick={handleApplyToSelected}
              className="min-h-[36px] px-4 py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {selectedLayer
                  ? isFa
                    ? 'اعمال به عنوان ضخامت لایه انتخابی'
                    : 'Apply as Bed Thickness'
                  : selectedTaxon
                  ? isFa
                    ? 'اعمال به مرز LAD تاکسون'
                    : 'Apply as Taxon LAD'
                  : isFa
                  ? `تبدیل مقیاس ستون به «${toUnit}»`
                  : `Set Column Unit to "${toUnit}"`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: MULTI-UNIT LIVE MATRIX */}
      {activeTab === 'matrix' && (
        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-xs text-[#46564C]">
            {isFa
              ? 'مقدار را در هر یک از جعبه‌های زیر وارد کنید، مقادیر معادل در سایر واحدهای زمین‌شناسی بلافاصله به‌روز می‌شوند:'
              : 'Enter a value in any unit to see the instant live equivalents across all geological scales:'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GEOLOGICAL_UNITS.slice(0, 4).map((unit) => {
              const valInThisUnit = convertExtendedUnit(inputValue, fromUnit, unit.id);
              return (
                <div
                  key={unit.id}
                  className="p-3 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl flex items-center justify-between gap-2 shadow-2xs hover:border-[#276749] transition"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#46564C] block">
                      {isFa ? unit.nameFa : unit.nameEn} ({unit.symbol})
                    </span>
                    <span className="text-base font-extrabold font-mono text-[#276749]">
                      {valInThisUnit}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setFromUnit(unit.id);
                      }}
                      className="px-2 py-1 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-lg text-[10px] font-bold text-[#46564C] cursor-pointer"
                      title={isFa ? 'انتخاب به عنوان مبنا' : 'Set as base'}
                    >
                      {isFa ? 'مبنا' : 'Set'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(`${valInThisUnit} ${unit.symbol}`, `matrix-${unit.id}`)}
                      className="w-8 h-8 rounded-lg bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] flex items-center justify-center cursor-pointer"
                      title={isFa ? 'کپی' : 'Copy'}
                    >
                      {copiedKey === `matrix-${unit.id}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#D7E2DA]">
            {GEOLOGICAL_UNITS.slice(4).map((unit) => {
              const valInThisUnit = convertExtendedUnit(inputValue, fromUnit, unit.id);
              return (
                <div
                  key={unit.id}
                  className="p-2.5 bg-white border border-[#D7E2DA] rounded-xl flex items-center justify-between text-xs"
                >
                  <span className="text-[#46564C] font-semibold">
                    {isFa ? unit.nameFa : unit.nameEn} ({unit.symbol}):
                  </span>
                  <span className="font-mono font-bold text-[#17251D]">{valInThisUnit}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: TRUE STRATIGRAPHIC THICKNESS CALCULATOR (DIP ANGLE) */}
      {activeTab === 'dip' && (
        <div className="p-4 sm:p-5 space-y-4 text-sm">
          <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-amber-900 text-xs space-y-1">
            <span className="font-bold flex items-center gap-1 text-amber-950">
              <Compass className="w-3.5 h-3.5" />
              {isFa ? 'محاسبه ضخامت واقعی چینه بر اساس زاویه شیب (True Thickness Calculation)' : 'True Thickness from Dip Angle'}
            </span>
            <p className="text-[11px] leading-relaxed">
              {isFa
                ? 'در چینه‌شناسی صحرایی و چاه‌پیمایی، ضخامت اندازه‌گیری‌شده در مقطع مایل ضخامت ظاهری است. ضخامت واقعی با رابطه T = L × sin(θ) به دست می‌آید.'
                : 'In field geology, apparent thickness (L) measured across inclined strata is converted to true stratigraphic thickness (T) using T = L × sin(Dip).'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#F5F8F6] p-3.5 rounded-2xl border border-[#D7E2DA]">
            <div>
              <label className="block text-xs font-bold text-[#46564C] mb-1">
                {isFa ? 'ضخامت ظاهری (Apparent Thickness):' : 'Apparent Thickness (L):'}
              </label>
              <div className="flex items-center bg-white border border-[#D7E2DA] rounded-xl overflow-hidden">
                <input
                  type="number"
                  step="any"
                  value={apparentThickness}
                  onChange={(e) => setApparentThickness(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm font-bold font-mono focus:outline-none"
                />
                <select
                  value={apparentUnit}
                  onChange={(e) => setApparentUnit(e.target.value as ExtendedUnit)}
                  className="bg-[#EAF2ED] text-[#276749] font-bold text-xs px-2.5 py-2 border-s border-[#D7E2DA] focus:outline-none cursor-pointer"
                >
                  <option value="m">{isFa ? 'متر' : 'm'}</option>
                  <option value="cm">{isFa ? 'سانتی‌متر' : 'cm'}</option>
                  <option value="mm">{isFa ? 'میلی‌متر' : 'mm'}</option>
                  <option value="ft">{isFa ? 'فوت' : 'ft'}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#46564C] mb-1">
                {isFa ? 'زاویه شیب لایه (Dip Angle °):' : 'Dip Angle (0° to 90°):'}
              </label>
              <div className="flex items-center bg-white border border-[#D7E2DA] rounded-xl overflow-hidden px-3 py-2">
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={dipAngle}
                  onChange={(e) => setDipAngle(Math.max(0, Math.min(90, parseFloat(e.target.value) || 0)))}
                  className="w-full text-sm font-bold font-mono focus:outline-none"
                />
                <span className="text-xs font-bold text-[#276749]">درجه (°)</span>
              </div>
            </div>
          </div>

          {/* Computed True Thickness Result */}
          <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-emerald-900 block">
                {isFa ? 'ضخامت واقعی چینه (True Thickness):' : 'True Stratigraphic Thickness:'}
              </span>
              <span className="text-xl font-extrabold font-mono text-[#276749]">
                {trueThickness} {apparentUnit}
              </span>
            </div>

            {selectedLayer && (
              <button
                type="button"
                onClick={() => {
                  const secUnit = (activeSection?.unit || 'm') as ExtendedUnit;
                  const inSecUnits = convertExtendedUnit(trueThickness, apparentUnit, secUnit);
                  updateLayer(selectedLayer.id, {
                    thickness: inSecUnits,
                    displayThickness: trueThickness,
                    inputUnit: apparentUnit as UnitType
                  });
                  setAppliedFeedback(
                    isFa
                      ? `ضخامت واقعی (${trueThickness} ${apparentUnit}) به لایه «${selectedLayer.name}» اعمال شد.`
                      : `True thickness (${trueThickness} ${apparentUnit}) applied to "${selectedLayer.name}".`
                  );
                  setTimeout(() => setAppliedFeedback(null), 3500);
                }}
                className="px-3.5 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isFa ? 'اعمال ضخامت واقعی به لایه انتخابی' : 'Apply to Bed'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: GEOLOGICAL CHEAT SHEET & REFERENCE */}
      {activeTab === 'guide' && (
        <div className="p-4 sm:p-5 space-y-3.5 text-xs text-[#46564C]">
          <h4 className="font-extrabold text-[#17251D] text-sm">
            {isFa ? 'جدول روابط و ضرایب تبدیل واحدهای چینه‌شناسی' : 'Stratigraphic Unit Conversion Factors'}
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="bg-[#EAF2ED] text-[#276749] font-bold">
                  <th className="p-2 border border-[#D7E2DA]">{isFa ? 'تبدیل' : 'Conversion'}</th>
                  <th className="p-2 border border-[#D7E2DA]">{isFa ? 'فرمول و ضریب ریاضی' : 'Mathematical Formula'}</th>
                  <th className="p-2 border border-[#D7E2DA]">{isFa ? 'مثال' : 'Example'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E2DA]">
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">متر به سانتی‌متر (m → cm)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار × ۱۰۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">2.5 m = 250 cm</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">سانتی‌متر به متر (cm → m)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار ÷ ۱۰۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">250 cm = 2.5 m</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">متر به کیلومتر (m → km)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار ÷ ۱۰۰۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">1500 m = 1.5 km</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">کیلومتر به متر (km → m)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار × ۱۰۰۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">1.2 km = 1200 m</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">سانتی‌متر به میلی‌متر (cm → mm)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار × ۱۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">15 cm = 150 mm</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">میلی‌متر به سانتی‌متر (mm → cm)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار ÷ ۱۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">150 mm = 15 cm</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold border border-[#D7E2DA]">کیلومتر به سانتی‌متر (km → cm)</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">مقدار × ۱۰۰,۰۰۰</td>
                  <td className="p-2 font-mono border border-[#D7E2DA]">0.5 km = 50,000 cm</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bottom Return Bar with Back to Design Button */}
      {onClose && (
        <div className="p-3 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between gap-2">
          <span className="text-xs text-zinc-600 flex items-center gap-1.5 font-bold">
            <span>{isFa ? 'اتمام کار با مبدل؟ بازگشت به ویرایش و طراحی چینه' : 'Done converting? Return to stratigraphic canvas'}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[34px] px-4 py-1.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-2 transition cursor-pointer shadow-xs shrink-0"
          >
            <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isFa ? '' : 'rotate-180'}`} />
            <span>{isFa ? 'بازگشت به طراحی' : 'Back to Workspace'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
