/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Responsive Navigation (Crisp White Desktop Sidebar + Compact Mobile Bottom Nav & Drawer)
 */

import React, { useState } from 'react';
import { useApp, NavTab } from '../context/AppContext';
import {
  Home,
  FolderKanban,
  Edit3,
  Dna,
  GitCompare,
  Grid,
  LayoutTemplate,
  FileText,
  Download,
  Upload,
  FlaskConical,
  Menu,
  X,
  BookOpen,
  UserCircle2,
  Award
} from 'lucide-react';

interface NavItem {
  id: NavTab;
  labelFa: string;
  shortFa: string;
  labelEn: string;
  shortEn: string;
  icon: React.FC<{ className?: string }>;
}

export const Sidebar: React.FC<{
  onOpenExport: () => void;
  onOpenImport: () => void;
  onOpenTests: () => void;
}> = ({ onOpenExport, onOpenImport, onOpenTests }) => {
  const { activeTab, setActiveTab, language, userProfile } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isFa = language === 'fa';

  const navItems: NavItem[] = [
    {
      id: 'home',
      labelFa: 'خانه و خوش‌آمدگویی',
      shortFa: 'خانه',
      labelEn: 'Home & Welcome',
      shortEn: 'Home',
      icon: Home
    },
    {
      id: 'editor',
      labelFa: 'طراحی چینه‌شناسی',
      shortFa: 'طراحی چینه',
      labelEn: 'Stratigraphic Design',
      shortEn: 'Strat',
      icon: Edit3
    },
    {
      id: 'biostrat',
      labelFa: 'زیست‌چینه‌شناسی (تاکسون)',
      shortFa: 'زیست‌چینه',
      labelEn: 'Biostratigraphy (Taxa)',
      shortEn: 'Biostrat',
      icon: Dna
    },
    {
      id: 'correlation',
      labelFa: 'همبستگی مقاطع',
      shortFa: 'همبستگی',
      labelEn: 'Section Correlation',
      shortEn: 'Correlate',
      icon: GitCompare
    },
    {
      id: 'lithology',
      labelFa: 'کتابخانه لیتولوژی (+عکس)',
      shortFa: 'لیتولوژی',
      labelEn: 'Litho Library (+Photo)',
      shortEn: 'Litho',
      icon: Grid
    },
    {
      id: 'layout',
      labelFa: 'چیدمان و لِجند صفحه',
      shortFa: 'چیدمان',
      labelEn: 'Layout & Legend',
      shortEn: 'Layout',
      icon: FileText
    },
    {
      id: 'templates',
      labelFa: 'قالب‌های آماده',
      shortFa: 'قالب‌ها',
      labelEn: 'Templates',
      shortEn: 'Templates',
      icon: LayoutTemplate
    },
    {
      id: 'projects',
      labelFa: 'پروژه‌ها',
      shortFa: 'پروژه‌ها',
      labelEn: 'Projects',
      shortEn: 'Projects',
      icon: FolderKanban
    },
    {
      id: 'guide',
      labelFa: 'راهنمای استفاده',
      shortFa: 'راهنما',
      labelEn: 'User Guide',
      shortEn: 'Guide',
      icon: BookOpen
    },
    {
      id: 'profile',
      labelFa: 'درباره ما',
      shortFa: 'درباره ما',
      labelEn: 'About Us',
      shortEn: 'About Us',
      icon: Award
    }
  ];

  // Primary 4 compact mobile tabs + 5th "More" button (fits 100% cleanly on 320px-430px phone screens)
  const primaryMobileTabs: NavItem[] = [
    navItems[0], // Home
    navItems[1], // Editor
    navItems[2], // Biostrat
    navItems[9]  // About Us
  ];

  return (
    <>
      {/* Desktop Sidebar (Crisp Modern White) */}
      <aside className="hidden md:flex md:w-56 lg:w-64 bg-white border-e border-slate-200 flex-col justify-between py-3 shrink-0 select-none z-20 shadow-[2px_0_12px_rgba(15,23,42,0.03)]">
        <nav className="space-y-1 px-2.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const label = isFa ? item.labelFa : item.labelEn;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs lg:text-sm transition cursor-pointer ${
                  isActive
                    ? 'bg-black text-white border border-black font-extrabold shadow-xs'
                    : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
                }`}
              >
                <Icon
                  className={`w-4 h-4 lg:w-4.5 lg:h-4.5 shrink-0 ${
                    isActive ? 'text-white' : 'text-zinc-500'
                  }`}
                />
                <span className="truncate">{label}</span>
              </button>
            );
          })}

          <div className="my-2 border-t border-zinc-200 pt-2 space-y-1">
            <button
              onClick={onOpenImport}
              className="w-full min-h-[38px] flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs lg:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <Upload className="w-4 h-4 text-sky-600 shrink-0" />
              <span className="truncate">{isFa ? 'ورود داده (Excel/CSV)' : 'Import Data'}</span>
            </button>
            <button
              onClick={onOpenExport}
              className="w-full min-h-[38px] flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs lg:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <Download className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{isFa ? 'خروجی‌ها (SVG/PDF)' : 'Export & Print'}</span>
            </button>
            <button
              onClick={onOpenTests}
              className="w-full min-h-[38px] flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs lg:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <FlaskConical className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="truncate">{isFa ? 'آزمون‌های صحت سیستم' : 'Verification Tests'}</span>
            </button>
          </div>
        </nav>

        {/* Creator Credit & Society Channels Footer */}
        <div className="px-3 pt-2.5 border-t border-slate-200 space-y-2">
          <button
            onClick={() => setActiveTab('profile')}
            className="w-full p-2.5 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-300 flex items-center gap-2.5 text-start transition cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold text-black truncate">
                {isFa ? 'درباره ما و انجمن زمین‌شناسی' : 'About Us & Geological Society'}
              </div>
              <div className="text-[10px] text-emerald-800 font-bold truncate">
                {isFa ? 'ابوالفضل ترک — دبیر انجمن IKIU' : 'Abolfazl Tork — IKIU Geological Society'}
              </div>
              {(userProfile.societyPageId || userProfile.societyTelegramId) && (
                <div className="text-[9px] font-mono text-zinc-600 truncate mt-0.5" dir="ltr">
                  {[userProfile.societyPageId, userProfile.societyTelegramId].filter(Boolean).join(' • ')}
                </div>
              )}
            </div>
          </button>
        </div>
      </aside>

      {/* Compact Mobile Bottom Navigation Bar (Sleek White & Emerald Green Theme - 52px height so all icons & labels show completely on phones) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 h-13 bg-white/98 backdrop-blur-lg border-t border-zinc-200 grid grid-cols-5 items-center px-1 py-0.5 z-40 select-none shadow-[0_-2px_12px_rgba(0,0,0,0.06)]"
      >
        {primaryMobileTabs.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id && !mobileMenuOpen;
          const label = isFa ? item.shortFa : item.shortEn;

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`h-11 mx-0.5 px-0.5 flex flex-col items-center justify-center gap-0.5 rounded-xl transition cursor-pointer ${
                isActive
                  ? 'bg-black text-white font-extrabold shadow-xs'
                  : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
              }`}
            >
              <Icon
                className={`w-4.5 h-4.5 shrink-0 ${
                  isActive ? 'text-white' : 'text-zinc-600'
                }`}
              />
              <span className="text-[10px] xs:text-[10.5px] leading-tight text-center w-full truncate px-0.5 font-bold">
                {label}
              </span>
            </button>
          );
        })}

        {/* 5th Compact "More" Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`h-11 mx-0.5 px-0.5 flex flex-col items-center justify-center gap-0.5 rounded-xl transition cursor-pointer ${
            mobileMenuOpen ||
            ['correlation', 'lithology', 'layout', 'templates', 'projects', 'guide'].includes(activeTab)
              ? 'bg-black text-white font-extrabold shadow-xs'
              : 'text-zinc-700 hover:text-black hover:bg-zinc-100 font-semibold'
          }`}
        >
          {mobileMenuOpen ? (
            <X className="w-4.5 h-4.5 shrink-0 text-white" />
          ) : (
            <Menu className="w-4.5 h-4.5 shrink-0 text-zinc-600" />
          )}
          <span className="text-[10px] xs:text-[10.5px] leading-tight text-center w-full truncate px-0.5 font-bold">
            {isFa ? 'بیشتر' : 'More'}
          </span>
        </button>
      </nav>

      {/* Mobile Slide-up Drawer for Additional Modules (Crisp White Sheet) */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white border-t border-zinc-200 rounded-t-3xl p-4 pb-16 space-y-3 max-h-[82vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-zinc-300 rounded-full mx-auto mb-1" />
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200">
              <span className="text-sm font-extrabold text-black">
                {isFa ? 'همه بخش‌ها و ابزارهای برنامه' : 'All Modules & Tools'}
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 hover:text-black font-bold"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`min-h-[44px] p-2.5 rounded-xl border flex items-center gap-2 text-start text-xs font-bold transition ${
                      isActive
                        ? 'bg-black border-black text-white'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:bg-zinc-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-zinc-600'}`} />
                    <span className="leading-snug truncate">
                      {isFa ? item.labelFa : item.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-zinc-200 grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenExport();
                }}
                className="min-h-[40px] px-2 py-2 bg-black hover:bg-zinc-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{isFa ? 'خروجی و چاپ' : 'Export'}</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenImport();
                }}
                className="min-h-[40px] px-2 py-2 bg-slate-100 border border-slate-200 text-slate-800 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="truncate">{isFa ? 'ورود فایل' : 'Import'}</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTests();
                }}
                className="min-h-[40px] px-2 py-2 bg-slate-100 border border-slate-200 text-slate-800 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="truncate">{isFa ? 'تست سیستم' : 'Tests'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
