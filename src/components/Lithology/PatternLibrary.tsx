/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Geological Lithology Pattern Library & Custom Photo Layer Studio
 * Supports all 21 standard patterns + uploading custom photos/textures for custom lithology layers + 1-click adding any layer onto the canvas
 */

import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_LITHOLOGY_PATTERNS } from '../../constants/defaultPatterns';
import { getPatternSubgroup, SUBGROUP_LABELS } from '../../constants/patternNormalizer';
import { LithologyPattern, LithologySubgroup } from '../../types/stratigraphy';
import { Grid, Plus, Sparkles, Edit3, Image as ImageIcon, Layers, Trash2, CheckCircle2 } from 'lucide-react';

export const PatternLibrary: React.FC = () => {
  const { project, addCustomPattern, addLayer, setActiveTab, t, language } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubgroup, setSelectedSubgroup] = useState<LithologySubgroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Custom / Edit pattern modal state
  const [showCreator, setShowCreator] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [customNameEn, setCustomNameEn] = useState('');
  const [customNameFa, setCustomNameFa] = useState('');
  const [customCategory, setCustomCategory] =
    useState<LithologyPattern['category']>('sedimentary_carbonate');
  const [customWidth, setCustomWidth] = useState(80);
  const [customHeight, setCustomHeight] = useState(60);
  const [customSvg, setCustomSvg] = useState(
    '<line x1="0" y1="0" x2="20" y2="20" stroke="#000" stroke-width="1"/>'
  );
  const [customImageUrl, setCustomImageUrl] = useState<string>('');
  const [customBg, setCustomBg] = useState('#ffffff');
  const [customStroke, setCustomStroke] = useState('#17251d');
  const [customDesc, setCustomDesc] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const isFa = language === 'fa';

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Merge default patterns with custom overrides by ID
  const patternMap = new Map<string, LithologyPattern>();
  DEFAULT_LITHOLOGY_PATTERNS.forEach((p) => patternMap.set(p.id, p));
  (project.customPatterns || []).forEach((p) => patternMap.set(p.id, p));
  const allPatterns = Array.from(patternMap.values());

  const filteredPatterns = allPatterns.filter((pat) => {
    const matchesCat = selectedCategory === 'all' || pat.category === selectedCategory;
    const patSubgroup = pat.isCustom ? 'custom' : getPatternSubgroup(pat);
    const matchesSubgroup = selectedSubgroup === 'all' || patSubgroup === selectedSubgroup;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      pat.nameEn.toLowerCase().includes(q) ||
      pat.nameFa.toLowerCase().includes(q) ||
      pat.id.toLowerCase().includes(q) ||
      (pat.description || '').toLowerCase().includes(q) ||
      (pat.descriptionFa || '').toLowerCase().includes(q) ||
      (pat.subgroupFa || '').toLowerCase().includes(q) ||
      (pat.synonyms || []).some((syn) => syn.toLowerCase().includes(q));
    return matchesCat && matchesSubgroup && matchesSearch;
  });

  const handleStartCreate = (openPhotoPicker = false) => {
    setEditingId(null);
    setCustomNameEn('');
    setCustomNameFa('');
    setCustomCategory('sedimentary_carbonate');
    setCustomWidth(90);
    setCustomHeight(60);
    setCustomSvg('<line x1="0" y1="0" x2="20" y2="20" stroke="#000" stroke-width="1"/>');
    setCustomImageUrl('');
    setCustomBg('#ffffff');
    setCustomStroke('#17251d');
    setCustomDesc('');
    setShowCreator(true);
    if (openPhotoPicker) {
      window.setTimeout(() => photoInputRef.current?.click(), 120);
    }
  };

  const handleStartEdit = (pat: LithologyPattern) => {
    setEditingId(pat.id);
    setCustomNameEn(pat.nameEn);
    setCustomNameFa(pat.nameFa);
    setCustomCategory(pat.category);
    setCustomWidth(pat.width);
    setCustomHeight(pat.height);
    setCustomSvg(pat.svgPatternDef);
    setCustomImageUrl(pat.imageUrl || '');
    setCustomBg(pat.defaultBgColor);
    setCustomStroke(pat.defaultStrokeColor);
    setCustomDesc(pat.description || '');
    setShowCreator(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImageUrl(reader.result);
        const baseName = file.name.replace(/\.[^/.]+$/, '');
        if (!customNameEn.trim()) setCustomNameEn(baseName);
        if (!customNameFa.trim()) setCustomNameFa(`لایه اختصاصی (${baseName})`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const buildPatternObject = (): LithologyPattern | null => {
    const finalEn = customNameEn.trim() || customNameFa.trim();
    if (!finalEn) return null;
    return {
      id: editingId || `custom_${Date.now()}`,
      nameEn: finalEn,
      nameFa: customNameFa.trim() || finalEn,
      category: customCategory,
      width: Math.max(12, customWidth || 80),
      height: Math.max(12, customHeight || 60),
      defaultBgColor: customBg,
      defaultStrokeColor: customStroke,
      defaultStrokeWidth: 1,
      svgPatternDef: customSvg,
      imageUrl: customImageUrl || undefined,
      description:
        customDesc.trim() ||
        (customImageUrl
          ? isFa
            ? 'لایه اختصاصی ساخته‌شده با تصویر کاربر'
            : 'Custom photo-textured lithology layer'
          : undefined),
      isCustom: true
    };
  };

  const handleSaveCustomPattern = (alsoAddToCanvas = false) => {
    const newPat = buildPatternObject();
    if (!newPat) return;
    addCustomPattern(newPat);
    setShowCreator(false);
    setEditingId(null);

    if (alsoAddToCanvas) {
      addLayer({
        name: newPat.nameEn,
        lithologyId: newPat.id,
        color: newPat.defaultBgColor,
        thickness: 2.5,
        description: newPat.nameFa
      });
      setActiveTab('editor');
    } else {
      triggerToast(
        isFa
          ? `الگوی «${newPat.nameFa}» در کتابخانه لیتولوژی ذخیره شد و در لجند و بوم قابل استفاده است.`
          : `Pattern "${newPat.nameEn}" saved to Lithology Library.`
      );
    }
  };

  const handleAddPatternLayerToCanvas = (pat: LithologyPattern) => {
    addLayer({
      name: pat.nameEn,
      lithologyId: pat.id,
      color: pat.defaultBgColor,
      thickness: 2.5,
      description: pat.nameFa
    });
    setActiveTab('editor');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F8F6] p-4 sm:p-6 pb-24 md:pb-8 text-[#17251D]">
      <div className="max-w-6xl mx-auto w-full space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D7E2DA]">
          <div>
            <h1 className="text-xl font-bold text-[#17251D] flex items-center gap-2">
              <Grid className="w-6 h-6 text-[#276749]" />
              <span>
                {t.navLithology} ({allPatterns.length})
              </span>
            </h1>
            <p className="text-xs text-[#46564C] mt-1">
              {isFa
                ? 'کتابخانه الگوهای لیتولوژی استاندارد + ساخت لایه اختصاصی با بارگذاری عکس دلخواه و افزودن مستقیم به بوم'
                : 'Standard FGDC/USGS Lithology Library + Custom Photo Layer Creator & 1-Click Add to Canvas'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleStartCreate(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
              <span>
                {isFa ? '+ ساخت لایه اختصاصی با عکس' : '+ Create Custom Layer with Photo'}
              </span>
            </button>

            <button
              onClick={() => handleStartCreate(false)}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] border border-[#276749]/30 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isFa ? '+ طراحی پترن برداری جدید' : '+ Create Vector Pattern'}</span>
            </button>
          </div>
        </div>

        {toastMsg && (
          <div className="p-3 rounded-xl bg-[#EAF2ED] border border-[#276749]/40 text-[#276749] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-[#276749] shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Custom / Edit Pattern & Photo Layer Creator Drawer */}
        {showCreator && (
          <div className="p-5 bg-white rounded-2xl border border-[#276749]/50 space-y-4 shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#276749] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>
                  {editingId
                    ? isFa
                      ? `ویرایش لایه / الگوی سنگ‌شناسی (${customNameEn})`
                      : `Edit Lithology Layer / Pattern (${customNameEn})`
                    : isFa
                    ? 'ساخت لایه اختصاصی جدید (با عکس دلخواه یا پترن برداری)'
                    : 'Create Custom Lithology Layer (with Custom Photo or Vector SVG)'}
                </span>
              </h3>
            </div>

            {/* Photo Upload Box */}
            <div className="p-4 rounded-xl bg-[#F5F8F6] border border-[#D7E2DA] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#17251D] flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-[#276749]" />
                  <span>
                    {isFa
                      ? 'بارگذاری عکس برای لایه اختصاصی (اختیاری - مثلاً عکس مقطع نازک، رخنمون سنگی یا بافت رسوبی)'
                      : 'Upload Photo for Custom Lithology Layer (Optional)'}
                  </span>
                </div>
                <p className="text-[11px] text-[#5F7065]">
                  {isFa
                    ? 'با انتخاب عکس، این تصویر به‌عنوان بافت لیتولوژی لایه در ستون چینه‌شناسی و لجند پایین نقشه نمایش داده می‌شود.'
                    : 'Uploaded image will tile cleanly inside the stratigraphic layer and appear in the bottom Legend.'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="px-3.5 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>
                    {customImageUrl
                      ? isFa
                        ? 'تغییر عکس انتخاب‌شده'
                        : 'Change Photo'
                      : isFa
                      ? 'انتخاب عکس از دستگاه'
                      : 'Upload Photo'}
                  </span>
                </button>
                {customImageUrl && (
                  <button
                    type="button"
                    onClick={() => setCustomImageUrl('')}
                    className="px-2.5 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isFa ? 'حذف عکس' : 'Remove'}</span>
                  </button>
                )}
              </div>
            </div>

            {customImageUrl && (
              <div className="flex items-center gap-4 p-3 rounded-xl bg-[#EAF2ED] border border-[#276749]/30">
                <img
                  src={customImageUrl}
                  alt="Custom Lithology Preview"
                  className="w-24 h-16 object-cover rounded-lg border border-[#276749]/50"
                />
                <div className="text-xs text-[#17251D] font-semibold">
                  {isFa
                    ? '✓ عکس لایه اختصاصی بارگذاری شد. اکنون نام لایه را وارد کرده و روی «ذخیره و افزودن مستقیم به بوم» کلیک کنید.'
                    : '✓ Custom layer photo loaded. Enter a name and click "Save & Add to Canvas".'}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="text-[#17251D] font-semibold block mb-1">
                  {isFa ? 'نام انگلیسی لایه / سازند (برای لجند انگلیسی)' : 'Layer / Pattern English Name'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="e.g. Oolitic Limestone / Custom Facies"
                  value={customNameEn}
                  onChange={(e) => setCustomNameEn(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D]"
                />
              </div>

              <div>
                <label className="text-[#17251D] font-semibold block mb-1">
                  {isFa ? 'نام فارسی لایه (برای لجند فارسی)' : 'Persian Name'}
                </label>
                <input
                  type="text"
                  placeholder="مانند آهک ائولیتی / رخساره اختصاصی"
                  value={customNameFa}
                  onChange={(e) => setCustomNameFa(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D]"
                />
              </div>

              <div>
                <label className="text-[#17251D] font-semibold block mb-1">
                  {isFa ? 'گروه سنگ‌شناسی' : 'Rock Category'}
                </label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D]"
                >
                  <option value="sedimentary_carbonate">{isFa ? 'رسوبی کربناته' : 'Carbonate'}</option>
                  <option value="sedimentary_clastic">{isFa ? 'رسوبی آواری' : 'Clastic'}</option>
                  <option value="sedimentary_chemical">{isFa ? 'شیمیایی / تبخیری' : 'Chemical / Evaporite'}</option>
                  <option value="igneous">{isFa ? 'آذرین / آتشفشانی' : 'Igneous / Volcanic'}</option>
                  <option value="metamorphic">{isFa ? 'دگرگونی' : 'Metamorphic'}</option>
                  <option value="other">{isFa ? 'سایر / اختصاصی' : 'Other / Custom'}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="text-[#46564C] block mb-1 font-medium">
                  {isFa
                    ? 'کدهای برداری SVG (در صورت عدم استفاده از عکس)'
                    : 'SVG Elements (<circle>, <line>, <path>)'}
                </label>
                <textarea
                  rows={3}
                  dir="ltr"
                  value={customSvg}
                  onChange={(e) => setCustomSvg(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-start">
                <div>
                  <label className="text-[#46564C] block mb-1">{isFa ? 'پس‌زمینه' : 'Fill Bg'}</label>
                  <input
                    type="color"
                    value={customBg}
                    onChange={(e) => setCustomBg(e.target.value)}
                    className="w-10 h-10 rounded border border-[#D7E2DA] bg-transparent cursor-pointer p-0.5"
                  />
                </div>
                <div>
                  <label className="text-[#46564C] block mb-1">{isFa ? 'رنگ خطوط' : 'Stroke'}</label>
                  <input
                    type="color"
                    value={customStroke}
                    onChange={(e) => setCustomStroke(e.target.value)}
                    className="w-10 h-10 rounded border border-[#D7E2DA] bg-transparent cursor-pointer p-0.5"
                  />
                </div>
                <div>
                  <label className="text-[#46564C] block mb-1">{isFa ? 'عرض کاشی (px)' : 'Tile W'}</label>
                  <input
                    type="number"
                    min="12"
                    max="240"
                    value={customWidth}
                    onChange={(e) => setCustomWidth(parseInt(e.target.value) || 80)}
                    className="w-full px-2 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono ltr-num"
                  />
                </div>
                <div>
                  <label className="text-[#46564C] block mb-1">{isFa ? 'ارتفاع کاشی (px)' : 'Tile H'}</label>
                  <input
                    type="number"
                    min="12"
                    max="240"
                    value={customHeight}
                    onChange={(e) => setCustomHeight(parseInt(e.target.value) || 60)}
                    className="w-full px-2 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono ltr-num"
                  />
                </div>
                <div className="col-span-2 sm:col-span-4">
                  <label className="text-[#46564C] block mb-1">{t.description}</label>
                  <input
                    type="text"
                    value={customDesc}
                    onChange={(e) => setCustomDesc(e.target.value)}
                    placeholder={isFa ? 'توضیح علمی لایه یا پترن...' : 'Scientific layer description...'}
                    className="w-full px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setShowCreator(false);
                  setEditingId(null);
                }}
                className="px-4 py-2 text-xs text-[#5F7065] hover:text-[#17251D] cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                onClick={() => handleSaveCustomPattern(false)}
                disabled={!customNameEn.trim() && !customNameFa.trim()}
                className="px-4 py-2 bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] border border-[#276749]/30 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-40"
              >
                {isFa ? 'ذخیره در کتابخانه' : 'Save to Library'}
              </button>
              <button
                onClick={() => handleSaveCustomPattern(true)}
                disabled={!customNameEn.trim() && !customNameFa.trim()}
                className="px-4 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 shadow-xs"
              >
                <Layers className="w-4 h-4" />
                <span>
                  {isFa
                    ? 'ذخیره و افزودن مستقیم این لایه به بوم'
                    : 'Save & Add Layer to Canvas'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white p-3.5 rounded-xl border border-neutral-300 text-xs shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: isFa ? `همه (${allPatterns.length})` : `All (${allPatterns.length})` },
                { id: 'sedimentary_clastic', label: isFa ? 'رسوبی آواری و سست' : 'Clastic & Unconsolidated' },
                { id: 'sedimentary_carbonate', label: isFa ? 'کربناته‌ها' : 'Carbonates' },
                { id: 'sedimentary_chemical', label: isFa ? 'تبخیری و شیمیایی' : 'Evaporite & Chemical' },
                { id: 'igneous', label: isFa ? 'آذرین و آتشفشانی' : 'Igneous & Volcanic' },
                { id: 'metamorphic', label: isFa ? 'دگرگونی' : 'Metamorphic' },
                { id: 'other', label: isFa ? 'اختصاصی' : 'Custom' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedSubgroup('all');
                  }}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer font-bold ${
                    selectedCategory === cat.id && selectedSubgroup === 'all'
                      ? 'bg-black text-white'
                      : 'text-neutral-700 hover:text-black hover:bg-neutral-100 border border-neutral-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              placeholder={
                isFa
                  ? 'جستجوی نام فارسی، انگلیسی یا مترادف (مثلاً کوارتز آرنایت، پکستون، بازالت...)'
                  : 'Search rock name or synonym (e.g. Quartz Arenite, Packstone, Basalt...)'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-lg text-black placeholder-neutral-500 font-medium focus:outline-none focus:border-black"
            />
          </div>

          {/* 9 Geological Subgroup Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-200">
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
              const count =
                sg === 'all'
                  ? allPatterns.length
                  : allPatterns.filter((p) => getPatternSubgroup(p) === sg).length;
              return (
                <button
                  key={sg}
                  type="button"
                  onClick={() => {
                    setSelectedSubgroup(sg);
                    setSelectedCategory('all');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    selectedSubgroup === sg
                      ? 'bg-neutral-900 text-white shadow-2xs'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-black'
                  }`}
                >
                  {isFa ? SUBGROUP_LABELS[sg].fa : SUBGROUP_LABELS[sg].en} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Patterns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPatterns.map((pat) => (
            <div
              key={pat.id}
              className="bg-white rounded-2xl border border-[#D7E2DA] overflow-hidden hover:border-[#276749] transition flex flex-col group shadow-xs"
            >
              {/* Pattern / Photo Canvas Preview */}
              <div
                className="h-28 w-full border-b border-[#D7E2DA] flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: pat.defaultBgColor || '#ffffff' }}
              >
                {pat.imageUrl ? (
                  <div
                    className="w-full h-full bg-repeat bg-center"
                    style={{
                      backgroundImage: `url(${pat.imageUrl})`,
                      backgroundSize: `${pat.width}px ${pat.height}px`
                    }}
                  />
                ) : (
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern
                        id={`preview-pat-${pat.id}`}
                        width={pat.width}
                        height={pat.height}
                        patternUnits="userSpaceOnUse"
                      >
                        <g
                          dangerouslySetInnerHTML={{
                            __html: pat.svgPatternDef
                              .replace(/var\(--pat-bg,\s*[^)]+\)/g, pat.defaultBgColor || '#ffffff')
                              .replace(
                                /var\(--pat-stroke,\s*[^)]+\)/g,
                                pat.defaultStrokeColor || '#17251d'
                              )
                          }}
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#preview-pat-${pat.id})`} />
                  </svg>
                )}

                {pat.imageUrl && (
                  <span className="absolute top-2 end-2 px-2 py-0.5 rounded-md bg-[#276749] text-white text-[10px] font-bold">
                    {isFa ? 'دارای عکس اختصاصی' : 'Photo Layer'}
                  </span>
                )}
              </div>

              {/* Pattern Info & 1-Click Add to Canvas */}
              <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-black">{pat.nameEn}</h3>
                    <button
                      onClick={() => handleStartEdit(pat)}
                      className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-black transition cursor-pointer shrink-0 border border-neutral-300"
                      title={isFa ? 'ویرایش لایه / بارگذاری عکس' : 'Edit Pattern / Upload Photo'}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-neutral-900 font-bold mt-0.5">{pat.nameFa}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded bg-neutral-100 border border-neutral-300 text-[10px] font-semibold text-neutral-700">
                    {pat.subgroupFa ||
                      (isFa
                        ? SUBGROUP_LABELS[getPatternSubgroup(pat)].fa
                        : SUBGROUP_LABELS[getPatternSubgroup(pat)].en)}
                  </span>
                  <p className="text-[11px] text-neutral-600 mt-1.5 line-clamp-2">
                    {isFa && pat.descriptionFa ? pat.descriptionFa : pat.description}
                  </p>
                  {pat.synonyms && pat.synonyms.length > 0 && (
                    <p className="text-[10px] text-neutral-500 mt-1 truncate">
                      {isFa ? 'مترادف: ' : 'Syn: '}
                      {pat.synonyms.join('، ')}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-neutral-200 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddPatternLayerToCanvas(pat)}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isFa ? 'افزودن این لایه روی بوم' : 'Add Layer to Canvas'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
