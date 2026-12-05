/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Official "About Us" (درباره ما), Society Social Channels & Application Settings Screen
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UnitType } from '../../types/stratigraphy';
import {
  Award,
  GraduationCap,
  Settings,
  Globe,
  Ruler,
  CheckCircle2,
  Sparkles,
  Building2,
  Send,
  Instagram,
  Phone,
  Copy,
  Check,
  Save
} from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    project,
    updateProject,
    convertProjectUnit,
    language,
    setLanguage,
    setActiveTab
  } = useApp();

  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'page' | 'telegram' | 'phone' | null>(null);
  const isFa = language === 'fa';

  const [pageIdInput, setPageIdInput] = useState<string>(userProfile.societyPageId || '@ikiu.geology');
  const [telegramIdInput, setTelegramIdInput] = useState<string>(userProfile.societyTelegramId || '@geologyikiu');
  const [phoneInput, setPhoneInput] = useState<string>(userProfile.secretaryPhone || '09908515667');

  const showSavedMessage = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => {
      setSavedToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleSaveSocietyChannels = () => {
    updateUserProfile({
      societyPageId: pageIdInput.trim() || '@ikiu.geology',
      societyTelegramId: telegramIdInput.trim() || '@geologyikiu',
      secretaryPhone: phoneInput.trim() || '09908515667'
    });
    showSavedMessage(
      isFa
        ? 'اطلاعات ارتباطی انجمن (اینستاگرام، تلگرام و شماره دبیر انجمن) با موفقیت ذخیره شد.'
        : 'Society contact channels and Secretary phone number saved in the application.'
    );
  };

  const handleCopy = (value: string, type: 'page' | 'telegram' | 'phone') => {
    if (!value) return;
    navigator.clipboard?.writeText(value);
    setCopiedField(type);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className="flex-1 bg-[#F5F8F6] p-4 sm:p-6 pb-28 md:pb-10 text-[#17251D]"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D7E2DA]">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-black flex items-center gap-2.5">
              <Award className="w-6 h-6 text-[#276749]" />
              <span>
                {isFa
                  ? 'درباره ما (انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی)'
                  : 'About Us — Geological Society of IKIU'}
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-[#46564C] mt-1 font-medium">
              {isFa
                ? 'معرفی سازنده اثر، راه‌های ارتباطی با انجمن علمی زمین‌شناسی و تنظیمات پایه برنامه'
                : 'Official creator credits, Geological Society communication channels, and application settings.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('editor')}
            className="px-4 py-2.5 rounded-xl bg-black hover:bg-zinc-800 text-white text-xs font-extrabold cursor-pointer self-start sm:self-auto transition shadow-xs"
          >
            {isFa ? 'بازگشت به بوم طراحی چینه ←' : 'Back to Stratigraphic Canvas →'}
          </button>
        </div>

        {savedToast && (
          <div className="p-3.5 rounded-2xl bg-[#EAF2ED] border border-[#276749] text-[#276749] text-xs sm:text-sm font-extrabold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#276749] shrink-0" />
            <span>{savedToast}</span>
          </div>
        )}

        {/* ============================================================
            1. OFFICIAL ABOUT US CARD (About Us & Creator Credits — UNCHANGED TEXT)
           ============================================================ */}
        <div className="relative overflow-hidden rounded-3xl bg-white border-2 border-black p-5 sm:p-7 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] text-xs font-bold">
                <Award className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'درباره ما و معرفی سازنده برنامه (About Us)'
                    : 'About Us & Creator Credits'}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-[#17251D] leading-relaxed">
                {isFa
                  ? 'طراحی و توسعه توسط ابوالفضل ترک — دبیر انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)'
                  : 'Created by Abolfazl Tork — Secretary of the Geological Society of Imam Khomeini International University (IKIU)'}
              </h2>

              <p className="text-xs sm:text-sm text-[#17251D] leading-7 bg-[#F5F8F6] border border-[#D7E2DA] p-4 rounded-2xl">
                {isFa ? (
                  <>
                    این نرم‌افزار تخصصی ترسیم ستون‌های چینه‌شناسی، زیست‌چینه‌شناسی و همبستگی مقاطع را{' '}
                    <strong className="text-[#276749] font-extrabold">ابوالفضل ترک</strong>،{' '}
                    <strong className="text-[#276749] font-bold">
                      دبیر انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)
                    </strong>{' '}
                    ساخته است و این اثر یکی از{' '}
                    <strong className="text-[#276749] font-bold">
                      اولین برنامه‌ها و دستاوردهای علمی و فناورانه انجمن زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)
                    </strong>{' '}
                    در زمینه هوشمندسازی و استانداردسازی ترسیم نمودارهای علوم زمین به شمار می‌رود.
                  </>
                ) : (
                  <>
                    This specialized stratigraphic, biostratigraphic, and section correlation platform was created by{' '}
                    <strong className="text-[#276749]">Abolfazl Tork</strong>, Secretary of the Geological Society of{' '}
                    <strong className="text-[#276749]">Imam Khomeini International University (IKIU)</strong>, and stands as one of the first software applications and scientific achievements of the Geological Society of Imam Khomeini International University.
                  </>
                )}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="px-3 py-1.5 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] font-bold flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#276749]" />
                  <span>
                    {isFa
                      ? 'سازنده: ابوالفضل ترک (دبیر انجمن زمین‌شناسی)'
                      : 'Creator: Abolfazl Tork'}
                  </span>
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] font-bold flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#276749]" />
                  <span>
                    {isFa
                      ? 'انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)'
                      : 'Geological Society of Imam Khomeini International University'}
                  </span>
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#276749]" />
                  <span>
                    {isFa
                      ? 'یکی از اولین برنامه‌ها و دستاوردهای انجمن زمین‌شناسی'
                      : 'Pioneering Achievement of IKIU Geological Society'}
                  </span>
                </span>
              </div>
            </div>

            {/* Official Chinek Application Logo Showcase */}
            <div className="flex flex-col items-center gap-2 shrink-0 mx-auto md:mx-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-black shadow-md bg-black">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/file_00000000340482308f8b5d25bc35519b_fbf16ba5.png`}
                  alt="لوگوی رسمی چینک"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-extrabold text-black tracking-tight">
                {isFa ? 'لوگوی رسمی چینک (Chinek)' : 'Official Chinek Logo'}
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================
            2. GEOLOGICAL SOCIETY SOCIAL CHANNELS & SECRETARY CONTACT
           ============================================================ */}
        <div className="bg-white border-2 border-black rounded-3xl p-5 sm:p-6 space-y-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-200">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-black flex items-center gap-2">
                <Send className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'راه‌های ارتباطی رسمی انجمن علمی زمین‌شناسی و دبیر انجمن'
                    : 'Official Geological Society Channels & Secretary Contact'}
                </span>
              </h3>
              <p className="text-xs text-zinc-600 mt-1 font-medium">
                {isFa
                  ? 'آیدی پیج اینستاگرام انجمن، کانال تلگرام انجمن و شماره تماس دبیر انجمن علمی زمین‌شناسی:'
                  : 'Official Instagram Page ID, Telegram Channel ID, and Secretary contact number:'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Society Instagram Page ID Card */}
            <div className="p-4 rounded-2xl bg-zinc-50 border-2 border-zinc-300 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-black">
                      {isFa ? 'آیدی اینستاگرام انجمن' : 'Society Instagram ID'}
                    </div>
                    <div className="text-sm font-mono font-extrabold text-[#276749] mt-0.5" dir="ltr">
                      {userProfile.societyPageId || pageIdInput || '@ikiu.geology'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(userProfile.societyPageId || pageIdInput || '@ikiu.geology', 'page')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-300 text-black text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                >
                  {copiedField === 'page' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isFa ? 'کپی شد' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isFa ? 'کپی' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <label className="text-[11px] font-extrabold text-zinc-700 block mb-1">
                  {isFa ? 'آیدی پیج اینستاگرام انجمن:' : 'Instagram Page ID:'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={pageIdInput}
                  onChange={(e) => setPageIdInput(e.target.value)}
                  placeholder="@ikiu.geology"
                  className="w-full min-h-[42px] px-3 py-2 bg-white border-2 border-zinc-300 focus:border-black rounded-xl text-black text-xs font-mono font-extrabold focus:outline-none"
                />
              </div>
            </div>

            {/* 2. Society Telegram Channel ID Card */}
            <div className="p-4 rounded-2xl bg-zinc-50 border-2 border-zinc-300 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
                    <Send className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-black">
                      {isFa ? 'آیدی تلگرام انجمن' : 'Society Telegram ID'}
                    </div>
                    <div className="text-sm font-mono font-extrabold text-[#276749] mt-0.5" dir="ltr">
                      {userProfile.societyTelegramId || telegramIdInput || '@geologyikiu'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(userProfile.societyTelegramId || telegramIdInput || '@geologyikiu', 'telegram')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-300 text-black text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                >
                  {copiedField === 'telegram' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isFa ? 'کپی شد' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isFa ? 'کپی' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <label className="text-[11px] font-extrabold text-zinc-700 block mb-1">
                  {isFa ? 'آیدی کانال تلگرام انجمن:' : 'Telegram Channel ID:'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={telegramIdInput}
                  onChange={(e) => setTelegramIdInput(e.target.value)}
                  placeholder="@geologyikiu"
                  className="w-full min-h-[42px] px-3 py-2 bg-white border-2 border-zinc-300 focus:border-black rounded-xl text-black text-xs font-mono font-extrabold focus:outline-none"
                />
              </div>
            </div>

            {/* 3. Secretary Phone Number Card */}
            <div className="p-4 rounded-2xl bg-zinc-50 border-2 border-zinc-300 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-black">
                      {isFa ? 'شماره دبیر انجمن (ابوالفضل ترک)' : 'Secretary Phone Number'}
                    </div>
                    <div className="text-sm font-mono font-extrabold text-[#276749] mt-0.5" dir="ltr">
                      {userProfile.secretaryPhone || phoneInput || '09908515667'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(userProfile.secretaryPhone || phoneInput || '09908515667', 'phone')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-300 text-black text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isFa ? 'کپی شد' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isFa ? 'کپی' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <label className="text-[11px] font-extrabold text-zinc-700 block mb-1">
                  {isFa ? 'شماره تماس دبیر انجمن:' : 'Secretary Phone:'}
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="09908515667"
                  className="w-full min-h-[42px] px-3 py-2 bg-white border-2 border-zinc-300 focus:border-black rounded-xl text-black text-xs font-mono font-extrabold focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleSaveSocietyChannels}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black hover:bg-zinc-800 text-white text-xs font-extrabold cursor-pointer transition shadow-xs"
            >
              <Save className="w-4 h-4 text-emerald-400" />
              <span>
                {isFa
                  ? 'ذخیره اطلاعات ارتباطی انجمن در برنامه'
                  : 'Save Society Contact Details'}
              </span>
            </button>
          </div>
        </div>

        {/* ============================================================
            3. APPLICATION SETTINGS (تنظیمات برنامه)
           ============================================================ */}
        <div className="bg-white border border-[#D7E2DA] rounded-3xl p-5 space-y-4 shadow-sm">
          <h3 className="text-sm sm:text-base font-bold text-[#17251D] flex items-center gap-2 pb-2 border-b border-[#E6ECE8]">
            <Settings className="w-4 h-4 text-[#276749]" />
            <span>
              {isFa
                ? 'تنظیمات برنامه، زبان راهنمای پایین نقشه (Legend) و واحد اندازه‌گیری'
                : 'Application Settings, Bottom Legend Language & Measurement Units'}
            </span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {/* App UI Language */}
            <div className="p-3.5 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2">
              <label className="text-[#17251D] font-bold flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#276749]" />
                <span>{isFa ? 'زبان رابط کاربری برنامه:' : 'Interface Language:'}</span>
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'fa' | 'en')}
                className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-bold"
              >
                <option value="fa">فارسی (Persian - RTL)</option>
                <option value="en">English (LTR)</option>
              </select>
            </div>

            {/* Bottom Legend Language Choice */}
            <div className="p-3.5 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2">
              <label className="text-[#17251D] font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'زبان لجند پایین نقشه (انتخابی):'
                    : 'Bottom Legend Language Mode:'}
                </span>
              </label>
              <select
                value={project.layout.legendLanguage || userProfile.defaultLegendLanguage || 'both'}
                onChange={(e) => {
                  const langMode = e.target.value as 'fa' | 'en' | 'both';
                  updateUserProfile({ defaultLegendLanguage: langMode });
                  updateProject({
                    ...project,
                    layout: {
                      ...project.layout,
                      showLegend: true,
                      legendPosition: 'bottom',
                      legendLanguage: langMode
                    }
                  });
                  showSavedMessage(
                    isFa
                      ? 'زبان لجند پایین نقشه به‌روزرسانی شد.'
                      : 'Bottom legend language updated.'
                  );
                }}
                className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#276749] font-bold"
              >
                <option value="both">
                  {isFa ? 'ترکیبی (فارسی + انگلیسی با هم)' : 'Combined Bilingual (Persian + English)'}
                </option>
                <option value="fa">
                  {isFa ? 'کاملاً فارسی (فقط نام فارسی)' : 'Pure Persian Only'}
                </option>
                <option value="en">
                  {isFa ? 'کاملاً انگلیسی (فقط نام انگلیسی)' : 'Pure English Only'}
                </option>
              </select>
            </div>

            {/* Default Scale Unit */}
            <div className="p-3.5 rounded-2xl bg-[#F5F8F6] border border-[#D7E2DA] space-y-2">
              <label className="text-[#17251D] font-bold flex items-center gap-1.5">
                <Ruler className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'واحد اندازه‌گیری لایه‌ها و تاکسون‌ها:'
                    : 'Measurement Unit (m / cm / mm):'}
                </span>
              </label>
              <select
                value={project.unit || userProfile.defaultUnit || 'm'}
                onChange={(e) => {
                  const u = e.target.value as UnitType;
                  updateUserProfile({ defaultUnit: u });
                  convertProjectUnit(u);
                  showSavedMessage(
                    isFa
                      ? `واحد مقیاس پروژه به ${u} تغییر یافت.`
                      : `Project scale unit changed to ${u}.`
                  );
                }}
                className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#276749] font-bold"
              >
                <option value="m">{isFa ? 'متر (m)' : 'Meters (m)'}</option>
                <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'Centimeters (cm)'}</option>
                <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'Millimeters (mm)'}</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

