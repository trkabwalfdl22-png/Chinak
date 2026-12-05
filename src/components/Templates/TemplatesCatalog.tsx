/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Pre-Built Scientific Templates Catalog (Android Mobile-First & Visual Preview)
 */

import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SCIENTIFIC_TEMPLATES, TemplateDefinition } from '../../constants/templates';
import { generateProjectSvgString } from '../../services/svgRenderer';
import {
  LayoutTemplate,
  ArrowRight,
  Layers,
  Ruler,
  Bug,
  Eye,
  X,
  CheckCircle2,
  Smartphone,
  Sparkles,
  Grid
} from 'lucide-react';

interface EnrichedTemplate {
  tmpl: TemplateDefinition;
  layerCount: number;
  totalThickness: number;
  taxaCount: number;
  chronoCount: number;
  sectionCount: number;
  previewLayers: { id: string; color: string; thickness: number; profile: number; lithologyId: string }[];
}

export const TemplatesCatalog: React.FC = () => {
  const { loadTemplate, t, language } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);

  // Pre-compute template stats and mini-column layers once
  const enrichedTemplates: EnrichedTemplate[] = useMemo(() => {
    return SCIENTIFIC_TEMPLATES.map((tmpl) => {
      const proj = tmpl.createProject();
      const firstSec = proj.sections[0];
      const layers = firstSec?.layers || [];
      const totalThickness = layers.reduce((acc, l) => acc + l.thickness, 0);
      const taxaCount = firstSec?.taxa?.length || 0;
      const chronoCount = firstSec?.chronoUnits?.length || 0;
      return {
        tmpl,
        layerCount: layers.length,
        totalThickness: Number(totalThickness.toFixed(1)),
        taxaCount,
        chronoCount,
        sectionCount: proj.sections.length,
        previewLayers: [...layers]
          .sort((a, b) => b.bottomElevation - a.bottomElevation)
          .slice(0, 14)
          .map((l) => ({
            id: l.id,
            color: l.color || '#e2e8f0',
            thickness: Math.max(l.thickness, 0.5),
            profile: Math.min(1, Math.max(0.3, l.weatheringProfile || 0.7)),
            lithologyId: l.lithologyId
          }))
      };
    });
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(SCIENTIFIC_TEMPLATES.map((item) => item.category)));
    return ['ALL', ...cats];
  }, []);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'ALL') return enrichedTemplates;
    return enrichedTemplates.filter((item) => item.tmpl.category === selectedCategory);
  }, [enrichedTemplates, selectedCategory]);

  const previewSvgMarkup = useMemo(() => {
    if (!previewTemplateId) return null;
    const found = SCIENTIFIC_TEMPLATES.find((item) => item.id === previewTemplateId);
    if (!found) return null;
    const proj = found.createProject();
    return generateProjectSvgString(proj, {
      selectedElementId: null,
      language
    });
  }, [previewTemplateId, language]);

  const previewTemplateObj = useMemo(
    () => SCIENTIFIC_TEMPLATES.find((item) => item.id === previewTemplateId) || null,
    [previewTemplateId]
  );

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F5F8F6] p-3 sm:p-6 pb-28 md:pb-10 overflow-y-auto text-[#17251D]">
      <div className="max-w-6xl mx-auto w-full space-y-5">
        {/* Android-Friendly Header Banner */}
        <div className="bg-white rounded-2xl border-2 border-black p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
                <LayoutTemplate className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-extrabold text-black flex items-center gap-2">
                  <span>{t.navTemplates}</span>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-400">
                    {SCIENTIFIC_TEMPLATES.length} {language === 'fa' ? 'قالب آماده' : 'Templates'}
                  </span>
                </h1>
                <p className="text-xs text-zinc-700 font-medium mt-0.5">
                  {language === 'fa'
                    ? 'قالب‌های استاندارد چینه‌شناسی و فسیل‌شناسی، کاملاً بهینه‌شده برای نمایش و ویرایش لمسی در گوشی‌های اندروید'
                    : 'Standard stratigraphic & biostratigraphic templates optimized for Android touch editing'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold bg-zinc-100 text-black px-3 py-2 rounded-xl border border-zinc-300 self-start sm:self-auto">
            <Smartphone className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              {language === 'fa'
                ? 'پشتیبانی از بزرگ‌نمایی دو انگشتی و بخش‌بندی آزاد ستون‌های سن/دوره'
                : 'Supports 2-finger pinch zoom & custom Chrono box subdivision'}
            </span>
          </div>
        </div>

        {/* Horizontally Scrollable Category Filter Bar for Android */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const label =
              cat === 'ALL'
                ? language === 'fa'
                  ? 'همه قالب‌ها'
                  : 'All Templates'
                : cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer shrink-0 border ${
                  isActive
                    ? 'bg-black text-white border-black shadow-xs'
                    : 'bg-white text-black border-zinc-300 hover:border-black'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Templates Grid (Mobile-First Cards with Visual Mini-Column Preview) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((item) => {
            const { tmpl, layerCount, totalThickness, taxaCount, chronoCount, sectionCount, previewLayers } = item;
            return (
              <div
                key={tmpl.id}
                className="bg-white rounded-2xl border-2 border-zinc-300 hover:border-black p-4 flex flex-col justify-between transition group shadow-xs hover:shadow-md"
              >
                <div>
                  {/* Top Bar: Category & Quick Preview Trigger */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-zinc-900 text-white">
                      {tmpl.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewTemplateId(tmpl.id)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-black border border-zinc-300 text-[11px] font-extrabold transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{language === 'fa' ? 'پیش‌نمایش ستون' : 'Preview'}</span>
                    </button>
                  </div>

                  {/* Body with Mini Stratigraphic Column Visual Graphic */}
                  <div className="flex gap-3.5 items-stretch">
                    {/* Mini Stratigraphic Column Visual Preview */}
                    <div
                      onClick={() => setPreviewTemplateId(tmpl.id)}
                      title={language === 'fa' ? 'کلیک برای بزرگ‌نمایی پیش‌نمایش ستون' : 'Click to preview full column'}
                      className="w-16 sm:w-20 shrink-0 bg-zinc-50 rounded-xl border-2 border-black p-1.5 flex flex-col justify-between cursor-pointer hover:bg-emerald-50/40 transition overflow-hidden"
                    >
                      <div className="text-[8px] font-mono font-extrabold text-zinc-600 text-center border-b border-zinc-300 pb-0.5 mb-1">
                        {totalThickness}m
                      </div>
                      <div className="flex-1 flex flex-col justify-end gap-[1px] min-h-[110px] border-l-2 border-b-2 border-black pl-0.5 pb-0.5">
                        {previewLayers.map((l) => {
                          const heightPct = Math.max(8, Math.min(35, (l.thickness / Math.max(1, totalThickness)) * 100));
                          const widthPct = Math.round(l.profile * 100);
                          return (
                            <div
                              key={l.id}
                              style={{
                                height: `${heightPct}%`,
                                width: `${widthPct}%`,
                                backgroundColor: l.color
                              }}
                              className="border border-black/80 rounded-r-[2px] transition-all"
                            />
                          );
                        })}
                      </div>
                      <div className="text-[8px] font-mono font-bold text-zinc-500 text-center mt-1">
                        0m
                      </div>
                    </div>

                    {/* Title, Description & Scientific Metrics */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-sm sm:text-base text-black group-hover:text-emerald-800 transition leading-snug">
                          {language === 'fa' ? tmpl.nameFa : tmpl.nameEn}
                        </h3>
                        <p className="text-xs text-zinc-700 mt-1.5 leading-relaxed line-clamp-3">
                          {language === 'fa' ? tmpl.descriptionFa : tmpl.descriptionEn}
                        </p>
                      </div>

                      {/* Badges for Layers, Thickness, Taxa, Chrono Boxes */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-zinc-100 text-black border border-zinc-300">
                          <Layers className="w-3 h-3 text-emerald-700" />
                          {layerCount} {language === 'fa' ? 'لایه' : 'Beds'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-zinc-100 text-black border border-zinc-300">
                          <Ruler className="w-3 h-3 text-amber-700" />
                          {totalThickness} m
                        </span>
                        {taxaCount > 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-950 border border-indigo-300">
                            <Bug className="w-3 h-3 text-indigo-700" />
                            {taxaCount} {language === 'fa' ? 'فسیل' : 'Taxa'}
                          </span>
                        )}
                        {chronoCount > 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-950 border border-emerald-300">
                            <Grid className="w-3 h-3 text-emerald-700" />
                            {chronoCount} {language === 'fa' ? 'کادر سن/دوره' : 'Chrono'}
                          </span>
                        )}
                        {sectionCount > 1 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-50 text-amber-950 border border-amber-300">
                            <Sparkles className="w-3 h-3 text-amber-700" />
                            {sectionCount} {language === 'fa' ? 'برش' : 'Sections'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Footer — Large Touch-Friendly Buttons for Android */}
                <div className="pt-3.5 mt-3.5 border-t border-zinc-200 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewTemplateId(tmpl.id)}
                    className="px-3 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-black border border-zinc-300 text-xs font-extrabold transition cursor-pointer shrink-0"
                  >
                    {language === 'fa' ? 'مشاهده کامل' : 'Full Preview'}
                  </button>
                  <button
                    type="button"
                    onClick={() => loadTemplate(tmpl.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-extrabold transition cursor-pointer shadow-xs min-h-[42px]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{language === 'fa' ? 'انتخاب و ویرایش در بوم' : 'Load & Edit Template'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live SVG Preview Modal for Android & Desktop */}
      {previewTemplateObj && previewSvgMarkup && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white border-2 border-black rounded-2xl w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-black text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-extrabold truncate">
                  {language === 'fa' ? previewTemplateObj.nameFa : previewTemplateObj.nameEn}
                </h3>
                <p className="text-[11px] text-zinc-300 truncate">
                  {language === 'fa'
                    ? 'پیش‌نمایش زنده ستون چینه‌شناسی — قابل اسکرول و بررسی قبل از بارگذاری'
                    : 'Live SVG Stratigraphic Preview — Scroll to inspect before loading'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTemplateId(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-3 sm:p-6 bg-zinc-100 flex items-start justify-center touch-pan-x touch-pan-y">
              <div
                className="bg-white border border-zinc-300 rounded-xl shadow-md p-2 max-w-full overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: previewSvgMarkup }}
              />
            </div>

            <div className="bg-white border-t border-zinc-200 px-4 py-3 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewTemplateId(null)}
                className="px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-black border border-zinc-300 text-xs font-extrabold transition cursor-pointer"
              >
                {language === 'fa' ? 'بستن پیش‌نمایش' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = previewTemplateObj.id;
                  setPreviewTemplateId(null);
                  loadTemplate(id);
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition cursor-pointer shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {language === 'fa'
                    ? 'بارگذاری این قالب در بوم طراحی'
                    : 'Load This Template into Workspace'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

