/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Scientific Data Import Dialog
 * Reads CSV, XLSX, and JSON with column mapping & geological validation
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { importService, ColumnMapping, ValidationIssue } from '../../services/importService';
import { dbService } from '../../services/db';
import { Upload, FileSpreadsheet, FileCode, AlertCircle, X } from 'lucide-react';

export const ImportModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { activeSection, reorderLayers, loadProject, t, language } = useApp();

  const [fileType, setFileType] = useState<'tabular' | 'json' | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawRows, setRawRows] = useState<Record<string, any>[]>([]);
  const [jsonString, setJsonString] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Column mapping state
  const [mapping, setMapping] = useState<ColumnMapping>({
    name: '',
    thickness: '',
    lithologyId: '',
    grainSize: '',
    bottomContact: '',
    topContact: '',
    description: ''
  });

  const [validationIssues, setValidationIssues] = useState<ValidationIssue[]>([]);
  const [importMode, setImportMode] = useState<'replace' | 'append'>('replace');

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setFileName(file.name);
    const ext = file.name.split('.').pop()?.toLowerCase();

    try {
      if (ext === 'json') {
        setFileType('json');
        const text = await file.text();
        setJsonString(text);
      } else if (ext === 'xlsx' || ext === 'xls') {
        setFileType('tabular');
        const buffer = await file.arrayBuffer();
        const parsed = await importService.parseExcelBuffer(buffer);
        initTabularData(parsed.headers, parsed.rows);
      } else {
        // CSV or TXT
        setFileType('tabular');
        const text = await file.text();
        const parsed = await importService.parseCsvText(text);
        initTabularData(parsed.headers, parsed.rows);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || (language === 'fa' ? 'خطا در خواندن فایل' : 'Failed to parse file'));
    }
  };

  const initTabularData = (hdrs: string[], rows: Record<string, any>[]) => {
    setHeaders(hdrs);
    setRawRows(rows);

    // Auto-detect columns
    const findCol = (keywords: string[]) => {
      return (
        hdrs.find((h) => keywords.some((k) => h.toLowerCase().includes(k.toLowerCase()))) || ''
      );
    };

    const newMap: ColumnMapping = {
      name: findCol(['name', 'bed', 'layer', 'نام', 'لایه']),
      thickness: findCol(['thick', 'thickness', 'thk', 'ضخامت']),
      lithologyId: findCol(['litho', 'lithology', 'rock', 'سنگ', 'لیتولوژی']),
      grainSize: findCol(['grain', 'size', 'texture', 'بافت']),
      bottomContact: findCol(['bot', 'lower', 'contact', 'پایین']),
      topContact: findCol(['top', 'upper', 'بالا']),
      description: findCol(['desc', 'description', 'notes', 'توضیحات'])
    };

    if (!newMap.thickness && hdrs.length > 1) {
      newMap.thickness = hdrs[1];
    }
    if (!newMap.name && hdrs.length > 0) {
      newMap.name = hdrs[0];
    }

    setMapping(newMap);
    runValidation(rows, newMap);
  };

  const runValidation = (rows: Record<string, any>[], map: ColumnMapping) => {
    if (!map.thickness) return;
    const res = importService.validateMappedData(rows, map);
    setValidationIssues(res.issues);
  };

  const handleCommitTabular = () => {
    if (!activeSection || !mapping.thickness) return;
    const newLayers = importService.buildLayersFromRows(rawRows, mapping);
    if (importMode === 'replace') {
      reorderLayers(newLayers);
    } else {
      reorderLayers([...activeSection.layers, ...newLayers]);
    }
    onClose();
  };

  const handleCommitJson = async () => {
    setErrorMsg(null);
    const res = await dbService.importBackupJson(jsonString);
    if (res.success) {
      const all = await dbService.getProjects();
      if (all.length > 0) {
        loadProject(all[all.length - 1]);
      }
      onClose();
    } else {
      setErrorMsg(
        language === 'fa'
          ? `خطا در بارگذاری فایل JSON: ${res.error}`
          : `Error importing JSON: ${res.error}`
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 select-none">
      <div className="bg-white border border-[#D7E2DA] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] text-[#17251D]">
        {/* Header */}
        <div className="p-4 border-b border-[#D7E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-[#276749]" />
            <h2 className="text-base font-bold text-[#17251D]">{t.importData}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F5F8F6] rounded-lg text-[#5F7065] hover:text-[#17251D] min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4 text-sm">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-300 rounded-xl text-red-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* File input dropzone */}
          <div className="border-2 border-dashed border-[#D7E2DA] hover:border-[#276749] rounded-xl p-6 text-center bg-[#F5F8F6] transition">
            <input
              type="file"
              accept=".csv,.xlsx,.xls,.json,.txt"
              onChange={handleFileUpload}
              className="hidden"
              id="strati-file-input"
            />
            <label htmlFor="strati-file-input" className="cursor-pointer block py-2">
              <Upload className="w-8 h-8 mx-auto text-[#276749] mb-2" />
              <p className="font-semibold text-[#17251D] text-sm">
                {fileName
                  ? fileName
                  : language === 'fa'
                  ? 'انتخاب فایل Excel (.xlsx)، CSV یا JSON'
                  : 'Choose Excel (.xlsx), CSV, or JSON file'}
              </p>
              <p className="text-[#5F7065] text-xs mt-1">
                {language === 'fa'
                  ? 'پردازش ۱۰۰٪ محلی در دستگاه شما بدون ارسال به سرور'
                  : '100% processed locally on your device'}
              </p>
            </label>
          </div>

          {/* JSON Preview */}
          {fileType === 'json' && (
            <div className="p-4 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-3">
              <div className="flex items-center gap-2 text-[#276749] font-semibold">
                <FileCode className="w-4 h-4" />
                <span>{language === 'fa' ? 'پروژه JSON شناسایی شد' : 'JSON Project Recognized'}</span>
              </div>
              <p className="text-[#46564C] text-xs leading-relaxed">
                {language === 'fa'
                  ? 'این فایل ساختار کامل پروژه شامل مقاطع، لایه‌ها و چیدمان‌ها را بازنشانی می‌کند.'
                  : 'This file will restore complete project data, sections, layers, and layouts.'}
              </p>
              <button
                onClick={handleCommitJson}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl font-bold transition min-h-[44px]"
              >
                {language === 'fa' ? 'بارگذاری و بازگشایی پروژه' : 'Load and Open Project'}
              </button>
            </div>
          )}

          {/* Tabular Column Mapping */}
          {fileType === 'tabular' && headers.length > 0 && (
            <div className="space-y-4">
              <div className="p-4 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA] space-y-3">
                <h3 className="font-semibold text-[#17251D] flex items-center gap-2 text-sm">
                  <FileSpreadsheet className="w-4 h-4 text-[#276749]" />
                  <span>
                    {t.columnMapping} (<span className="ltr-num font-mono">{rawRows.length}</span>{' '}
                    {language === 'fa' ? 'ردیف داده' : 'rows'})
                  </span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[#46564C] block mb-1 font-medium">
                      {t.thickness} <span className="text-red-600">* ({language === 'fa' ? 'الزامی' : 'Required'})</span>
                    </label>
                    <select
                      value={mapping.thickness}
                      onChange={(e) => {
                        const m = { ...mapping, thickness: e.target.value };
                        setMapping(m);
                        runValidation(rawRows, m);
                      }}
                      className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] min-h-[42px]"
                    >
                      <option value="">-- {language === 'fa' ? 'انتخاب ستون ضخامت' : 'Select Thickness Column'} --</option>
                      {headers.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[#46564C] block mb-1 font-medium">{t.layerName}</label>
                    <select
                      value={mapping.name}
                      onChange={(e) => {
                        const m = { ...mapping, name: e.target.value };
                        setMapping(m);
                        runValidation(rawRows, m);
                      }}
                      className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] min-h-[42px]"
                    >
                      <option value="">-- {language === 'fa' ? 'پیش‌فرض: Bed 1, 2...' : 'Default: Bed 1, 2...'} --</option>
                      {headers.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[#46564C] block mb-1 font-medium">{t.lithology}</label>
                    <select
                      value={mapping.lithologyId}
                      onChange={(e) => setMapping({ ...mapping, lithologyId: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] min-h-[42px]"
                    >
                      <option value="">-- {language === 'fa' ? 'پیش‌فرض: سنگ آهک' : 'Default: Limestone'} --</option>
                      {headers.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[#46564C] block mb-1 font-medium">{t.description}</label>
                    <select
                      value={mapping.description}
                      onChange={(e) => setMapping({ ...mapping, description: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] min-h-[42px]"
                    >
                      <option value="">-- {language === 'fa' ? 'خالی' : 'None'} --</option>
                      {headers.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Validation Warning / Error List */}
              {validationIssues.length > 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-red-800 font-semibold text-xs">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>
                      {t.validationErrors} (<span className="ltr-num font-mono">{validationIssues.length}</span>)
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-red-800 max-h-24 overflow-y-auto">
                    {validationIssues.slice(0, 5).map((iss, i) => (
                      <li key={i}>{iss.message}</li>
                    ))}
                    {validationIssues.length > 5 && (
                      <li>
                        {language === 'fa'
                          ? `... و ${validationIssues.length - 5} هشدار دیگر`
                          : `... and ${validationIssues.length - 5} more warnings`}
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Import Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-4 text-xs font-medium text-[#17251D]">
                  <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'replace'}
                      onChange={() => setImportMode('replace')}
                      className="accent-[#276749] w-4 h-4"
                    />
                    <span>{language === 'fa' ? 'جایگزینی لایه‌های فعلی' : 'Replace current layers'}</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'append'}
                      onChange={() => setImportMode('append')}
                      className="accent-[#276749] w-4 h-4"
                    />
                    <span>{language === 'fa' ? 'افزودن به انتهای لایه‌ها' : 'Append to layers'}</span>
                  </label>
                </div>

                <button
                  onClick={handleCommitTabular}
                  disabled={!mapping.thickness}
                  className="px-5 py-2.5 bg-[#276749] hover:bg-[#20543B] disabled:opacity-40 text-white rounded-xl font-bold transition min-h-[44px]"
                >
                  {language === 'fa' ? 'تأیید و وارد کردن داده‌ها' : 'Confirm & Import Data'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
