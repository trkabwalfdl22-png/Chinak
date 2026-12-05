/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Multi-Section Correlation Cross-Section Manager
 * Allows connecting exact bed boundaries or elevations across multiple stratigraphic columns
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CorrelationTieLine } from '../../types/stratigraphy';
import { GitCompare, Plus, Trash2, Bookmark, Info } from 'lucide-react';

export const CorrelationManager: React.FC = () => {
  const {
    project,
    addSection,
    deleteSection,
    setActiveSectionId,
    addTieLine,
    deleteTieLine,
    t,
    language
  } = useApp();

  const [newTieName, setNewTieName] = useState('');
  const [secAId, setSecAId] = useState(project.sections[0]?.id || '');
  const [secBId, setSecBId] = useState(project.sections[1]?.id || '');
  const [elevA, setElevA] = useState<number>(0);
  const [elevB, setElevB] = useState<number>(0);
  const [newTieColor, setNewTieColor] = useState('#276749');
  const [newTieStyle, setNewTieStyle] = useState<'solid' | 'dashed' | 'dotted'>('solid');

  const isFa = language === 'fa';

  // Keep secAId and secBId synced when sections are added or removed
  useEffect(() => {
    if (project.sections.length >= 1 && !project.sections.some((s) => s.id === secAId)) {
      setSecAId(project.sections[0].id);
    }
    if (project.sections.length >= 2 && (!secBId || !project.sections.some((s) => s.id === secBId) || secBId === secAId)) {
      const second = project.sections.find((s) => s.id !== secAId) || project.sections[1];
      if (second) setSecBId(second.id);
    }
  }, [project.sections, secAId, secBId]);

  const secAObj = project.sections.find((s) => s.id === secAId);
  const secBObj = project.sections.find((s) => s.id === secBId);

  const handleAddTie = () => {
    if (!secAId || !secBId || secAId === secBId) return;
    const label =
      newTieName.trim() ||
      (isFa
        ? `افق همبستگی ${project.correlationLines.length + 1}`
        : `Horizon ${project.correlationLines.length + 1}`);

    const newTie: CorrelationTieLine = {
      id: `tie_${Date.now()}`,
      name: label,
      color: newTieColor,
      style: newTieStyle,
      width: 2.2,
      sectionAId: secAId,
      elevationA: Number(elevA.toFixed(2)),
      sectionBId: secBId,
      elevationB: Number(elevB.toFixed(2)),
      isMarkerHorizon: true
    };

    addTieLine(newTie);
    setNewTieName('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F5F8F6] p-4 sm:p-5 overflow-y-auto text-[#17251D] pb-24 md:pb-8">
      <div className="max-w-4xl mx-auto w-full space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D7E2DA]">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[#17251D] flex items-center gap-2">
              <GitCompare className="w-6 h-6 text-[#276749] shrink-0" />
              <span>{t.correlation}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#46564C] mt-1">
              {isFa
                ? 'مقایسه مقاطع در کنار یکدیگر و ترسیم خطوط همبستگی بین مرز لایه‌ها'
                : 'Compare sections side-by-side and draw correlation tie-lines between horizons'}
            </p>
          </div>

          <button
            onClick={() =>
              addSection(
                isFa
                  ? `مقطع ${project.sections.length + 1}`
                  : `Section ${project.sections.length + 1}`
              )
            }
            className="min-h-[44px] flex items-center justify-center gap-1.5 px-4 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-sm font-bold transition cursor-pointer shrink-0 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>{t.newSection}</span>
          </button>
        </div>

        {/* Scientific Disclaimer Banner */}
        <div className="p-3.5 bg-white border border-[#D7E2DA] rounded-xl flex items-start gap-2.5 text-xs sm:text-sm text-[#46564C] shadow-xs">
          <Info className="w-4 h-4 text-[#276749] shrink-0 mt-0.5" />
          <span>
            {isFa
              ? 'هم‌ترازی گرافیکی ستون‌ها به‌منزله تأیید خودکار علمی نیست؛ افق‌های همبسته توسط پژوهشگر بر پایه شواهد سنگ‌چینه‌ای یا زیست‌چینه‌ای تعریف می‌شوند.'
              : 'Graphical alignment does not imply automated scientific correlation; tie-lines represent investigator-defined marker horizons.'}
          </span>
        </div>

        {/* Active Sections List */}
        <div className="space-y-2.5">
          <h2 className="text-xs sm:text-sm font-bold text-[#17251D]">
            {isFa ? 'مقاطع موجود در پروژه' : 'Sections in Project'} ({project.sections.length})
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.sections.map((sec, idx) => {
              const maxElev = sec.layers.reduce((m, l) => Math.max(m, l.topElevation), 0);
              const isCurrent = sec.id === project.activeSectionId;
              return (
                <div
                  key={sec.id}
                  onClick={() => setActiveSectionId(sec.id)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition shadow-xs ${
                    isCurrent
                      ? 'bg-[#EAF2ED] border-[#276749]'
                      : 'bg-white border-[#D7E2DA] hover:border-[#276749]/50'
                  }`}
                >
                  <div>
                    <span className="text-xs text-[#276749] font-mono font-bold">
                      #{idx + 1}
                    </span>
                    <h3 className="font-bold text-sm text-[#17251D]">{sec.name}</h3>
                    <p className="text-xs text-[#46564C] mt-0.5 ltr-num font-mono">
                      {sec.layers.length} {t.layers} • {maxElev.toFixed(2)} {sec.unit}
                    </p>
                  </div>
                  {project.sections.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSection(sec.id);
                      }}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center hover:bg-red-50 rounded-xl text-[#5F7065] hover:text-red-600 transition"
                      title={t.delete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Tie-Line Form */}
        {project.sections.length >= 2 ? (
          <div className="p-4 bg-white rounded-2xl border border-[#D7E2DA] space-y-4 text-sm shadow-xs">
            <h3 className="font-bold text-[#17251D] flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#276749]" />
              <span>{t.addTieLine}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-1">
                <label className="text-xs text-[#46564C] font-semibold block mb-1">{t.lineName}</label>
                <input
                  type="text"
                  placeholder={isFa ? 'مانند افق شاخص آهکی' : 'e.g. Key Limestone Top'}
                  value={newTieName}
                  onChange={(e) => setNewTieName(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm focus:outline-none focus:border-[#276749]"
                />
              </div>

              <div>
                <label className="text-xs text-[#46564C] font-semibold block mb-1">
                  {isFa ? 'سبک خط' : 'Line Style'}
                </label>
                <select
                  value={newTieStyle}
                  onChange={(e) => setNewTieStyle(e.target.value as any)}
                  className="w-full min-h-[42px] px-3 py-2 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm focus:outline-none focus:border-[#276749]"
                >
                  <option value="solid">{isFa ? 'ممتد (Solid)' : 'Solid'}</option>
                  <option value="dashed">{isFa ? 'خط‌چین (Dashed)' : 'Dashed'}</option>
                  <option value="dotted">{isFa ? 'نقطه‌چین (Dotted)' : 'Dotted'}</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-[#46564C] font-semibold block mb-1">{t.color}</label>
                <input
                  type="color"
                  value={newTieColor}
                  onChange={(e) => setNewTieColor(e.target.value)}
                  className="w-full h-[42px] rounded-xl border border-[#D7E2DA] bg-transparent cursor-pointer p-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 bg-[#F5F8F6] rounded-xl border border-[#D7E2DA]">
              {/* Section A */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#276749] block">{t.sectionA}</label>
                <select
                  value={secAId}
                  onChange={(e) => setSecAId(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm"
                >
                  {project.sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>

                {/* Quick Bed Boundary Picker for Section A */}
                {secAObj && (
                  <select
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      if (!isNaN(val)) setElevA(val);
                    }}
                    value=""
                    className="w-full min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-xs text-[#46564C]"
                  >
                    <option value="">
                      {isFa ? '-- انتخاب سریع از مرز لایه‌های A --' : '-- Pick Bed Boundary in A --'}
                    </option>
                    <option value="0">{isFa ? 'قاعده مقطع (0m)' : 'Base of Section (0m)'}</option>
                    {secAObj.layers.map((l) => (
                      <option key={l.id} value={l.topElevation}>
                        {isFa ? `راس ${l.name}` : `Top of ${l.name}`} ({l.topElevation}
                        {secAObj.unit})
                      </option>
                    ))}
                  </select>
                )}

                <div>
                  <label className="text-xs text-[#46564C] block mb-1">
                    {t.elevA} ({project.unit})
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    value={elevA}
                    onChange={(e) => setElevA(parseFloat(e.target.value) || 0)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-sm ltr-num"
                  />
                </div>
              </div>

              {/* Section B */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#276749] block">{t.sectionB}</label>
                <select
                  value={secBId}
                  onChange={(e) => setSecBId(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm"
                >
                  {project.sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>

                {/* Quick Bed Boundary Picker for Section B */}
                {secBObj && (
                  <select
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      if (!isNaN(val)) setElevB(val);
                    }}
                    value=""
                    className="w-full min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-xs text-[#46564C]"
                  >
                    <option value="">
                      {isFa ? '-- انتخاب سریع از مرز لایه‌های B --' : '-- Pick Bed Boundary in B --'}
                    </option>
                    <option value="0">{isFa ? 'قاعده مقطع (0m)' : 'Base of Section (0m)'}</option>
                    {secBObj.layers.map((l) => (
                      <option key={l.id} value={l.topElevation}>
                        {isFa ? `راس ${l.name}` : `Top of ${l.name}`} ({l.topElevation}
                        {secBObj.unit})
                      </option>
                    ))}
                  </select>
                )}

                <div>
                  <label className="text-xs text-[#46564C] block mb-1">
                    {t.elevB} ({project.unit})
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    value={elevB}
                    onChange={(e) => setElevB(parseFloat(e.target.value) || 0)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-sm ltr-num"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleAddTie}
              disabled={secAId === secBId}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-[#276749] hover:bg-[#20543B] disabled:opacity-40 text-white rounded-xl text-sm font-bold transition cursor-pointer shadow-xs"
            >
              + {t.addTieLine}
            </button>
          </div>
        ) : (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-sm shadow-xs">
            {isFa
              ? 'برای ترسیم خط همبستگی حداقل به ۲ مقطع چینه‌شناسی نیاز دارید. روی دکمه «مقطع جدید» در بالا ضربه بزنید.'
              : 'At least 2 sections are needed to draw correlation tie-lines. Tap "New Section" above.'}
          </div>
        )}

        {/* Existing Tie Lines */}
        {project.correlationLines.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-xs sm:text-sm font-bold text-[#17251D]">
              {isFa ? 'خطوط همبستگی ثبت‌شده' : 'Active Correlation Tie-Lines'} (
              {project.correlationLines.length})
            </h3>

            <div className="space-y-2">
              {project.correlationLines.map((tie) => {
                const sA = project.sections.find((s) => s.id === tie.sectionAId);
                const sB = project.sections.find((s) => s.id === tie.sectionBId);
                const diff = (tie.elevationB - tie.elevationA).toFixed(2);

                return (
                  <div
                    key={tie.id}
                    className="p-3.5 bg-white rounded-xl border border-[#D7E2DA] flex items-center justify-between gap-2 text-sm shadow-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-4 h-4 rounded-full shrink-0 border border-[#D7E2DA]"
                        style={{ backgroundColor: tie.color }}
                      />
                      <div className="min-w-0">
                        <h4 className="font-bold text-[#17251D] truncate">{tie.name}</h4>
                        <p className="text-[#46564C] text-xs mt-0.5 ltr-num font-mono">
                          {sA?.name || 'A'}: {tie.elevationA}m → {sB?.name || 'B'}: {tie.elevationB}m{' '}
                          <span className="text-[#276749] font-bold">
                            (Δ: {Number(diff) > 0 ? `+${diff}` : diff}m)
                          </span>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteTieLine(tie.id)}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center hover:bg-red-50 rounded-xl text-[#5F7065] hover:text-red-600 transition shrink-0"
                      title={t.delete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
