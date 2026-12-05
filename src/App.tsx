/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Professional Stratigraphic Chart & Column Designer
 * Main Application Shell & Mobile-First / Desktop Workspace
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { HomeScreen } from './components/Home/HomeScreen';
import { StratigraphicCanvas } from './components/Canvas/StratigraphicCanvas';
import { LayerManager } from './components/Editor/LayerManager';
import { PropertiesPanel } from './components/Editor/PropertiesPanel';
import { TaxonManager } from './components/Biostrat/TaxonManager';
import { CorrelationManager } from './components/Correlation/CorrelationManager';
import { PatternLibrary } from './components/Lithology/PatternLibrary';
import { PageLayoutEditor } from './components/Layout/PageLayoutEditor';
import { TemplatesCatalog } from './components/Templates/TemplatesCatalog';
import { ProjectManager } from './components/Projects/ProjectManager';
import { ProfileScreen } from './components/Profile/ProfileScreen';
import { ExportModal } from './components/Export/ExportModal';
import { ImportModal } from './components/Import/ImportModal';
import { TestRunnerModal } from './components/Tests/TestRunnerModal';
import { GeologicalUnitConverter } from './components/Tools/GeologicalUnitConverter';
import { Eye, Layers, Sliders, Bug, GitCompare, FileText, Calculator, ArrowRightLeft } from 'lucide-react';

type MobileEditorPane = 'all' | 'canvas' | 'layers' | 'properties';
type MobileSplitPane = 'all' | 'controls' | 'preview';

