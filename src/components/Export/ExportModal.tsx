/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Multi-Format Export & Print Dialog
 * Mobile-friendly scrollable modal with transparent format notes
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { exportService } from '../../services/exportService';
import {
  Download,
  FileCode,
  Image,
  FileText,
  X,
  Check,
  Loader2,
  AlertCircle
} from 'lucide-react';

export const ExportModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose
}) => {
  const { project, language, t } = useApp();
  const [isExporting, setIsExporting] = useState(false);
  const [pngDpi, setPngDpi] = useState<number>(3.125); // 300 DPI
  const [pngTransparent, setPngTransparent] = useState(false);
  const [pdfMultiPage, setPdfMultiPage] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const isFa = language === 'fa';

  const showSuccess = (msg: string) => {
    setErrorMsg(null);
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const showError = (msg: string) => {
    setSuccessMsg(null);
    setErrorMsg(msg);
  };

  const handleExportSvg = () => {
    try {
      exportService.downloadSvg(project, undefined, language);
      showSuccess(
        isFa
          ? 'فایل برداری وکتور SVG با موفقیت تولید و دانلود شد.'
          : 'Pure Vector SVG downloaded successfully.'
      );
    } catch {
      showError(isFa ? 'خطا در تولید فایل SVG.' : 'Error generating SVG file.');
    }
  };

  const handleExportPng = async () => {
    try {
      setIsExporting(true);
      await exportService.downloadPng(project, {
        dpiScale: pngDpi,
        transparent: pngTransparent,
        language
      });
      showSuccess(
        isFa
          ? 'تصویر با وضوح بالا (PNG) با موفقیت دانلود شد.'
          : 'High-Resolution PNG downloaded successfully.'
      );
    } catch {
      showError(isFa ? 'خطا در رندر تصویر PNG.' : 'Failed to render PNG image.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPdf = async () => {
    try {
      setIsExporting(true);
      await exportService.downloadPdf(project, {
        language,
        multiPage: pdfMultiPage
      });
      showSuccess(
        isFa ? 'سند چاپی PDF با موفقیت دانلود شد.' : 'Print-ready PDF downloaded successfully.'
      );
    } catch {
      showError(isFa ? 'خطا در تولید سند PDF.' : 'Failed to generate PDF document.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportJson = () => {
    try {
      exportService.downloadJson(project);
      showSuccess(
        isFa
          ? 'نسخه پشتیبان JSON پروژه با موفقیت ذخیره شد.'
          : 'Project JSON backup saved successfully.'
      );
    } catch {
      showError(isFa ? 'خطا در ذخیره فایل پشتیبان.' : 'Failed to save JSON backup.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 select-none"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#D7E2DA] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col text-[#17251D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-[#D7E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Download className="w-5 h-5 text-[#276749] shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-[#17251D]">{t.export}</h2>
          </div>
          <button
            onClick={onClose}
            className="min-w-[42px] min-h-[42px] flex items-center justify-center hover:bg-[#F5F8F6] rounded-xl text-[#5F7065] hover:text-[#17251D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-sm">
          {successMsg && (
            <div className="p-3.5 bg-[#EAF2ED] border border-[#276749]/40 rounded-xl text-[#276749] font-medium flex items-center gap-2.5">
              <Check className="w-5 h-5 text-[#276749] shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-300 rounded-xl text-red-800 font-medium flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1. Pure Vector SVG */}
          <div className="p-4 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#276749]/30 flex items-center justify-center shrink-0">
                <FileCode className="w-5 h-5 text-[#276749]" />
              </div>
              <div>
                <h3 className="font-bold text-[#17251D]">{t.exportSvg}</h3>
                <p className="text-xs sm:text-sm text-[#46564C] mt-0.5 leading-relaxed">
                  {isFa
                    ? 'خروجی ۱۰۰٪ برداری (خطوط، متن‌ها و پترن‌های استاندارد)؛ قابل ویرایش مستقیم در CorelDRAW و Illustrator.'
                    : '100% pure vector elements (<path>, <pattern>, <text>); directly editable in Illustrator & CorelDRAW.'}
                </p>
              </div>
            </div>
            <button
              onClick={handleExportSvg}
              className="min-h-[44px] px-4 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold text-sm shadow-xs transition shrink-0 cursor-pointer"
            >
              {isFa ? 'دانلود SVG' : 'Download SVG'}
            </button>
          </div>

          {/* 2. Hi-Res PNG */}
          <div className="p-4 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#276749]/30 flex items-center justify-center shrink-0">
                  <Image className="w-5 h-5 text-[#276749]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#17251D]">{t.exportPng}</h3>
                  <p className="text-xs sm:text-sm text-[#46564C] mt-0.5">
                    {isFa
                      ? 'تصویر پیکسلی با وضوح بالا مناسب برای درج در Word، پاورپوینت و مقالات.'
                      : 'Crisp high-resolution raster image for Word documents, slides, and web.'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleExportPng}
                disabled={isExporting}
                className="min-h-[44px] px-4 py-2 bg-[#276749] hover:bg-[#20543B] disabled:opacity-40 text-white rounded-xl font-bold text-sm shadow-xs transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                <span>{isFa ? 'دانلود PNG' : 'Download PNG'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D7E2DA] text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="text-[#46564C] font-medium">{isFa ? 'وضوح تصویر:' : 'Resolution:'}</span>
                <select
                  value={pngDpi}
                  onChange={(e) => setPngDpi(parseFloat(e.target.value))}
                  className="min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs sm:text-sm"
                >
                  <option value={1}>96 DPI (Screen)</option>
                  <option value={2}>192 DPI (Standard)</option>
                  <option value={3.125}>300 DPI (Print Quality)</option>
                  <option value={6}>600 DPI (Ultra High-Res)</option>
                </select>
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-[#17251D] min-h-[38px] font-medium">
                <input
                  type="checkbox"
                  checked={pngTransparent}
                  onChange={(e) => setPngTransparent(e.target.checked)}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span>{isFa ? 'پس‌زمینه شفاف (Transparent)' : 'Transparent Background'}</span>
              </label>
            </div>
          </div>

          {/* 3. Print PDF */}
          <div className="p-4 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#276749]/30 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-[#276749]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#17251D]">{t.exportPdf}</h3>
                  <p className="text-xs sm:text-sm text-[#46564C] mt-0.5 leading-relaxed">
                    {isFa
                      ? `سند چاپی (${project.layout.paperSize} - ${project.layout.orientation}) با رندر 300 DPI داخلی جهت تضمین نمایش دقیق حروف فارسی و پترن‌ها.`
                      : `Print-ready PDF (${project.layout.paperSize} ${project.layout.orientation}) rendered at 300 DPI for exact bilingual font & pattern fidelity.`}
                  </p>
                </div>
              </div>
              <button
                onClick={handleExportPdf}
                disabled={isExporting}
                className="min-h-[44px] px-4 py-2 bg-[#276749] hover:bg-[#20543B] disabled:opacity-40 text-white rounded-xl font-bold text-sm shadow-xs transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                <span>{isFa ? 'دانلود PDF' : 'Download PDF'}</span>
              </button>
            </div>

            <div className="pt-2 border-t border-[#D7E2DA] flex items-center justify-between text-xs sm:text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-[#17251D] min-h-[38px] font-medium">
                <input
                  type="checkbox"
                  checked={pdfMultiPage}
                  onChange={(e) => setPdfMultiPage(e.target.checked)}
                  className="w-4 h-4 accent-[#276749] rounded"
                />
                <span>
                  {isFa
                    ? 'تقسیم خودکار به چند صفحه (برای ستون‌های بلند)'
                    : 'Split tall column across multiple pages'}
                </span>
              </label>
            </div>
          </div>

          {/* 4. Project JSON Backup */}
          <div className="p-4 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF2ED] border border-[#276749]/30 flex items-center justify-center shrink-0">
                <FileCode className="w-5 h-5 text-[#276749]" />
              </div>
              <div>
                <h3 className="font-bold text-[#17251D]">{t.exportJson}</h3>
                <p className="text-xs sm:text-sm text-[#46564C] mt-0.5">
                  {isFa
                    ? 'فایل کامل پروژه جهت نگهداری، انتقال به دستگاه دیگر و بازگشایی مجدد در Strati.'
                    : 'Full project file for archiving, sharing, and re-opening in Strati.'}
                </p>
              </div>
            </div>
            <button
              onClick={handleExportJson}
              className="min-h-[44px] px-4 py-2 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] rounded-xl font-bold text-sm shadow-xs transition shrink-0 cursor-pointer"
            >
              {isFa ? 'ذخیره JSON' : 'Save JSON'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-[#F5F8F6] border-t border-[#D7E2DA] flex justify-end">
          <button
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] rounded-xl text-sm font-semibold transition cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
