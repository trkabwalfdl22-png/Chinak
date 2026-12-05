/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Scientific Sheet, Multi-Column & Legend Layout Designer
 */

import React from 'react';
import { useApp } from '../../context/AppContext';
import { PageLayoutConfig } from '../../types/stratigraphy';
import { FileText, Sliders, Layout, Type, Columns } from 'lucide-react';

export const PageLayoutEditor: React.FC = () => {
  const { project, updateProject, t, language } = useApp();
  const { layout } = project;
  const isFa = language === 'fa';

  const updateLayout = (patch: Partial<PageLayoutConfig>) => {
    updateProject({
      ...project,
      layout: { ...layout, ...patch }
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F5F8F6] p-4 sm:p-6 pb-24 md:pb-8 overflow-y-auto text-[#17251D]">
      <div className="max-w-4xl mx-auto w-full space-y-6">
        {/* Header */}
        <div className="pb-4 border-b border-[#D7E2DA]">
          <h1 className="text-xl font-bold text-[#17251D] flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#276749]" />
            <span>{t.pageLayout}</span>
          </h1>
          <p className="text-xs text-[#46564C] mt-1">
            {isFa
              ? 'تنظیم ابعاد کاغذ (A4, A3)، ستون‌های فعال، مقیاس عمودی، چارت فسیلی و کادر راهنمای لیتولوژی (Legend)'
              : 'Configure sheet dimensions (A4/A3), active columns, vertical axis ticks, fossil chart, and automatic Legend'}
          </p>
        </div>

        {/* Paper Format & Orientation */}
        <div className="p-5 bg-white rounded-xl border border-[#D7E2DA] space-y-4 shadow-xs">
          <h2 className="text-sm font-semibold text-[#17251D] flex items-center gap-2">
            <Layout className="w-4 h-4 text-[#276749]" />
            <span>{t.paperSize} &amp; {t.orientation}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-[#46564C] block mb-1.5 font-medium">{t.paperSize}</label>
              <select
                value={layout.paperSize}
                onChange={(e) => updateLayout({ paperSize: e.target.value as any })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D]"
              >
                <option value="A4">ISO A4 (210 x 297 mm)</option>
                <option value="A3">ISO A3 (297 x 420 mm)</option>
                <option value="Letter">US Letter (8.5 x 11 in)</option>
                <option value="Custom">Custom Dimensions</option>
              </select>
            </div>

            <div>
              <label className="text-[#46564C] block mb-1.5 font-medium">{t.orientation}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => updateLayout({ orientation: 'portrait' })}
                  className={`py-2 px-3 rounded-lg border text-xs font-medium transition cursor-pointer ${
                    layout.orientation === 'portrait'
                      ? 'bg-[#EAF2ED] border-[#276749] text-[#276749]'
                      : 'bg-white border-[#D7E2DA] text-[#46564C] hover:text-[#17251D]'
                  }`}
                >
                  {t.portrait}
                </button>
                <button
                  onClick={() => updateLayout({ orientation: 'landscape' })}
                  className={`py-2 px-3 rounded-lg border text-xs font-medium transition cursor-pointer ${
                    layout.orientation === 'landscape'
                      ? 'bg-[#EAF2ED] border-[#276749] text-[#276749]'
                      : 'bg-white border-[#D7E2DA] text-[#46564C] hover:text-[#17251D]'
                  }`}
                >
                  {t.landscape}
                </button>
              </div>
            </div>
          </div>

          {/* Margins */}
          <div className="pt-2">
            <label className="text-[#46564C] block mb-2 font-medium">{t.margins}</label>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div>
                <span className="text-[10px] text-[#5F7065] block">Top</span>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={layout.marginsMm.top}
                  onChange={(e) =>
                    updateLayout({ marginsMm: { ...layout.marginsMm, top: parseInt(e.target.value) || 0 } })
                  }
                  className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-center font-mono ltr-num"
                />
              </div>
              <div>
                <span className="text-[10px] text-[#5F7065] block">Bottom</span>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={layout.marginsMm.bottom}
                  onChange={(e) =>
                    updateLayout({ marginsMm: { ...layout.marginsMm, bottom: parseInt(e.target.value) || 0 } })
                  }
                  className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-center font-mono ltr-num"
                />
              </div>
              <div>
                <span className="text-[10px] text-[#5F7065] block">Left</span>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={layout.marginsMm.left}
                  onChange={(e) =>
                    updateLayout({ marginsMm: { ...layout.marginsMm, left: parseInt(e.target.value) || 0 } })
                  }
                  className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-center font-mono ltr-num"
                />
              </div>
              <div>
                <span className="text-[10px] text-[#5F7065] block">Right</span>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={layout.marginsMm.right}
                  onChange={(e) =>
                    updateLayout({ marginsMm: { ...layout.marginsMm, right: parseInt(e.target.value) || 0 } })
                  }
                  className="w-full px-2 py-1 bg-white border border-[#D7E2DA] rounded text-[#17251D] text-center font-mono ltr-num"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Column Visibility & Widths (Section 12) */}
        <div className="p-5 bg-white rounded-xl border border-[#D7E2DA] space-y-4 shadow-xs">
          <h2 className="text-sm font-semibold text-[#17251D] flex items-center gap-2">
            <Columns className="w-4 h-4 text-[#276749]" />
            <span>
              {isFa ? 'مدیریت ستون‌های نمودار و عرض هر ستون' : 'Chart Columns Visibility & Widths'}
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="flex items-center justify-between p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={layout.showChronoColumn !== false}
                  onChange={(e) => updateLayout({ showChronoColumn: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span className="text-[#17251D] font-medium">{isFa ? 'ستون واحد سنگی / مقیاس زمانی' : 'Rock Unit / Time Scale Column'}</span>
              </div>
              <input
                type="number"
                min="22"
                max="65"
                value={layout.chronoColumnWidth || 32}
                onChange={(e) => updateLayout({ chronoColumnWidth: parseInt(e.target.value) || 32 })}
                className="w-16 px-2 py-1 bg-white border border-[#D7E2DA] rounded text-center font-mono ltr-num text-[#17251D]"
                title="Column Width (px)"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={layout.showSampleColumn !== false}
                  onChange={(e) => updateLayout({ showSampleColumn: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span className="text-[#17251D] font-medium">{isFa ? 'ستون شماره نمونه‌ها (Sample No.)' : 'Sample Number Column'}</span>
              </div>
              <input
                type="number"
                min="28"
                max="70"
                value={layout.sampleColumnWidth || 38}
                onChange={(e) => updateLayout({ sampleColumnWidth: parseInt(e.target.value) || 38 })}
                className="w-16 px-2 py-1 bg-white border border-[#D7E2DA] rounded text-center font-mono ltr-num text-[#17251D]"
                title="Column Width (px)"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={layout.showFossilChart !== false}
                  onChange={(e) => updateLayout({ showFossilChart: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span className="text-[#17251D] font-medium">{isFa ? 'چارت پراکندگی فسیل‌ها (Taxa Chart)' : 'Fossil Range Chart'}</span>
              </div>
              <input
                type="number"
                min="16"
                max="45"
                value={layout.taxonSpacing || 22}
                onChange={(e) => updateLayout({ taxonSpacing: parseInt(e.target.value) || 22 })}
                className="w-16 px-2 py-1 bg-white border border-[#D7E2DA] rounded text-center font-mono ltr-num text-[#17251D]"
                title="Taxon Track Spacing (px)"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={layout.showBiozoneColumn !== false}
                  onChange={(e) => updateLayout({ showBiozoneColumn: e.target.checked })}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span className="text-[#17251D] font-medium">{isFa ? 'ستون زیست‌زون‌ها (Biozones)' : 'Biozones Column'}</span>
              </div>
              <input
                type="number"
                min="30"
                max="80"
                value={layout.biozoneColumnWidth || 44}
                onChange={(e) => updateLayout({ biozoneColumnWidth: parseInt(e.target.value) || 44 })}
                className="w-16 px-2 py-1 bg-white border border-[#D7E2DA] rounded text-center font-mono ltr-num text-[#17251D]"
                title="Biozone Column Width (px)"
              />
            </label>
          </div>
        </div>

        {/* Figure Title & Metadata */}
        <div className="p-5 bg-white rounded-xl border border-[#D7E2DA] space-y-4 shadow-xs">
          <h2 className="text-sm font-semibold text-[#17251D] flex items-center gap-2">
            <Type className="w-4 h-4 text-[#276749]" />
            <span>{isFa ? 'عناوین شکل و مشخصات علمی' : 'Figure Title & Metadata'}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">{t.figureNumber}</label>
              <input
                type="text"
                value={layout.figureNumber}
                onChange={(e) => updateLayout({ figureNumber: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded text-[#17251D] font-semibold"
                placeholder="Fig. 1"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-[#46564C] block mb-1 font-medium">{t.figureTitle}</label>
              <input
                type="text"
                value={layout.title}
                onChange={(e) => updateLayout({ title: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded text-[#17251D]"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="text-[#46564C] block mb-1 font-medium">{t.figureSubtitle}</label>
            <input
              type="text"
              value={layout.subtitle}
              onChange={(e) => updateLayout({ subtitle: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded text-[#17251D]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">{t.author}</label>
              <input
                type="text"
                value={layout.author}
                onChange={(e) => updateLayout({ author: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded text-[#17251D]"
              />
            </div>
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">{t.affiliation}</label>
              <input
                type="text"
                value={layout.affiliation}
                onChange={(e) => updateLayout({ affiliation: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded text-[#17251D]"
              />
            </div>
          </div>
        </div>

        {/* Legend, Scale Axis & Biostrat Options */}
        <div className="p-5 bg-white rounded-xl border border-[#D7E2DA] space-y-4 shadow-xs">
          <h2 className="text-sm font-semibold text-[#17251D] flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#276749]" />
            <span>{t.legend} &amp; {t.scaleBar}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <label className="flex items-center gap-3 p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <input
                type="checkbox"
                checked={layout.showLegend}
                onChange={(e) => updateLayout({ showLegend: e.target.checked })}
                className="w-4 h-4 accent-[#276749] rounded"
              />
              <div>
                <span className="font-semibold text-[#17251D] block">{t.autoLegend}</span>
                <span className="text-[11px] text-[#5F7065]">
                  {isFa ? 'نمایش خودکار پترن‌های استفاده‌شده' : 'Auto lithology legend'}
                </span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <input
                type="checkbox"
                checked={layout.showUnconformityInLegend !== false}
                onChange={(e) => updateLayout({ showUnconformityInLegend: e.target.checked })}
                className="w-4 h-4 accent-[#276749] rounded"
              />
              <div>
                <span className="font-semibold text-[#17251D] block">
                  {isFa ? 'نماد ناپیوستگی در راهنما' : 'Unconformity in Legend'}
                </span>
                <span className="text-[11px] text-[#5F7065]">
                  {isFa ? 'نمایش خط موجی Unconformity' : 'Show wavy unconformity symbol'}
                </span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-[#F5F8F6] rounded-lg border border-[#D7E2DA] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(layout.hasScaleBreak)}
                onChange={(e) => updateLayout({ hasScaleBreak: e.target.checked })}
                className="w-4 h-4 accent-[#276749] rounded"
              />
              <div>
                <span className="font-semibold text-[#17251D] block">
                  {isFa ? 'نشانه شکست مقیاس (Scale Break)' : 'Axis Scale Break Symbol'}
                </span>
                <span className="text-[11px] text-[#5F7065]">
                  {isFa ? 'برای مقاطع بسیار ضخیم' : 'For condensed/thick intervals'}
                </span>
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs pt-2">
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {t.scaleInterval} ({project.unit})
              </label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={layout.scaleInterval}
                onChange={(e) => updateLayout({ scaleInterval: Math.max(0.5, parseFloat(e.target.value) || 5) })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono ltr-num"
              />
            </div>
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {isFa ? 'تقسیمات فرعی محور (Minor Ticks)' : 'Minor Subdivisions'}
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={layout.scaleSubdivisions ?? 5}
                onChange={(e) => updateLayout({ scaleSubdivisions: Math.max(1, parseInt(e.target.value) || 5) })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono ltr-num"
              />
            </div>
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {isFa ? 'عنوان کادر راهنما (Legend)' : 'Legend Box Title'}
              </label>
              <input
                type="text"
                value={layout.legendTitle || 'Legend'}
                onChange={(e) => updateLayout({ legendTitle: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D]"
              />
            </div>
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {isFa ? 'مکان نمایش لِجند (Legend)' : 'Legend Position'}
              </label>
              <select
                value={layout.legendPosition || 'bottom'}
                onChange={(e) => updateLayout({ legendPosition: e.target.value as any })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D]"
              >
                <option value="bottom">
                  {isFa ? 'پایین نقشه / نمودار (پیش‌فرض استاندارد)' : 'Bottom of Map/Chart (Default)'}
                </option>
                <option value="right">
                  {isFa ? 'سمت راست ستون' : 'Right of Column'}
                </option>
              </select>
            </div>
            <div>
              <label className="text-[#276749] font-bold block mb-1">
                {isFa ? 'زبان نمایش لِجند (Legend Language)' : 'Legend Language Mode'}
              </label>
              <select
                value={layout.legendLanguage || 'both'}
                onChange={(e) => updateLayout({ legendLanguage: e.target.value as 'fa' | 'en' | 'both' })}
                className="w-full px-3 py-2 bg-[#EAF2ED] border border-[#276749]/60 rounded-lg text-[#276749] font-bold"
              >
                <option value="both">
                  {isFa ? 'ترکیبی (فارسی و انگلیسی)' : 'Bilingual (Persian & English)'}
                </option>
                <option value="fa">
                  {isFa ? 'کاملاً فارسی' : 'Persian Only (کاملاً فارسی)'}
                </option>
                <option value="en">
                  {isFa ? 'کاملاً انگلیسی' : 'English Only'}
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {isFa ? 'محل نام علمی گونه‌های فسیلی' : 'Taxon Species Name Placement'}
              </label>
              <select
                value={layout.taxonLabelPlacement || 'above_lad'}
                onChange={(e) => updateLayout({ taxonLabelPlacement: e.target.value as any })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D]"
              >
                <option value="above_lad">
                  {isFa
                    ? 'عمودی بالای LAD هر گونه (سبک مقاله شکل ۲)'
                    : 'Vertical (-90°) Directly Above LAD (Journal Fig. 2)'}
                </option>
                <option value="top_header">
                  {isFa ? 'ردیف بالای چارت' : 'Aligned at Top Header'}
                </option>
              </select>
            </div>

            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {isFa ? 'محل ستون زیست‌زون (Biozones)' : 'Biozones Column Side'}
              </label>
              <select
                value={layout.biozonePosition || 'right'}
                onChange={(e) => updateLayout({ biozonePosition: e.target.value as any })}
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D]"
              >
                <option value="right">
                  {isFa
                    ? 'سمت راست چارت فسیلی (سبک شکل ۲)'
                    : 'Right of Fossil Range Chart (Fig. 2 Style)'}
                </option>
                <option value="left">
                  {isFa ? 'سمت چپ ستون لیتولوژی' : 'Left of Lithology Column'}
                </option>
              </select>
            </div>

            <div>
              <label className="text-[#46564C] block mb-1 font-medium">
                {isFa ? 'متن نام لایه داخل ستون' : 'Bed Text Inside Column'}
              </label>
              <select
                value={layout.showBedLabelsInColumn === false ? 'hide' : 'show'}
                onChange={(e) =>
                  updateLayout({ showBedLabelsInColumn: e.target.value === 'show' })
                }
                className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D]"
              >
                <option value="hide">
                  {isFa
                    ? 'مخفی (پترن خالص مانند مقالات ISI)'
                    : 'Hidden (Pure Lithology Pattern like ISI Papers)'}
                </option>
                <option value="show">
                  {isFa ? 'نمایش نام و ضخامت داخل لایه' : 'Show Bed Name & Thickness'}
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