const AppContent: React.FC = () => {
  const {
    activeTab,
    undo,
    redo,
    selectElement,
    selectedElementId,
    saveCurrentProject,
    setActiveTab,
    language,
    activeSection
  } = useApp();

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [isTestsOpen, setIsTestsOpen] = useState(false);
  const [isConverterOpen, setIsConverterOpen] = useState(false);

  // Unified Studio View filter ('all' shows Canvas + LayerManager + Inspector stacked so scrolling moves everything together)
  const [mobileEditorPane, setMobileEditorPane] = useState<MobileEditorPane>('all');
  const [mobileSplitPane, setMobileSplitPane] = useState<MobileSplitPane>('all');

  // When an element on the canvas is clicked/selected, automatically ensure 'all' or 'properties' pane and scroll to the elevated inspector
  useEffect(() => {
    if (selectedElementId) {
      if (mobileEditorPane === 'layers' || mobileEditorPane === 'canvas') {
        setMobileEditorPane('all');
      }
      setTimeout(() => {
        const el = document.getElementById('studio-inspector-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 70);
    }
  }, [selectedElementId]);

  // Reset split pane to 'all' when switching tabs so everything scrolls together
  useEffect(() => {
    setMobileSplitPane('all');
  }, [activeTab]);

  const scrollToStudioSection = (elementId: string, pane?: MobileEditorPane) => {
    if (pane && mobileEditorPane !== 'all' && mobileEditorPane !== pane) {
      setMobileEditorPane('all');
      setTimeout(() => {
        document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Global Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid intercepting Ctrl+Z when typing inside an input or textarea
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !isInput) {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !isInput) {
        e.preventDefault();
        redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveCurrentProject();
      } else if (e.key === 'Escape') {
        selectElement(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, saveCurrentProject, selectElement]);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#F5F8F6] text-[#17251D] overflow-hidden font-sans select-none sm:select-auto">
      {/* Top Navbar */}
      <Navbar
        onOpenExport={() => setIsExportOpen(true)}
        onOpenImport={() => setIsImportOpen(true)}
        onOpenTests={() => setIsTestsOpen(true)}
      />

      {/* Main Body */}
      <div className="flex flex-1 min-h-0 overflow-hidden relative">
        {/* Desktop Sidebar & Mobile Bottom Navigation */}
        <Sidebar
          onOpenExport={() => setIsExportOpen(true)}
          onOpenImport={() => setIsImportOpen(true)}
          onOpenTests={() => setIsTestsOpen(true)}
        />

        {/* View Switcher based on Active Tab — Unified Vertically Scrollable Workspace */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto overflow-x-hidden scroll-smooth relative bg-[#F5F8F6] touch-pan-y">
          {/* Home Dashboard Tab */}
          {activeTab === 'home' && (
            <HomeScreen
              onOpenExport={() => setIsExportOpen(true)}
              onOpenImport={() => setIsImportOpen(true)}
              onOpenTests={() => setIsTestsOpen(true)}
            />
          )}

          {/* Dedicated User Guide Tab */}
          {activeTab === 'guide' && (
            <HomeScreen
              initialFocusGuide={true}
              onOpenExport={() => setIsExportOpen(true)}
              onOpenImport={() => setIsImportOpen(true)}
              onOpenTests={() => setIsTestsOpen(true)}
            />
          )}

          {/* Dedicated Profile, Settings, About Me & About Us Tab */}
          {activeTab === 'profile' && <ProfileScreen />}

          {/* Stratigraphic Editor Tab — Dedicated to Layers, Chrono/Rock Units & Supplementary Boxes (No Taxa) */}
          {activeTab === 'editor' && (
            <div className="flex flex-col w-full pb-28 md:pb-12">
              {/* Android-Optimized Studio Navigation & Section Jump Bar (Horizontally scrollable on narrow screens) */}
              <div className="flex items-center justify-between bg-white border-b-2 border-zinc-200 px-2.5 sm:px-4 py-2 gap-2 shadow-2xs sticky top-0 z-20">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full">
                  <button
                    onClick={() => {
                      setMobileEditorPane('all');
                      scrollToStudioSection('studio-canvas-section', 'all');
                    }}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      mobileEditorPane === 'all'
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-zinc-100 text-black border border-zinc-300 hover:bg-zinc-200'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{language === 'fa' ? 'نمایش یکپارچه' : 'Unified Studio'}</span>
                  </button>

                  <button
                    onClick={() => scrollToStudioSection('studio-layers-section', 'layers')}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      mobileEditorPane === 'layers'
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-zinc-100 text-black border border-zinc-300 hover:bg-zinc-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {language === 'fa'
                        ? `لایه‌ها و بخش‌بندی سن/دوره (${activeSection?.layers.length || 0})`
                        : `Layers & Chrono Boxes (${activeSection?.layers.length || 0})`}
                    </span>
                  </button>

                  <button
                    onClick={() => scrollToStudioSection('studio-inspector-section', 'properties')}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition relative cursor-pointer ${
                      mobileEditorPane === 'properties' || selectedElementId
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-zinc-100 text-black border border-zinc-300 hover:bg-zinc-200'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>{language === 'fa' ? 'پنل تنظیمات و بخش‌بندی' : 'Inspector & Subdivision'}</span>
                    {selectedElementId && (
                      <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
                    )}
                  </button>

                  {/* Geological Unit Converter Toggle Button */}
                  <button
                    onClick={() => setIsConverterOpen((prev) => !prev)}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      isConverterOpen
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-emerald-50 text-emerald-950 border border-emerald-400 hover:bg-emerald-100'
                    }`}
                    title={
                      language === 'fa'
                        ? 'جعبه‌ابزار مبدل واحدهای چینه‌شناسی (کیلومتر km ⇄ متر m ⇄ سانتی‌متر cm ⇄ میلی‌متر mm)'
                        : 'Stratigraphic Unit Converter Toolbox (km ⇄ m ⇄ cm ⇄ mm)'
                    }
                  >
                    <Calculator className="w-3.5 h-3.5 shrink-0" />
                    <span>{language === 'fa' ? 'مبدل واحدها' : 'Converter'}</span>
                  </button>
                </div>

                <span className="hidden xl:inline-block text-[11px] text-zinc-700 font-extrabold shrink-0">
                  {language === 'fa'
                    ? 'با انتخاب ستون‌های سن/دوره/اپوچ/دوران، می‌توانید آن‌ها را به چند مستطیل مستقل با اندازه دلخواه بخش‌بندی کنید'
                    : 'Click any Era/Period/Epoch/Age column to subdivide it into custom-sized independent rectangles'}
                </span>
              </div>

              {/* 1. Primary Canvas Section (Top of Studio) */}
              {(mobileEditorPane === 'all' || mobileEditorPane === 'canvas') && (
                <section id="studio-canvas-section" className="w-full border-b border-zinc-300">
                  <StratigraphicCanvas
                    onOpenMobileLayers={() => scrollToStudioSection('studio-layers-section', 'layers')}
                    onOpenMobileInspector={() => scrollToStudioSection('studio-inspector-section', 'properties')}
                  />
                </section>
              )}

              {/* 2. Lower Studio Section: Converter Drawer + When element is selected, Inspector Panel appears elevated ABOVE lower sections */}
              <div className="w-full max-w-[1800px] mx-auto px-3 sm:px-5 pt-5 flex flex-col gap-5 items-start">
                {/* Geological Unit Converter Toolbox Drawer */}
                {isConverterOpen && (
                  <div className="w-full animate-fade-in scroll-mt-4">
                    <GeologicalUnitConverter
                      onClose={() => {
                        setIsConverterOpen(false);
                        scrollToStudioSection('studio-canvas-section', 'all');
                      }}
                    />
                  </div>
                )}

                {/* When an element on the canvas is selected: render Inspector Panel FIRST (ABOVE layers) */}
                {selectedElementId ? (
                  <>
                    {(mobileEditorPane === 'all' || mobileEditorPane === 'properties') && (
                      <section
                        id="studio-inspector-section"
                        className="w-full scroll-mt-4 border-2 border-black rounded-2xl shadow-xl bg-white overflow-hidden animate-fade-in"
                      >
                        <div className="bg-zinc-900 text-white text-xs font-bold px-4 py-2.5 flex items-center justify-between border-b border-zinc-800">
                          <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                            <Sliders className="w-4 h-4 text-zinc-300" />
                            <span className="font-extrabold">
                              {language === 'fa'
                                ? '✨ پنل ویرایش و تنظیمات جزء انتخاب‌شده (قرارگرفته بالاتر از قسمت‌های پایینی صفحه جهت دسترسی آسان)'
                                : '✨ Component Inspector (Elevated above lower sections for easy access)'}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => selectElement(null)}
                            className="text-xs px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-extrabold transition cursor-pointer"
                          >
                            {language === 'fa' ? 'بستن پنل و لغو انتخاب' : 'Close / Deselect'}
                          </button>
                        </div>
                        <PropertiesPanel
                          onCloseMobile={() => scrollToStudioSection('studio-canvas-section', 'all')}
                        />
                      </section>
                    )}

                    {(mobileEditorPane === 'all' || mobileEditorPane === 'layers') && (
                      <section
                        id="studio-layers-section"
                        className="w-full scroll-mt-4"
                      >
                        <LayerManager
                          onOpenMobileInspector={() => scrollToStudioSection('studio-inspector-section', 'properties')}
                        />
                      </section>
                    )}
                  </>
                ) : (
                  /* Standard 2-column Grid when no element is specifically selected */
                  <div className="w-full grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                    {(mobileEditorPane === 'all' || mobileEditorPane === 'layers') && (
                      <section
                        id="studio-layers-section"
                        className={`${
                          mobileEditorPane === 'layers' ? 'xl:col-span-12' : 'xl:col-span-7'
                        } w-full scroll-mt-4`}
                      >
                        <LayerManager
                          onOpenMobileInspector={() => scrollToStudioSection('studio-inspector-section', 'properties')}
                        />
                      </section>
                    )}

                    {(mobileEditorPane === 'all' || mobileEditorPane === 'properties') && (
                      <section
                        id="studio-inspector-section"
                        className={`${
                          mobileEditorPane === 'properties' ? 'xl:col-span-12' : 'xl:col-span-5'
                        } w-full scroll-mt-4`}
                      >
                        <PropertiesPanel
                          onCloseMobile={() => scrollToStudioSection('studio-canvas-section', 'all')}
                        />
                      </section>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Biostratigraphy Tab — Dedicated to Taxa, Collinear Alignment, Dotted Connections & Biozones */}
          {activeTab === 'biostrat' && (
            <div className="flex flex-col w-full pb-24 md:pb-10">
              <div className="flex flex-wrap items-center justify-between bg-white border-b border-zinc-200 px-3 py-2 gap-1.5 shrink-0 shadow-xs">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    onClick={() => setMobileSplitPane('all')}
                    className={`py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mobileSplitPane === 'all'
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-zinc-50 text-black border border-zinc-300 hover:bg-zinc-100'
                    }`}
                  >
                    {language === 'fa' ? 'نمایش کامل (بوم + پنل تخصصی تاکسون‌ها)' : 'Unified View (Canvas + Taxa)'}
                  </button>
                  <button
                    onClick={() => setMobileSplitPane('controls')}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mobileSplitPane === 'controls'
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-zinc-50 text-black border border-zinc-300 hover:bg-zinc-100'
                    }`}
                  >
                    <Bug className="w-3.5 h-3.5" />
                    <span>
                      {language === 'fa'
                        ? 'مدیریت تاکسون‌ها، هم‌راستایی و اتصال نقطه‌چین'
                        : 'Taxa, Collinear & Dotted Connections'}
                    </span>
                  </button>
                  <button
                    onClick={() => setMobileSplitPane('preview')}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mobileSplitPane === 'preview'
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-zinc-50 text-black border border-zinc-300 hover:bg-zinc-100'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{language === 'fa' ? 'بوم زیست‌چینه‌شناسی و جابه‌جایی تاکسون‌ها' : 'Biostrat Canvas'}</span>
                  </button>

                  {/* Converter in Biostrat tab */}
                  <button
                    onClick={() => setIsConverterOpen((prev) => !prev)}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isConverterOpen
                        ? 'bg-black text-white shadow-sm'
                        : 'bg-zinc-50 text-black border border-zinc-300 hover:bg-zinc-100'
                    }`}
                    title={
                      language === 'fa'
                        ? 'جعبه‌ابزار مبدل واحدهای چینه‌شناسی (m, cm, km, mm)'
                        : 'Stratigraphic Unit Converter Toolbox'
                    }
                  >
                    <Calculator className="w-3.5 h-3.5 shrink-0" />
                    <span>{language === 'fa' ? 'مبدل واحدها' : 'Unit Converter'}</span>
                  </button>
                </div>

                <span className="hidden xl:inline-block text-[11px] text-zinc-600 font-bold">
                  {language === 'fa'
                    ? 'با کلیک روی تاکسون روی بوم، پنل تنظیمات آن بلافاصله بالاتر از فهرست تاکسون‌ها قرار می‌گیرد'
                    : 'Clicking any taxon opens its editing panel above the lower list for easy editing'}
                </span>
              </div>

              <div className="flex flex-col gap-5 w-full">
                {/* Geological Unit Converter Drawer if open */}
                {isConverterOpen && (
                  <div className="w-full px-3 sm:px-5 animate-fade-in">
                    <GeologicalUnitConverter onClose={() => setIsConverterOpen(false)} />
                  </div>
                )}

                {(mobileSplitPane === 'all' || mobileSplitPane === 'preview') && (
                  <div className="w-full border-b border-slate-800">
                    <StratigraphicCanvas />
                  </div>
                )}

                {/* If an element (e.g. taxon or biozone) is selected on canvas: render PropertiesPanel ABOVE TaxonManager */}
                {selectedElementId && (
                  <div className="w-full px-3 sm:px-5">
                    <div className="w-full border-2 border-indigo-500 rounded-2xl shadow-lg bg-white overflow-hidden animate-fade-in">
                      <div className="bg-indigo-50 text-indigo-900 text-xs font-bold px-4 py-2.5 flex items-center justify-between border-b border-indigo-200">
                        <span className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse" />
                          <Bug className="w-4 h-4 text-indigo-600" />
                          <span>
                            {language === 'fa'
                              ? '✨ پنل ویرایش و تنظیمات جزء انتخاب‌شده (قرارگرفته بالاتر از فهرست تاکسون‌ها)'
                              : '✨ Selected Taxon / Element Inspector (Positioned above lower taxa list)'}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => selectElement(null)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-bold transition cursor-pointer"
                        >
                          {language === 'fa' ? 'بستن پنل' : 'Close'}
                        </button>
                      </div>
                      <PropertiesPanel />
                    </div>
                  </div>
                )}

                {(mobileSplitPane === 'all' || mobileSplitPane === 'controls') && (
                  <div className="w-full">
                    <TaxonManager />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Multi-Section Correlation Tab — Dedicated to Section Correlation Only */}
          {activeTab === 'correlation' && (
            <div className="flex flex-col w-full pb-24 md:pb-10">
              <div className="flex flex-wrap items-center justify-between bg-slate-900 border-b border-slate-800 px-3 py-2 gap-1.5 shrink-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    onClick={() => setMobileSplitPane('all')}
                    className={`py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mobileSplitPane === 'all'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-slate-800/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    {language === 'fa' ? 'نمایش کامل همبستگی مقاطع' : 'Unified Correlation View'}
                  </button>
                  <button
                    onClick={() => setMobileSplitPane('controls')}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mobileSplitPane === 'controls'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-slate-800/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span>{language === 'fa' ? 'تنظیم مقاطع و خطوط تطابق (Tie-Lines)' : 'Sections & Tie-Lines'}</span>
                  </button>
                  <button
                    onClick={() => setMobileSplitPane('preview')}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mobileSplitPane === 'preview'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-slate-800/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{language === 'fa' ? 'بوم تطبیق مقاطع' : 'Correlation Canvas'}</span>
                  </button>
                </div>

                <span className="hidden xl:inline-block text-[11px] text-amber-400">
                  {language === 'fa'
                    ? 'محیط تخصصی همبستگی مقاطع: مختص مدیریت برش‌ها و خطوط تطابق بین مقاطع'
                    : 'Dedicated Correlation Workspace: Focused strictly on multi-section correlation'}
                </span>
              </div>

              <div className="flex flex-col xl:flex-row w-full items-start">
                {(mobileSplitPane === 'all' || mobileSplitPane === 'controls') && (
                  <div className="w-full xl:w-96 border-b xl:border-b-0 xl:border-e border-slate-800 shrink-0">
                    <CorrelationManager />
                  </div>
                )}
                {(mobileSplitPane === 'all' || mobileSplitPane === 'preview') && (
                  <div className="flex-1 w-full min-w-0">
                    <StratigraphicCanvas />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Lithology Pattern Library Tab */}
          {activeTab === 'lithology' && <PatternLibrary />}

          {/* Page & Layout Designer Tab */}
          {activeTab === 'layout' && (
            <div className="flex flex-col w-full pb-24 md:pb-10">
              <div className="flex items-center bg-slate-900 border-b border-slate-800 px-3 py-2 gap-1.5 shrink-0">
                <button
                  onClick={() => setMobileSplitPane('all')}
                  className={`py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    mobileSplitPane === 'all'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-slate-800/70 text-slate-300 hover:text-white'
                  }`}
                >
                  {language === 'fa' ? 'نمایش کامل' : 'Unified View'}
                </button>
                <button
                  onClick={() => setMobileSplitPane('controls')}
                  className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    mobileSplitPane === 'controls'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-slate-800/70 text-slate-300 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{language === 'fa' ? 'تنظیمات صفحه و لِجند پایین نقشه' : 'Sheet & Bottom Legend Settings'}</span>
                </button>
                <button
                  onClick={() => setMobileSplitPane('preview')}
                  className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    mobileSplitPane === 'preview'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-slate-800/70 text-slate-300 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{language === 'fa' ? 'پیش‌نمایش شیت چاپی' : 'Print Sheet Preview'}</span>
                </button>
              </div>

              <div className="flex flex-col xl:flex-row w-full items-start">
                {(mobileSplitPane === 'all' || mobileSplitPane === 'controls') && (
                  <div className="w-full xl:w-96 border-b xl:border-b-0 xl:border-e border-slate-800 shrink-0">
                    <PageLayoutEditor />
                  </div>
                )}
                {(mobileSplitPane === 'all' || mobileSplitPane === 'preview') && (
                  <div className="flex-1 w-full min-w-0">
                    <StratigraphicCanvas />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Scientific Templates Tab */}
          {activeTab === 'templates' && <TemplatesCatalog />}

          {/* Projects Management Tab */}
          {activeTab === 'projects' && <ProjectManager />}

          {/* Import Data Tab (Direct view or modal) */}
          {activeTab === 'import' && (
            <div className="flex-1 flex items-center justify-center p-6">
              <button
                onClick={() => setIsImportOpen(true)}
                className="px-6 py-3.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-bold shadow-lg transition min-h-[48px]"
              >
                {language === 'fa'
                  ? 'بازکردن پنجره ورود داده‌ها (CSV / XLSX / JSON)'
                  : 'Open Data Import Dialog (CSV / XLSX / JSON)'}
              </button>
            </div>
          )}

          {/* Export Tab (Direct view or modal) */}
          {activeTab === 'export' && (
            <div className="flex-1 flex items-center justify-center p-6">
              <button
                onClick={() => setIsExportOpen(true)}
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-lg transition min-h-[48px]"
              >
                {language === 'fa'
                  ? 'بازکردن پنجره خروجی و چاپ (SVG / PNG / PDF)'
                  : 'Open Publication Export Dialog (SVG / PNG / PDF)'}
              </button>
            </div>
          )}

          {/* Tests Tab */}
          {activeTab === 'tests' && (
            <div className="flex-1 flex items-center justify-center p-6">
              <button
                onClick={() => setIsTestsOpen(true)}
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-lg transition min-h-[48px]"
              >
                {language === 'fa'
                  ? 'اجرای آزمون‌های خودکار علمی و محاسباتی'
                  : 'Run Automated Scientific Verification Suite'}
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Global Modals */}
      <ExportModal
        isOpen={isExportOpen || activeTab === 'export'}
        onClose={() => {
          setIsExportOpen(false);
          if (activeTab === 'export') setActiveTab('editor');
        }}
      />

      <ImportModal
        isOpen={isImportOpen || activeTab === 'import'}
        onClose={() => {
          setIsImportOpen(false);
          if (activeTab === 'import') setActiveTab('editor');
        }}
      />

      <TestRunnerModal
        isOpen={isTestsOpen || activeTab === 'tests'}
        onClose={() => {
          setIsTestsOpen(false);
          if (activeTab === 'tests') setActiveTab('editor');
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
