/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Responsive Top Application Header (Crisp White Modern UI)
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Layers,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Download,
  Upload,
  Globe,
  Check,
  Save,
  Edit2,
  BookOpen,
  Award
} from 'lucide-react';

export const Navbar: React.FC<{
  onOpenExport: () => void;
  onOpenImport: () => void;
  onOpenTests: () => void;
}> = ({ onOpenExport, onOpenImport }) => {
  const {
    project,
    activeSection,
    setActiveSectionId,
    activeTab,
    setActiveTab,
    language,
    setLanguage,
    t,
    canUndo,
    canRedo,
    undo,
    redo,
    zoom,
    setZoom,
    resetView,
    updateProject,
    saveCurrentProject,
    isSaving,
    lastSavedAt
  } = useApp();

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(project.title);
  const [savedToast, setSavedToast] = useState(false);

  const isFa = language === 'fa';

  const formatSavedTime = (iso: string | null) => {
    if (!iso) return isFa ? 'خودکار ذخیره می‌شود' : 'Auto-saves automatically';
    try {
      const d = new Date(iso);
      const hours = d.getHours().toString().padStart(2, '0');
      const mins = d.getMinutes().toString().padStart(2, '0');
      const secs = d.getSeconds().toString().padStart(2, '0');
      return isFa ? `آخرین ذخیره: ${hours}:${mins}:${secs}` : `Last saved: ${hours}:${mins}:${secs}`;
    } catch {
      return isFa ? 'ذخیره شده' : 'Saved';
    }
  };

  const handleSaveTitle = () => {
    updateProject({
      ...project,
      title: titleInput.trim() || (isFa ? 'پروژه چینه‌شناسی بدون نام' : 'Untitled Stratigraphic Project')
    });
    setIsEditingTitle(false);
  };

  const handleManualSave = async () => {
    await saveCurrentProject();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <header className="min-h-[48px] sm:min-h-[54px] bg-white/95 backdrop-blur-md text-slate-900 flex items-center justify-between px-2 sm:px-4 border-b border-slate-200 select-none z-30 shrink-0 gap-1.5 shadow-[0_1px_6px_rgba(15,23,42,0.04)]">
      {/* Brand & Project Title */}
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
        <button
          onClick={() => setActiveTab('home')}
          className="min-h-[40px] px-2 py-1 rounded-2xl hover:bg-zinc-100 flex items-center gap-2 font-extrabold tracking-tight text-black transition shrink-0 cursor-pointer group"
          title={isFa ? 'صفحه اصلی چینک' : 'Chinek Home'}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden border border-black/20 shadow-sm ring-1 ring-black/5 shrink-0 bg-black flex items-center justify-center group-hover:scale-105 transition-transform">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/file_00000000340482308f8b5d25bc35519b_fbf16ba5.png`}
              alt="چینک"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-sm sm:text-base tracking-tight font-extrabold text-black">
            {isFa ? 'چینک' : 'CHINEK'}
          </span>
        </button>

        {/* Project Name Editor */}
        <div className="flex items-center gap-1.5 min-w-0">
          {isEditingTitle ? (
            <input
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveTitle()}
              autoFocus
              className="w-32 sm:w-52 px-2.5 py-1 text-xs sm:text-sm bg-white border-2 border-black rounded-lg text-black font-bold focus:outline-none"
            />
          ) : (
            <button
              onClick={() => {
                setTitleInput(project.title);
                setIsEditingTitle(true);
              }}
              title={isFa ? 'ویرایش نام پروژه' : 'Rename Project'}
              className="min-h-[36px] flex items-center gap-1.5 text-xs sm:text-sm font-bold text-black hover:bg-zinc-100 px-2 py-1 rounded-lg transition max-w-[115px] sm:max-w-[200px] md:max-w-[240px] truncate cursor-pointer"
            >
              <span className="truncate">{project.title}</span>
              <Edit2 className="w-3 h-3 text-zinc-500 shrink-0" />
            </button>
          )}

          {/* Active Section Selector if multiple sections exist */}
          {project.sections.length > 1 && activeSection && (
            <select
              aria-label={isFa ? 'انتخاب مقطع فعال' : 'Select Active Section'}
              value={activeSection.id}
              onChange={(e) => setActiveSectionId(e.target.value)}
              className="hidden md:block min-h-[34px] px-2.5 py-1 text-xs bg-zinc-50 border border-zinc-300 rounded-lg text-black font-bold focus:outline-none focus:border-black"
            >
              {project.sections.map((sec) => (
                <option key={sec.id} value={sec.id}>
                  {sec.name} ({sec.layers.length})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Center Controls: Undo / Redo & Zoom */}
      <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-xl border border-slate-200 shrink-0">
        <button
          onClick={undo}
          disabled={!canUndo}
          title={t.undo}
          aria-label={t.undo}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white disabled:opacity-30 text-slate-700 transition cursor-pointer"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          title={t.redo}
          aria-label={t.redo}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white disabled:opacity-30 text-slate-700 transition cursor-pointer"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>

        <div className="hidden lg:flex items-center gap-0.5 border-s border-slate-200 ps-1 ms-0.5">
          <button
            onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.15).toFixed(2))))}
            title={t.zoomOut}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-slate-700 transition cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-mono px-1.5 min-w-[44px] text-center text-slate-800 font-semibold ltr-num">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(3.0, Number((z + 0.15).toFixed(2))))}
            title={t.zoomIn}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-slate-700 transition cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={resetView}
            title={t.zoomFit}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-slate-700 transition cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Right Actions: Save, Guide, About Us, Import, Export, Language */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        {/* Quick Guide Button */}
        <button
          onClick={() => setActiveTab('guide')}
          className={`hidden sm:flex min-h-[36px] items-center gap-1 px-2.5 text-xs font-semibold rounded-xl border transition cursor-pointer ${
            activeTab === 'guide'
              ? 'bg-sky-50 border-sky-300 text-sky-700'
              : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
          }`}
          title={isFa ? 'راهنمای استفاده از برنامه' : 'User Guide'}
        >
          <BookOpen className="w-3.5 h-3.5 text-sky-600 shrink-0" />
          <span className="hidden xl:inline">{isFa ? 'راهنما' : 'Guide'}</span>
        </button>

        {/* Explicit Save Button & Auto-Save Indicator */}
        <button
          onClick={handleManualSave}
          className={`min-h-[36px] px-2.5 sm:px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer shadow-xs ${
            savedToast
              ? 'bg-zinc-900 border-zinc-900 text-white'
              : isSaving
              ? 'bg-zinc-100 border-zinc-300 text-zinc-900'
              : 'bg-white hover:bg-zinc-100 border-zinc-300 text-black'
          }`}
          title={`${isFa ? 'ذخیره فوری در حافظه محلی دستگاه' : 'Instant Save to device storage'} — ${formatSavedTime(lastSavedAt)}`}
        >
          {savedToast ? (
            <>
              <Check className="w-3.5 h-3.5 text-white shrink-0" />
              <span className="font-extrabold text-white">{isFa ? 'ذخیره شد' : 'Saved'}</span>
            </>
          ) : isSaving ? (
            <>
              <div className="w-3.5 h-3.5 rounded-full border-2 border-black border-t-transparent animate-spin shrink-0" />
              <span className="hidden xs:inline">{isFa ? 'در حال ذخیره...' : 'Saving...'}</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5 text-black shrink-0" />
              <span className="font-extrabold text-black">{t.save}</span>
            </>
          )}
        </button>

        {/* Import Button */}
        <button
          onClick={onOpenImport}
          className="hidden md:flex min-h-[36px] items-center gap-1.5 px-2.5 text-xs font-bold text-black bg-white hover:bg-zinc-100 border border-zinc-300 rounded-xl transition cursor-pointer"
          title={t.import}
        >
          <Upload className="w-3.5 h-3.5 text-black shrink-0" />
          <span className="hidden xl:inline">{t.import}</span>
        </button>

        {/* Export Button - High Impact Solid Black */}
        <button
          onClick={onOpenExport}
          className="min-h-[36px] flex items-center gap-1.5 px-3 text-xs font-extrabold text-white bg-black hover:bg-zinc-800 rounded-xl transition shadow-xs cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0 text-white keep-white" />
          <span className="hidden xs:inline text-white keep-white">{t.export}</span>
        </button>

        {/* About Us Button */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`min-h-[36px] px-2.5 flex items-center gap-1 text-xs font-extrabold rounded-xl border transition cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-black border-black text-white'
              : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-300 text-black'
          }`}
          title={isFa ? 'درباره ما (ابوالفضل ترک - انجمن علمی زمین‌شناسی IKIU)' : 'About Us'}
        >
          <Award className={`w-4 h-4 shrink-0 ${activeTab === 'profile' ? 'text-emerald-400' : 'text-emerald-700'}`} />
          <span className="hidden lg:inline">{isFa ? 'درباره ما' : 'About Us'}</span>
        </button>

        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(language === 'fa' ? 'en' : 'fa')}
          className="min-w-[36px] min-h-[36px] px-2 flex items-center justify-center gap-1 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition cursor-pointer"
          title={t.languageToggle}
        >
          <Globe className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>{language === 'fa' ? 'EN' : 'فا'}</span>
        </button>
      </div>
    </header>
  );
};
