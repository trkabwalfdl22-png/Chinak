/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Modular Stratigraphic Canvas Toolbox & Active Component Manager
 * («افزودن اجزای چینه‌شناسی» و «فهرست اجزای موجود در بوم»)
 * Designed as a clean, modern, non-overlapping responsive studio panel that scrolls naturally with the workspace.
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CANVAS_TOOLBOX_CATEGORIES,
  CANVAS_TOOLBOX_ITEMS,
  ToolboxItemDefinition
} from '../../constants/canvasToolboxConfig';
import { CanvasComponentCategory, CanvasComponentType } from '../../types/stratigraphy';
import {
  Plus,
  Layers,
  Eye,
  EyeOff,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Settings2,
  CheckCircle2,
  Sparkles,
  X,
  Columns,
  Bug,
  FileSpreadsheet,
  Sliders,
  Calculator
} from 'lucide-react';
import { GeologicalUnitConverter } from '../Tools/GeologicalUnitConverter';

interface CanvasToolboxPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInspector?: () => void;
}

export const CanvasToolboxPanel: React.FC<CanvasToolboxPanelProps> = ({
  isOpen,
  onClose,
  onOpenInspector
}) => {
  const {
    language,
    activeTab,
    canvasComponents,
    selectedElementId,
    selectedType,
    selectElement,
    addCanvasComponent,
    updateCanvasComponent,
    removeCanvasComponent,
    duplicateCanvasComponent,
    reorderCanvasComponent,
    toggleCanvasComponentVisibility
  } = useApp();

  const isFa = language === 'fa';
  const [mode, setMode] = useState<'toolbox' | 'manager' | 'converter'>('toolbox');
  const [activeCategory, setActiveCategory] = useState<CanvasComponentCategory | 'all'>('all');
  const [feedbackBanner, setFeedbackBanner] = useState<{
    text: string;
    type: 'success' | 'info';
  } | null>(null);

  if (!isOpen || activeTab === 'correlation') return null;

  const showFeedback = (text: string, type: 'success' | 'info' = 'success') => {
    setFeedbackBanner({ text, type });
    window.setTimeout(() => {
      setFeedbackBanner((prev) => (prev?.text === text ? null : prev));
    }, 3000);
  };

  const handleAddTool = (item: ToolboxItemDefinition) => {
    const res = addCanvasComponent(item.type);
    if (res.wasExistingSingleton) {
      showFeedback(
        isFa
          ? `«${item.titleFa}» در بوم فعال است و برای ویرایش انتخاب شد.`
          : `"${item.titleEn}" is active on the canvas and selected.`,
        'info'
      );
    } else {
      showFeedback(
        isFa
          ? `«${item.titleFa}» با چیدمان استاندارد به بوم اضافه شد.`
          : `"${item.titleEn}" added to the canvas.`,
        'success'
      );
    }
  };

  const sortedActiveComponents = [...canvasComponents].sort((a, b) => a.order - b.order);

  const isTypeActiveOnCanvas = (type: CanvasComponentType) =>
    canvasComponents.some((c) => c.type === type && c.visible);

  const getCategoryIcon = (cat: CanvasComponentCategory) => {
    if (cat === 'columns_axes') return <Columns className="w-4 h-4 text-emerald-400" />;
    if (cat === 'biostrat') return <Bug className="w-4 h-4 text-amber-400" />;
    return <FileSpreadsheet className="w-4 h-4 text-sky-400" />;
  };

  const selectedComp =
    selectedType === 'component'
      ? canvasComponents.find((c) => c.id === selectedElementId) || null
      : null;

  // Workspace-aware filtering:
  // - In 'editor' (طراحی چینه): Show all columns, chrono/rock boxes, and supplementary tools EXCEPT biostrat/taxon
  // - In 'biostrat' (زیست‌چینه‌شناسی): Show ONLY biostrat/taxon tools
  const allowedCategories: CanvasComponentCategory[] =
    activeTab === 'biostrat'
      ? ['biostrat']
      : activeTab === 'editor'
      ? ['columns_axes', 'supplementary']
      : ['columns_axes', 'biostrat', 'supplementary'];

  const visibleCategories = CANVAS_TOOLBOX_CATEGORIES.filter((c) =>
    allowedCategories.includes(c.id)
  );

  const workspaceItems = CANVAS_TOOLBOX_ITEMS.filter((item) =>
    allowedCategories.includes(item.category)
  );

  const filteredItems = workspaceItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <section
      dir={isFa ? 'rtl' : 'ltr'}
      className="w-full bg-[#F5F8F6] border-b border-[#D7E2DA] text-[#17251D] transition-all"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-3.5 space-y-3">
        {/* Top Bar: Title + Mode Switcher + Category Filter + Close */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b border-[#D7E2DA]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749] shrink-0 font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#17251D] flex items-center gap-2">
                <span>
                  {activeTab === 'biostrat'
                    ? isFa
                      ? 'ابزارهای تخصصی زیست‌چینه‌شناسی و تاکسون‌ها'
                      : 'Specialized Biostratigraphy & Taxon Toolbox'
                    : isFa
                    ? 'افزودن اجزای چینه‌شناسی (لایه، دوره، سن، سازند و راهنما)'
                    : 'Stratigraphic Design Toolbox (Layers, Chrono Boxes & Legend)'}
                </span>
                <span className="text-[11px] font-semibold text-[#46564C]">
                  · {sortedActiveComponents.filter((c) => c.visible).length}{' '}
                  {isFa ? 'جزء فعال در بوم' : 'active on canvas'}
                </span>
              </h3>
              <p className="text-[11px] text-[#46564C] hidden sm:block">
                {activeTab === 'biostrat'
                  ? isFa
                    ? 'در این بخش فقط ابزارهای تاکسون، هم‌راستاسازی تاکسون‌ها، خطوط نقطه‌چین و زیست‌زون‌ها فعال هستند.'
                    : 'Dedicated exclusively to taxa, collinear alignment, dotted connections, and biozones.'
                  : isFa
                  ? 'در بخش طراحی چینه می‌توانید لایه‌ها، باکس‌های دوره/سری/سن/سازند، محور ضخامت و راهنما را اضافه کنید (بدون تاکسون).'
                  : 'Add layers, Period/Epoch/Age/Formation boxes, axes, and legend (Taxon tools are in Biostratigraphy).'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Segmented Mode Switcher: Add Tools vs Active Canvas Components */}
            <div className="flex items-center bg-white p-1 rounded-xl border border-zinc-200 shadow-2xs">
              <button
                type="button"
                onClick={() => setMode('toolbox')}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  mode === 'toolbox'
                    ? 'bg-black text-white shadow-xs font-extrabold'
                    : 'text-zinc-800 hover:text-black hover:bg-zinc-100 font-semibold'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  {isFa
                    ? `افزودن اجزا (${workspaceItems.length} ابزار)`
                    : `Add Components (${workspaceItems.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMode('manager')}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  mode === 'manager'
                    ? 'bg-black text-white shadow-xs font-extrabold'
                    : 'text-zinc-800 hover:text-black hover:bg-zinc-100 font-semibold'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>
                  {isFa
                    ? `چیدمان اجزای بوم (${sortedActiveComponents.length})`
                    : `Manage Canvas (${sortedActiveComponents.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMode('converter')}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  mode === 'converter'
                    ? 'bg-black text-white shadow-xs font-extrabold'
                    : 'text-zinc-800 hover:text-black hover:bg-zinc-100 font-semibold'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{isFa ? 'مبدل واحدها (km, m, cm, mm)' : 'Unit Converter'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[34px] px-2.5 py-1 rounded-xl bg-white border border-[#D7E2DA] hover:bg-[#F5F8F6] text-[#17251D] text-xs font-bold flex items-center gap-1 cursor-pointer"
              title={isFa ? 'بستن جعبه ابزار' : 'Close Toolbox'}
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">{isFa ? 'بستن' : 'Close'}</span>
            </button>
          </div>
        </div>

        {/* Feedback Toast */}
        {feedbackBanner && (
          <div
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 border shadow-xs ${
              feedbackBanner.type === 'success'
                ? 'bg-[#EAF2ED] border-[#D7E2DA] text-[#276749]'
                : 'bg-sky-50 border-sky-200 text-sky-800'
            }`}
          >
            <span>{feedbackBanner.text}</span>
            {onOpenInspector && (
              <button
                type="button"
                onClick={onOpenInspector}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#D7E2DA] text-[11px] font-bold text-[#17251D] hover:bg-[#F5F8F6] shrink-0 cursor-pointer"
              >
                {isFa ? 'تنظیمات کامل' : 'Full Settings'}
              </button>
            )}
          </div>
        )}

        {/* Selected Component Inline Quick Settings */}
        {selectedComp && (
          <div className="p-2.5 rounded-xl bg-white border border-[#D7E2DA] shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-[#276749]">
                {isFa ? `جزء انتخابی: ${selectedComp.titleFa}` : `Selected: ${selectedComp.title}`}
              </span>
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] text-[#17251D] font-bold">
                  {isFa ? 'عنوان:' : 'Title:'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedComp.title}
                  onChange={(e) => updateCanvasComponent(selectedComp.id, { title: e.target.value })}
                  className="w-36 sm:w-44 px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-bold focus:outline-none focus:border-[#276749]"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] text-[#17251D] font-bold">
                  {isFa ? 'عرض (px):' : 'Width (px):'}
                </label>
                <input
                  type="number"
                  min={24}
                  max={600}
                  value={selectedComp.width}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (!isNaN(val) && val >= 20) {
                      updateCanvasComponent(selectedComp.id, { width: val });
                    }
                  }}
                  className="w-20 px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#276749] font-mono text-xs font-bold focus:outline-none focus:border-[#276749]"
                />
              </div>
            </div>
            {onOpenInspector && (
              <button
                type="button"
                onClick={onOpenInspector}
                className="px-3 py-1.5 rounded-lg bg-[#276749] hover:bg-[#20543B] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isFa ? 'باز کردن تنظیمات پیشرفته' : 'Advanced Settings'}</span>
              </button>
            )}
          </div>
        )}

        {mode === 'toolbox' ? (
          <div className="space-y-3">
            {/* Category Filter Tabs */}
            {visibleCategories.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-[#276749] text-white shadow-xs'
                      : 'bg-white border border-[#D7E2DA] text-[#17251D] hover:bg-[#F5F8F6]'
                  }`}
                >
                  {isFa ? `همه ابزارهای این بخش (${workspaceItems.length})` : `All Tools (${workspaceItems.length})`}
                </button>
                {visibleCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#276749] text-white shadow-xs'
                        : 'bg-white border border-[#D7E2DA] text-[#17251D] hover:bg-[#F5F8F6]'
                    }`}
                  >
                    {getCategoryIcon(cat.id)}
                    <span>{isFa ? cat.titleFa : cat.titleEn}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Responsive Multi-Column Grid of Tools */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {filteredItems.map((item) => {
                const active = isTypeActiveOnCanvas(item.type);
                return (
                  <div
                    key={item.type}
                    className={`p-2.5 rounded-xl border transition flex items-center justify-between gap-2 shadow-2xs ${
                      active
                        ? 'bg-[#EAF2ED] border-[#276749]'
                        : 'bg-white border-[#D7E2DA] hover:border-[#276749]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#17251D] truncate">
                          {isFa ? item.titleFa : item.titleEn}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#276749] shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-[#46564C] truncate mt-0.5 font-medium">
                        {isFa ? item.descFa : item.descEn}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddTool(item)}
                      className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition cursor-pointer ${
                        active
                          ? 'bg-white hover:bg-[#F5F8F6] text-[#276749] border border-[#D7E2DA]'
                          : 'bg-[#276749] hover:bg-[#20543B] text-white shadow-xs'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {active ? (isFa ? 'انتخاب' : 'Select') : isFa ? 'افزودن' : 'Add'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ACTIVE CANVAS COMPONENTS MANAGER (Horizontal / Grid Cards) */
          <div className="space-y-2.5">
            {sortedActiveComponents.length === 0 ? (
              <div className="p-5 text-center rounded-xl border border-dashed border-[#D7E2DA] bg-white text-[#46564C] space-y-2">
                <p className="text-xs font-bold">
                  {isFa
                    ? 'هیچ جزئی روی بوم قرار ندارد.'
                    : 'No components on the canvas yet.'}
                </p>
                <button
                  type="button"
                  onClick={() => setMode('toolbox')}
                  className="px-3 py-1.5 rounded-lg bg-[#276749] hover:bg-[#20543B] text-white text-xs font-bold cursor-pointer shadow-xs"
                >
                  {isFa ? '+ افزودن اولین جزء به بوم' : '+ Add First Component'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {sortedActiveComponents.map((comp, idx) => {
                  const isSelected =
                    selectedType === 'component' && selectedElementId === comp.id;
                  return (
                    <div
                      key={comp.id}
                      onClick={() => selectElement(comp.id, 'component')}
                      className={`p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 shadow-2xs ${
                        isSelected
                          ? 'bg-[#EAF2ED] border-[#276749]'
                          : comp.visible
                          ? 'bg-white border-[#D7E2DA] hover:border-[#276749]'
                          : 'bg-[#F5F8F6] border-[#D7E2DA] opacity-60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono text-[#276749] font-bold">
                            {idx + 1}.
                          </span>
                          <span className="text-xs font-bold text-[#17251D] truncate">
                            {isFa ? comp.titleFa : comp.title}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#46564C] font-mono mt-0.5 truncate font-semibold">
                          {comp.title} · {comp.width}px
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => toggleCanvasComponentVisibility(comp.id)}
                          className="p-1.5 rounded-lg bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] cursor-pointer"
                          title={comp.visible ? (isFa ? 'مخفی کردن' : 'Hide') : isFa ? 'نمایش' : 'Show'}
                        >
                          {comp.visible ? (
                            <Eye className="w-3.5 h-3.5 text-[#276749]" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-[#5F7065]" />
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => reorderCanvasComponent(comp.id, 'up')}
                          className="p-1.5 rounded-lg bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] disabled:opacity-30 text-[#17251D] font-bold cursor-pointer"
                          title={isFa ? 'جابه‌جایی به چپ/بالا' : 'Move earlier'}
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          disabled={idx === sortedActiveComponents.length - 1}
                          onClick={() => reorderCanvasComponent(comp.id, 'down')}
                          className="p-1.5 rounded-lg bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] disabled:opacity-30 text-[#17251D] font-bold cursor-pointer"
                          title={isFa ? 'جابه‌جایی به راست/پایین' : 'Move later'}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => duplicateCanvasComponent(comp.id)}
                          className="p-1.5 rounded-lg bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] cursor-pointer"
                          title={isFa ? 'تکثیر' : 'Duplicate'}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        {onOpenInspector && (
                          <button
                            type="button"
                            onClick={() => {
                              selectElement(comp.id, 'component');
                              onOpenInspector();
                            }}
                            className="p-1.5 rounded-lg bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] font-bold cursor-pointer"
                            title={isFa ? 'تنظیمات' : 'Settings'}
                          >
                            <Settings2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => removeCanvasComponent(comp.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 cursor-pointer"
                          title={isFa ? 'حذف از بوم (حفظ داده‌های علمی)' : 'Remove from canvas'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Mode 3: Geological Unit Converter Toolbox */}
        {mode === 'converter' && (
          <div className="pt-2 animate-fade-in">
            <GeologicalUnitConverter onClose={() => setMode('toolbox')} isFloating={false} />
          </div>
        )}
      </div>
    </section>
  );
};
