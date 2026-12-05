/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Welcome & Entry Home Screen + Comprehensive Interactive User Guide
 * Guides the user directly to Stratigraphic Design, Biostratigraphy, Section Correlation,
 * Custom Photo Lithology Library, and Researcher Profile / About Us.
 */

import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StratProject } from '../../types/stratigraphy';
import { dbService } from '../../services/db';
import { SCIENTIFIC_TEMPLATES } from '../../constants/templates';
import {
  createDalichaiLithoProject,
  createDalichaiBiostratProject
} from '../../constants/dalichaiPresets';
import {
  PlusCircle,
  Play,
  FolderOpen,
  Layers,
  LayoutTemplate,
  Download,
  Upload,
  CheckCircle2,
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  Compass,
  Sparkles,
  Bug,
  HelpCircle,
  User,
  GitCompare,
  Image as ImageIcon,
  Award,
  BookOpen
} from 'lucide-react';

export const HomeScreen: React.FC<{
  onOpenExport: () => void;
  onOpenImport: () => void;
  onOpenTests: () => void;
  initialFocusGuide?: boolean;
}> = ({ onOpenExport, onOpenImport, onOpenTests, initialFocusGuide = false }) => {
  const {
    project,
    setActiveTab,
    createNewProject,
    loadProject,
    userProfile,
    language
  } = useApp();

  const [savedProjects, setSavedProjects] = useState<StratProject[]>([]);
  const [guideExpanded, setGuideExpanded] = useState<boolean>(true);
  const isFa = language === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  useEffect(() => {
    dbService.getProjects().then((list) => setSavedProjects(list));
  }, [project]);

  useEffect(() => {
    if (initialFocusGuide) {
      setGuideExpanded(true);
      const el = document.getElementById('strati-user-guide-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [initialFocusGuide]);

  const handleCreateCalibrationProject = () => {
    const rawBeds = [
      {
        id: 'cal_1',
        name: isFa ? 'لایه ۱ (ماسه سنگ قاعده‌ای)' : 'Layer 1 (Basal Sandstone)',
        lithologyId: 'sandstone',
        thickness: 0.5,
        bottomElevation: 0,
        topElevation: 0.5,
        weatheringProfile: 0.75,
        color: '#fffbeb',
        bottomContact: 'erosional' as const,
        topContact: 'sharp' as const,
        description: '0.5m fine sandstone'
      },
      {
        id: 'cal_2',
        name: isFa ? 'لایه ۲ (شیل خاکستری)' : 'Layer 2 (Grey Shale)',
        lithologyId: 'shale',
        thickness: 1.0,
        bottomElevation: 0.5,
        topElevation: 1.5,
        weatheringProfile: 0.4,
        color: '#e6ebed',
        bottomContact: 'sharp' as const,
        topContact: 'gradational' as const,
        description: '1.0m fissile marine shale'
      },
      {
        id: 'cal_3',
        name: isFa ? 'لایه ۳ (سنگ آهک ضخیم‌لایه)' : 'Layer 3 (Thick Limestone)',
        lithologyId: 'limestone',
        thickness: 2.0,
        bottomElevation: 1.5,
        topElevation: 3.5,
        weatheringProfile: 0.9,
        color: '#f7f6f0',
        bottomContact: 'gradational' as const,
        topContact: 'sharp' as const,
        description: '2.0m cliff-forming bioclastic limestone'
      },
      {
        id: 'cal_4',
        name: isFa ? 'لایه ۴ (مارن سبز)' : 'Layer 4 (Greenish Marl)',
        lithologyId: 'marl',
        thickness: 0.75,
        bottomElevation: 3.5,
        topElevation: 4.25,
        weatheringProfile: 0.5,
        color: '#eef2ea',
        bottomContact: 'sharp' as const,
        topContact: 'wavy' as const,
        description: '0.75m soft pelagic marl'
      },
      {
        id: 'cal_5',
        name: isFa ? 'لایه ۵ (دولومیت راس)' : 'Layer 5 (Top Dolostone)',
        lithologyId: 'dolostone',
        thickness: 1.5,
        bottomElevation: 4.25,
        topElevation: 5.75,
        weatheringProfile: 0.85,
        color: '#fdf6ea',
        bottomContact: 'wavy' as const,
        topContact: 'sharp' as const,
        description: '1.5m massive dolostone'
      }
    ].map((b, idx) => ({ ...b, order: idx }));

    const baseTemplate = SCIENTIFIC_TEMPLATES[2].createProject();
    const calProj: StratProject = {
      ...baseTemplate,
      id: `proj_cal_${Date.now()}`,
      title: isFa ? 'ستون استاندارد ۵ لایه (مجموع ۵٫۷۵ متر)' : '5-Layer Calibration Column (5.75m Total)',
      unit: 'm',
      sections: [
        {
          ...baseTemplate.sections[0],
          id: 'sec_cal_1',
          name: isFa ? 'مقطع استاندارد (۰٫۵ تا ۱٫۵ متر)' : 'Calibration Section (0.5m - 1.5m beds)',
          unit: 'm',
          layers: rawBeds,
          samples: [
            {
              id: 's_cal_1',
              number: 'S-01',
              name: 'Basal Sand',
              elevation: 0.25,
              type: 'thin_section',
              symbol: 'circle',
              color: '#dc2626'
            },
            {
              id: 's_cal_2',
              number: 'S-02',
              name: 'Main Limestone',
              elevation: 2.5,
              type: 'microfossil',
              symbol: 'square',
              color: '#2563eb'
            },
            {
              id: 's_cal_3',
              number: 'S-03',
              name: 'Top Dolomite',
              elevation: 5.0,
              type: 'geochem',
              symbol: 'triangle',
              color: '#16a34a'
            }
          ]
        }
      ],
      activeSectionId: 'sec_cal_1',
      layout: {
        ...baseTemplate.layout,
        title: isFa ? 'ستون چینه‌شناسی مقیاس‌دار (۵٫۷۵ متر)' : 'Scaled Stratigraphic Column (5.75 m)',
        legendPosition: 'bottom',
        legendLanguage: 'both',
        scaleInterval: 1
      }
    };

    loadProject(calProj);
    setActiveTab('editor');
  };

  const handleLoadDalichaiLitho = () => {
    loadProject(createDalichaiLithoProject());
    setActiveTab('editor');
  };

  const handleLoadDalichaiBiostrat = () => {
    loadProject(createDalichaiBiostratProject());
    setActiveTab('biostrat');
  };

  const totalBedsInCurrent = project.sections.reduce((acc, s) => acc + s.layers.length, 0);
  const activeSec =
    project.sections.find((s) => s.id === project.activeSectionId) || project.sections[0];
  const currentTotalThick = activeSec
    ? activeSec.layers.reduce((acc, l) => acc + l.thickness, 0)
    : 0;

  return (
    <div className="flex-1 bg-[#F5F8F6] p-4 sm:p-6 md:p-8 text-[#17251D]">
      <div className="max-w-6xl mx-auto space-y-6 pb-20 md:pb-10">
        {/* ============================================================
            1. WELCOME & ONBOARDING HERO BANNER (Black & White Modern Theme)
           ============================================================ */}
        <div className="relative overflow-hidden bg-white border-2 border-black rounded-3xl p-5 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-black shadow-md shrink-0 bg-black">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/file_00000000340482308f8b5d25bc35519b_fbf16ba5.png`}
                    alt="لوگوی رسمی برنامه چینک"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black text-white text-[11px] sm:text-xs font-extrabold">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                      <span>{isFa ? 'نرم‌افزار تخصصی چینک (Chinek)' : 'Chinek Stratigraphic Studio'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-zinc-100 border border-zinc-300 text-black text-[11px] sm:text-xs font-bold">
                      <Award className="w-3.5 h-3.5 shrink-0 text-[#276749]" />
                      <span>
                        {isFa
                          ? 'دستاورد انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)'
                          : 'Geological Society of Imam Khomeini International University'}
                      </span>
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-black leading-snug">
                    {isFa
                      ? 'به سامانه تخصصی طراحی چینه‌شناسی، زیست‌چینه‌شناسی و همبستگی مقاطع (چینک) خوش آمدید'
                      : 'Welcome to Chinek — Modular Stratigraphic & Biostratigraphic Studio'}
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-medium">
                {isFa
                  ? 'در این محیط ماژولار می‌توانید ستون‌های چینه‌شناسی، باکس‌های دوره و سن، لایه‌های اختصاصی با عکس دلخواه، چارت تاکسون‌های هم‌راستا با اتصال نقطه‌چین، همبستگی مقاطع و لجند پایین نقشه (فارسی، انگلیسی یا ترکیبی) را با بالاترین استاندارد مقالات علمی طراحی کنید.'
                  : 'Design modular stratigraphic logs, custom photo-textured beds, collinear fossil range charts with dotted connections, multi-section correlations, and customizable bottom legends.'}
              </p>

              {/* Specialized Workspace Quick Navigation Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  onClick={() => setActiveTab('editor')}
                  className="min-h-[46px] px-6 py-2.5 bg-black hover:bg-zinc-800 active:bg-zinc-900 text-white rounded-2xl font-extrabold text-sm sm:text-base flex items-center gap-2 transition cursor-pointer shadow-xs"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>
                    {isFa
                      ? 'ورود به بخش طراحی چینه‌شناسی (شروع کار)'
                      : 'Enter Stratigraphic Design Studio'}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('biostrat')}
                  className="min-h-[46px] px-4 py-2.5 bg-white hover:bg-zinc-100 text-black border border-zinc-300 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer"
                >
                  <Bug className="w-4 h-4" />
                  <span>{isFa ? 'بخش تخصصی زیست‌چینه‌شناسی (تاکسون‌ها)' : 'Biostratigraphy Studio'}</span>
                </button>

                <button
                  onClick={() => setActiveTab('correlation')}
                  className="min-h-[46px] px-4 py-2.5 bg-white hover:bg-[#E0EEE5] text-[#276749] border border-[#D7E2DA] rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer"
                >
                  <GitCompare className="w-4 h-4" />
                  <span>{isFa ? 'بخش همبستگی مقاطع' : 'Section Correlation'}</span>
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className="min-h-[46px] px-4 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer"
                >
                  <Award className="w-4 h-4 text-[#276749]" />
                  <span>{isFa ? 'درباره ما و انجمن زمین‌شناسی' : 'About Us'}</span>
                </button>
              </div>
            </div>

            {/* Quick Summary Box */}
            <div className="bg-[#EAF2ED] border border-[#D7E2DA] rounded-2xl p-4 sm:p-5 lg:w-72 shrink-0 space-y-3">
              <div className="text-xs font-bold text-[#276749] flex items-center justify-between">
                <span>{isFa ? 'پروژه آماده روی بوم:' : 'Active Workspace:'}</span>
                <span className="font-mono text-[#5F7065]">
                  {totalBedsInCurrent} {isFa ? 'لایه' : 'beds'}
                </span>
              </div>
              <div className="text-sm font-bold text-[#17251D] truncate">{project.title}</div>
              <div className="text-xs text-[#46564C]">
                {isFa
                  ? `ضخامت کل: ${currentTotalThick.toFixed(2)} ${project.unit} • لجند پایین نقشه`
                  : `Total: ${currentTotalThick.toFixed(2)} ${project.unit} • Bottom Legend`}
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById('strati-user-guide-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-[#E0EEE5] border border-[#D7E2DA] text-[#276749] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{isFa ? 'مشاهده راهنمای استفاده از برنامه' : 'View User Guide'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================
            2. COMPREHENSIVE INTERACTIVE USER GUIDE (Clean Light Cards)
           ============================================================ */}
        <div
          id="strati-user-guide-section"
          className="bg-white border border-[#D7E2DA] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E6ECE8]">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749]">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#17251D]">
                  {isFa
                    ? 'راهنمای جامع استفاده از برنامه (گام‌به‌گام برای تمام بخش‌های تخصصی)'
                    : 'Comprehensive Step-by-Step User Guide'}
                </h2>
                <p className="text-xs text-[#5F7065]">
                  {isFa
                    ? 'هر بخش از برنامه دارای ابزارهای اختصاصی خود است تا محیط طراحی کاملاً منظم و حرفه‌ای باشد'
                    : 'Each workspace is specialized for its geological task'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setGuideExpanded((prev) => !prev)}
              className="px-3 py-1.5 rounded-xl bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] text-xs font-bold cursor-pointer transition"
            >
              {guideExpanded
                ? isFa
                  ? 'جمع کردن راهنما'
                  : 'Collapse Guide'
                : isFa
                ? 'باز کردن راهنمای کامل'
                : 'Expand Guide'}
            </button>
          </div>

          {guideExpanded && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
              {/* Step 1: Stratigraphic Design */}
              <div className="p-4 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EAF2ED] text-[#276749] font-bold text-xs border border-[#D7E2DA]">
                    {isFa ? '۱. بخش طراحی چینه (Strat Editor)' : '1. Stratigraphic Design'}
                  </span>
                  <h3 className="font-bold text-[#17251D]">
                    {isFa
                      ? 'افزودن لایه‌ها و باکس‌های دوره، سن و سازند (بدون تاکسون)'
                      : 'Layers & Chrono/Rock Boxes (No Taxa)'}
                  </h3>
                  <p className="text-[#46564C] text-xs leading-relaxed">
                    {isFa
                      ? 'در این بخش فقط ابزارهای مربوط به لایه‌های رسوبی، باکس‌های زمانی (Period، Series/Epoch، Stage/Age و سازند در سمت چپ ستون)، نمونه‌ها و محور ضخامت فعال هستند. ضخامت لایه‌ها را می‌توانید به متر (m)، سانتی‌متر (cm) یا میلی‌متر (mm) تنظیم کنید.'
                      : 'Add beds, left-side Period/Epoch/Age/Formation boxes, and samples with m, cm, or mm units.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('editor')}
                  className="mt-2 w-full py-2 rounded-xl bg-[#276749] hover:bg-[#20543B] text-white font-bold text-xs transition cursor-pointer"
                >
                  {isFa ? 'رفتن به طراحی چینه ←' : 'Go to Strat Editor →'}
                </button>
              </div>

              {/* Step 2: Biostratigraphy */}
              <div className="p-4 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EAF2ED] text-[#276749] font-bold text-xs border border-[#D7E2DA]">
                    {isFa ? '۲. بخش تخصصی زیست‌چینه‌شناسی' : '2. Specialized Biostratigraphy'}
                  </span>
                  <h3 className="font-bold text-[#17251D]">
                    {isFa
                      ? 'افزودن انواع تاکسون‌ها، هم‌راستاسازی و اتصال نقطه‌چین'
                      : 'Taxa, Collinear Alignment & Dotted Links'}
                  </h3>
                  <p className="text-[#46564C] text-xs leading-relaxed">
                    {isFa
                      ? 'در این بخش فقط ابزارهای تاکسون فعال است. می‌توانید انواع فرامینیفر، آمونیت، نانوفسیل و... را اضافه کنید، دو تاکسون را در یک راستای عمودی قرار دهید و آن‌ها را با خط نقطه‌چین به هم وصل کنید. واحد طول تاکسون نیز به متر، سانتی‌متر و میلی‌متر قابل انتخاب است.'
                      : 'Add diverse fossil groups, align two or more taxa in the exact same vertical line, and connect them with dotted lines.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('biostrat')}
                  className="mt-2 w-full py-2 rounded-xl bg-[#276749] hover:bg-[#20543B] text-white font-bold text-xs transition cursor-pointer"
                >
                  {isFa ? 'رفتن به زیست‌چینه‌شناسی ←' : 'Go to Biostratigraphy →'}
                </button>
              </div>

              {/* Step 3: Section Correlation */}
              <div className="p-4 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EAF2ED] text-[#276749] font-bold text-xs border border-[#D7E2DA]">
                    {isFa ? '۳. بخش همبستگی مقاطع (Correlation)' : '3. Section Correlation'}
                  </span>
                  <h3 className="font-bold text-[#17251D]">
                    {isFa
                      ? 'مقایسه چند مقطع و رسم خطوط تطابق چینه‌شناسی'
                      : 'Multi-Section Tie-Line Correlation'}
                  </h3>
                  <p className="text-[#46564C] text-xs leading-relaxed">
                    {isFa
                      ? 'در این بخش فقط ابزارهای مربوط به همبستگی مقاطع فعال است. می‌توانید مقاطع جدید اضافه کنید و مرزهای هم‌زمان، سطوح غرقاب یا ناپیوستگی‌ها را با خطوط تطابق (ممتد، خط‌چین یا نقطه‌چین) به هم متصل کنید.'
                      : 'Dedicated exclusively to comparing multiple sections and drawing stratigraphic tie-lines.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('correlation')}
                  className="mt-2 w-full py-2 rounded-xl bg-[#276749] hover:bg-[#20543B] text-white font-bold text-xs transition cursor-pointer"
                >
                  {isFa ? 'رفتن به همبستگی مقاطع ←' : 'Go to Correlation →'}
                </button>
              </div>

              {/* Step 4: Bottom Legend Language */}
              <div className="p-4 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EAF2ED] text-[#276749] font-bold text-xs border border-[#D7E2DA]">
                    {isFa ? '۴. لجند پایین نقشه (سه حالت زبانی)' : '4. Bottom Legend Language'}
                  </span>
                  <h3 className="font-bold text-[#17251D]">
                    {isFa
                      ? 'لجند همیشه پایین نقشه (فارسی، انگلیسی یا ترکیبی)'
                      : 'Bottom Legend: Persian, English, or Bilingual'}
                  </h3>
                  <p className="text-[#46564C] text-xs leading-relaxed">
                    {isFa
                      ? 'راهنمای لیتولوژی (Legend) به صورت استاندارد در پایین نقشه قرار دارد و از نوار بالای بوم یا تنظیمات صفحه می‌توانید زبان آن را بین «کاملاً فارسی»، «کاملاً انگلیسی» یا «ترکیبی (فارسی + EN)» تغییر دهید.'
                      : 'The Legend is placed at the bottom of the chart and can be switched between Pure Persian, Pure English, or Combined Bilingual.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('layout')}
                  className="mt-2 w-full py-2 rounded-xl bg-white hover:bg-[#E0EEE5] text-[#276749] border border-[#D7E2DA] font-bold text-xs transition cursor-pointer"
                >
                  {isFa ? 'تنظیمات لجند و صفحه ←' : 'Legend & Page Settings →'}
                </button>
              </div>

              {/* Step 5: Custom Photo Lithology */}
              <div className="p-4 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EAF2ED] text-[#276749] font-bold text-xs border border-[#D7E2DA]">
                    {isFa ? '۵. کتابخانه لیتولوژی با عکس اختصاصی' : '5. Custom Photo Lithology'}
                  </span>
                  <h3 className="font-bold text-[#17251D]">
                    {isFa
                      ? 'ساخت لایه اختصاصی با بارگذاری عکس و افزودن به بوم'
                      : 'Upload Custom Photo for Lithology Layers'}
                  </h3>
                  <p className="text-[#46564C] text-xs leading-relaxed">
                    {isFa
                      ? 'در بخش «کتابخانه لیتولوژی»، روی «+ ساخت لایه اختصاصی با عکس» بزنید، عکس دلخواه خود را وارد کنید و با یک کلیک آن لایه را مستقیماً روی بوم طراحی بیاورید.'
                      : 'Upload any rock texture or outcrop photo in the Lithology Library and add it directly to the canvas as a layer.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('lithology')}
                  className="mt-2 w-full py-2 rounded-xl bg-white hover:bg-[#E0EEE5] text-[#276749] border border-[#D7E2DA] font-bold text-xs transition cursor-pointer"
                >
                  {isFa ? 'ورود به کتابخانه لیتولوژی ←' : 'Open Lithology Library →'}
                </button>
              </div>

              {/* Step 6: About Us */}
              <div className="p-4 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#EAF2ED] text-[#276749] font-bold text-xs border border-[#D7E2DA]">
                    {isFa ? '۶. درباره ما و انجمن زمین‌شناسی' : '6. About Us & Geological Society'}
                  </span>
                  <h3 className="font-bold text-[#17251D]">
                    {isFa
                      ? 'معرفی سازنده برنامه، پیج و کانال تلگرام انجمن'
                      : 'Creator Credits & Society Social Channels'}
                  </h3>
                  <p className="text-[#46564C] text-xs leading-relaxed">
                    {isFa
                      ? 'در بخش «درباره ما» معرفی سازنده اثر (ابوالفضل ترک، دبیر انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی) و آیدی پیج و کانال تلگرام انجمن قرار دارد.'
                      : 'View the official About Us section crediting Abolfazl Tork (IKIU Geological Society) and the society social channels.'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('profile')}
                  className="mt-2 w-full py-2 rounded-xl bg-white hover:bg-[#E0EEE5] text-[#276749] border border-[#D7E2DA] font-bold text-xs transition cursor-pointer"
                >
                  {isFa ? 'مشاهده درباره ما ←' : 'Open About Us →'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Highlighted Publication Presets (Dalichai Formation Figures 1 & 2) */}
        <div className="bg-white border border-[#D7E2DA] rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[#276749] font-bold text-sm sm:text-base">
            <Sparkles className="w-5 h-5 shrink-0" />
            <span>
              {isFa
                ? 'نمودارهای آماده مقاله علمی سازند دلیچای (ژوراسیک میانی — البرز)'
                : 'Featured Publication Figures — Dalichai Formation (Middle Jurassic)'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl p-4 flex flex-col justify-between gap-3">
              <div>
                <h3 className="font-bold text-[#17251D] text-base">
                  {isFa
                    ? '۱. ستون سنگ‌چینه‌شناسی سازند دلیچای + لجند پایین نقشه (شکل ۱)'
                    : '1. Dalichai Fm. Lithostratigraphic Column & Bottom Legend'}
                </h3>
                <p className="text-xs text-[#46564C] mt-1 leading-relaxed">
                  {isFa
                    ? 'شامل ستون Series (ژوراسیک میانی)، Rock Unit (شمشک، دلیچای ۴۸ متر، لار) در سمت چپ ستون، ۲۱ تیک نمونه، نیمرخ هوازدگی لوب‌دار مارن و آهک رسی و لجند پایین نقشه.'
                    : 'Includes left-side Series & Rock Unit (Shemshak, Dalichai 48m, Lar), 21 sample ticks, scalloped marl/limestone profile, and bottom Legend.'}
                </p>
              </div>
              <button
                onClick={handleLoadDalichaiLitho}
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>
                  {isFa
                    ? 'بارگذاری در بخش طراحی چینه (شکل ۱)'
                    : 'Load in Stratigraphic Editor (Fig. 1)'}
                </span>
              </button>
            </div>

            <div className="bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl p-4 flex flex-col justify-between gap-3">
              <div>
                <h3 className="font-bold text-[#17251D] text-base">
                  {isFa
                    ? '۲. چارت زیست‌چینه‌شناسی داینوفلاژله‌های سازند دلیچای (شکل ۲)'
                    : '2. Dalichai Fm. Dinoflagellate Range Chart (26 Taxa)'}
                </h3>
                <p className="text-xs text-[#46564C] mt-1 leading-relaxed">
                  {isFa
                    ? 'شامل ستون‌های Epoch، Age (باژوسین پسین، باتونین، کالووین)، Rock Unit در سمت چپ، ستون لیتولوژی، پراکندگی ۲۶ گونه داینوفلاژله و ۴ بیوزون.'
                    : 'Includes left-side Epoch, Age, Rock Unit, Lithology, 26 dinoflagellate species, and 4 Biozones.'}
                </p>
              </div>
              <button
                onClick={handleLoadDalichaiBiostrat}
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
              >
                <Bug className="w-4 h-4 shrink-0" />
                <span>
                  {isFa
                    ? 'بارگذاری در بخش زیست‌چینه‌شناسی (شکل ۲)'
                    : 'Load in Biostratigraphy Studio (Fig. 2)'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Essential Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. Continue Recent Project */}
          <div className="bg-white border border-[#D7E2DA] rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#276749] bg-[#EAF2ED] border border-[#D7E2DA] px-2.5 py-1 rounded-lg">
                  {isFa ? 'پروژه فعال اخیر' : 'Active Project'}
                </span>
                <span className="text-xs text-[#5F7065] ltr-num font-mono">
                  {totalBedsInCurrent} {isFa ? 'لایه' : 'beds'} • {currentTotalThick.toFixed(2)}{' '}
                  {project.unit}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#17251D] break-words">{project.title}</h2>
              <p className="text-sm text-[#46564C]">
                {isFa
                  ? `مقطع فعال: ${activeSec?.name || '-'} (${project.sections.length} مقطع)`
                  : `Active Section: ${activeSec?.name || '-'} (${project.sections.length} sections)`}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('editor')}
              className="w-full min-h-[46px] px-4 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-sm flex items-center justify-between transition cursor-pointer shadow-xs"
            >
              <span>{isFa ? 'ادامه طراحی این پروژه' : 'Continue Editing Project'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* 2. Create New Stratigraphic Column / Project */}
          <div className="bg-white border border-[#D7E2DA] rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749]">
                <PlusCircle className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#17251D]">
                {isFa ? 'رسم ستون چینه‌شناسی جدید' : 'Draw New Stratigraphic Column'}
              </h2>
              <p className="text-sm text-[#46564C]">
                {isFa
                  ? 'باز کردن یک صفحه سفید خام در بوم بدون هیچ لایه از پیش تعیین‌شده و تعریف لایه‌ها از ابتدا.'
                  : 'Open a blank white sheet on the canvas with no pre-existing layers and build from scratch.'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => {
                  createNewProject(isFa ? 'ستون چینه‌شناسی جدید' : 'New Stratigraphic Column');
                  setActiveTab('editor');
                }}
                className="flex-1 min-h-[46px] px-3 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span>{isFa ? 'ستون چینه‌شناسی جدید' : 'New Blank Column'}</span>
              </button>
              <button
                onClick={handleCreateCalibrationProject}
                className="flex-1 min-h-[46px] px-3 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#276749] shrink-0" />
                <span>{isFa ? 'ستون نمونه ۵ لایه' : '5-Bed Sample'}</span>
              </button>
            </div>
          </div>

          {/* 3. Custom Photo Lithology Library */}
          <div className="bg-white border border-[#D7E2DA] rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749]">
                <ImageIcon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#17251D]">
                {isFa ? 'کتابخانه لیتولوژی + لایه با عکس' : 'Lithology Library + Photo Layers'}
              </h2>
              <p className="text-sm text-[#46564C]">
                {isFa
                  ? 'افزودن لایه اختصاصی با بارگذاری عکس دلخواه، ویرایش ۲۱ پترن استاندارد و افزودن مستقیم به بوم.'
                  : 'Create custom layers by uploading photos, customize 21 standard patterns, and add directly to canvas.'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('lithology')}
                className="flex-1 min-h-[46px] px-3 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
              >
                <ImageIcon className="w-4 h-4 shrink-0" />
                <span>{isFa ? 'کتابخانه لیتولوژی و عکس' : 'Lithology & Photo Studio'}</span>
              </button>
              <button
                onClick={onOpenTests}
                className="min-h-[46px] px-3 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 shrink-0 text-[#276749]" />
                <span>{isFa ? 'آزمون‌ها' : 'Tests'}</span>
              </button>
            </div>
          </div>

          {/* 4. Open Saved Projects */}
          <div className="bg-white border border-[#D7E2DA] rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749]">
                <FolderOpen className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#17251D]">
                {isFa ? 'پروژه‌های ذخیره‌شده' : 'Saved Projects'} ({savedProjects.length})
              </h2>
              <p className="text-sm text-[#46564C]">
                {isFa
                  ? 'مشاهده، بازگشایی، تکثیر یا تهیه فایل پشتیبان از پروژه‌های موجود در دستگاه.'
                  : 'Browse, open, duplicate, or back up your locally stored projects.'}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('projects')}
              className="w-full min-h-[46px] px-4 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] rounded-xl font-bold text-sm flex items-center justify-between transition cursor-pointer"
            >
              <span>{isFa ? 'مدیریت پروژه‌های ذخیره‌شده' : 'Open Saved Projects'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* 5. Ready Scientific Templates */}
          <div className="bg-white border border-[#D7E2DA] rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749]">
                <LayoutTemplate className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#17251D]">
                {isFa ? '۱۰ قالب آماده علمی' : '10 Scientific Templates'}
              </h2>
              <p className="text-sm text-[#46564C]">
                {isFa
                  ? 'قالب‌های استاندارد ستون لیتولوژی، زیست‌چینه‌شناسی، همبستگی مقاطع و شکل مقاله.'
                  : 'Ready-to-use templates for lithology, biostratigraphy, correlation, and theses.'}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('templates')}
              className="w-full min-h-[46px] px-4 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] rounded-xl font-bold text-sm flex items-center justify-between transition cursor-pointer"
            >
              <span>{isFa ? 'مشاهده و انتخاب قالب‌ها' : 'Browse Templates'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* 6. Export & Output Center */}
          <div className="bg-white border border-[#D7E2DA] rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] flex items-center justify-center text-[#276749]">
                <Download className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#17251D]">
                {isFa ? 'خروجی SVG، PNG و PDF' : 'Export SVG, PNG & PDF'}
              </h2>
              <p className="text-sm text-[#46564C]">
                {isFa
                  ? 'دریافت خروجی برداری قابل ویرایش، تصویر با وضوح بالا (300/600 DPI) و سند چاپی.'
                  : 'Download editable vector SVG, high-resolution PNG, or print-ready PDF.'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onOpenExport}
                className="flex-1 min-h-[46px] px-3 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{isFa ? 'دریافت خروجی' : 'Export Chart'}</span>
              </button>
              <button
                onClick={onOpenImport}
                className="flex-1 min-h-[46px] px-3 py-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#17251D] border border-[#D7E2DA] rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Upload className="w-4 h-4 shrink-0 text-[#276749]" />
                <span>{isFa ? 'ورود فایل' : 'Import File'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
