/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Project Management & Local Database Console
 * Inline feedback banners (no window.alert), full touch accessibility
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { StratProject } from '../../types/stratigraphy';
import { dbService } from '../../services/db';
import {
  FolderKanban,
  Plus,
  Trash2,
  Copy,
  Download,
  Upload,
  Calendar,
  Check,
  AlertTriangle,
  FolderOpen,
  CheckCircle2
} from 'lucide-react';

export const ProjectManager: React.FC = () => {
  const { project, loadProject, createNewProject, setActiveTab, t, language } = useApp();
  const [allProjects, setAllProjects] = useState<StratProject[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const isFa = language === 'fa';

  const showNotice = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const refreshList = async () => {
    const list = await dbService.getProjects();
    setAllProjects(list);
  };

  useEffect(() => {
    refreshList();
  }, [project]);

  const handleDuplicate = async (p: StratProject) => {
    const duplicated: StratProject = {
      ...p,
      id: `proj_${Date.now()}`,
      title: `${p.title} (${isFa ? 'کپی' : 'Copy'})`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await dbService.saveProject(duplicated);
    await refreshList();
    showNotice('success', isFa ? 'پروژه با موفقیت تکثیر شد.' : 'Project duplicated successfully.');
  };

  const handleDelete = async (id: string) => {
    if (allProjects.length <= 1) {
      showNotice(
        'error',
        isFa
          ? 'امکان حذف تنها پروژه موجود وجود ندارد.'
          : 'Cannot delete the only existing project.'
      );
      setConfirmDeleteId(null);
      return;
    }
    await dbService.deleteProject(id);
    setConfirmDeleteId(null);
    await refreshList();
    if (project.id === id) {
      const remaining = allProjects.filter((p) => p.id !== id);
      if (remaining.length > 0) loadProject(remaining[0]);
    }
    showNotice('success', isFa ? 'پروژه حذف شد.' : 'Project deleted.');
  };

  const handleBackupAll = async () => {
    const jsonStr = await dbService.exportAllProjectsJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `strati_complete_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotice(
      'success',
      isFa ? 'فایل پشتیبان کل پروژه‌ها دانلود شد.' : 'Complete backup JSON downloaded.'
    );
  };

  const handleRestoreBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await dbService.importBackupJson(text);
    if (res.success) {
      await refreshList();
      const updated = await dbService.getProjects();
      if (updated.length > 0) loadProject(updated[updated.length - 1]);
      showNotice(
        'success',
        isFa
          ? `${res.count} پروژه با موفقیت بازیابی شد.`
          : `${res.count} project(s) restored successfully.`
      );
    } else {
      showNotice(
        'error',
        isFa ? `خطا در بازیابی فایل: ${res.error}` : `Restore failed: ${res.error}`
      );
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F5F8F6] p-4 sm:p-6 overflow-y-auto text-[#17251D] pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto w-full space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D7E2DA]">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[#17251D] flex items-center gap-2">
              <FolderKanban className="w-6 h-6 text-[#276749] shrink-0" />
              <span>{t.navProjects}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#46564C] mt-1">
              {isFa
                ? 'مدیریت پروژه‌های ذخیره‌شده در حافظه محلی دستگاه و پشتیبان‌گیری JSON'
                : 'Manage locally stored projects and full JSON backups'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleBackupAll}
              className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4 text-[#276749] shrink-0" />
              <span>{isFa ? 'پشتیبان‌گیری کلی' : 'Backup All'}</span>
            </button>

            <label className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs">
              <Upload className="w-4 h-4 text-[#276749] shrink-0" />
              <span>{isFa ? 'بازیابی پشتیبان' : 'Restore JSON'}</span>
              <input type="file" accept=".json" onChange={handleRestoreBackup} className="hidden" />
            </label>

            <button
              onClick={() => {
                createNewProject(isFa ? 'پروژه چینه‌شناسی جدید' : 'New Stratigraphic Project');
                setActiveTab('editor');
              }}
              className="min-h-[44px] flex items-center gap-1.5 px-4 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs sm:text-sm font-bold transition shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>{isFa ? 'پروژه جدید' : 'New Project'}</span>
            </button>
          </div>
        </div>

        {/* Status Toast Banner */}
        {statusMessage && (
          <div
            className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-sm font-medium shadow-xs ${
              statusMessage.type === 'success'
                ? 'bg-[#EAF2ED] border-[#276749]/40 text-[#276749]'
                : 'bg-red-50 border-red-300 text-red-800'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Local Storage Info Notice */}
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs sm:text-sm flex items-start gap-3 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t.backupNotice}</p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allProjects.map((p) => {
            const isActive = p.id === project.id;
            const totalLayers = p.sections.reduce((sum, s) => sum + s.layers.length, 0);

            return (
              <div
                key={p.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition shadow-xs ${
                  isActive
                    ? 'border-[#276749] ring-2 ring-[#276749]/20'
                    : 'border-[#D7E2DA] hover:border-[#276749]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs text-[#5F7065] font-mono ltr-num">
                      {p.sections.length} {t.sections} • {totalLayers} {t.layers}
                    </span>
                    {isActive && (
                      <span className="text-xs font-bold text-[#276749] bg-[#EAF2ED] border border-[#276749]/30 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>{isFa ? 'فعال' : 'Active'}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-[#17251D] break-words">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#46564C] mt-1">
                    {p.author || (isFa ? 'پژوهشگر ثبت‌نشده' : 'Author unspecified')}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-[#5F7065] mt-3 font-mono ltr-num">
                    <Calendar className="w-3.5 h-3.5 text-[#276749]" />
                    <span>{new Date(p.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#D7E2DA] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleDuplicate(p)}
                      className="min-w-[40px] min-h-[40px] px-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-[#17251D] flex items-center justify-center cursor-pointer"
                      title={t.duplicate}
                    >
                      <Copy className="w-4 h-4 text-[#276749]" />
                    </button>
                    {confirmDeleteId === p.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="min-h-[40px] px-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                        >
                          {isFa ? 'حذف قطعی' : 'Confirm'}
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[40px] px-2.5 bg-[#F5F8F6] text-[#46564C] rounded-xl text-xs cursor-pointer border border-[#D7E2DA]"
                        >
                          {t.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(p.id)}
                        className="min-w-[40px] min-h-[40px] px-2.5 bg-[#F5F8F6] hover:bg-red-50 border border-[#D7E2DA] rounded-xl text-[#5F7065] hover:text-red-600 flex items-center justify-center cursor-pointer transition"
                        title={t.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      loadProject(p);
                      setActiveTab('editor');
                    }}
                    className={`min-h-[40px] flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer shadow-xs ${
                      isActive
                        ? 'bg-[#276749] text-white'
                        : 'bg-[#EAF2ED] hover:bg-[#276749] text-[#276749] hover:text-white border border-[#276749]/30'
                    }`}
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>{isActive ? (isFa ? 'ویرایش' : 'Edit') : isFa ? 'بازکردن' : 'Open'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
