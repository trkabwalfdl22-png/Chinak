/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Specialized Biostratigraphy & Taxon Range Studio
 * Dedicated exclusively to adding various fossil taxon groups, placing two or more taxa in the exact same vertical line (collinear),
 * connecting taxa with dotted/dashed lines, controlling taxon canvas placement/movement, and optional m / cm / mm range units.
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FossilTaxon, Biozone, BiozoneType, UnitType } from '../../types/stratigraphy';
import { convertUnitValue } from '../../services/svgRenderer';
import { NumericInput, normalizeNumericString } from '../Common/NumericInput';
import {
  Dna,
  Plus,
  Trash2,
  Layers,
  Eye,
  EyeOff,
  GitCommitVertical,
  Move,
  Sliders,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Link2
} from 'lucide-react';

const QUICK_TAXON_PRESETS: Array<{
  group: FossilTaxon['group'];
  labelFa: string;
  labelEn: string;
  sampleName: string;
  color: string;
}> = [
  {
    group: 'foraminifera',
    labelFa: 'روزن‌داران (Foraminifera)',
    labelEn: 'Foraminifera',
    sampleName: 'Globigerinelloides blowi',
    color: '#0f172a'
  },
  {
    group: 'ammonite',
    labelFa: 'آمونیت (Ammonite)',
    labelEn: 'Ammonite',
    sampleName: 'Oxycerites yeovilensis',
    color: '#1e3a8a'
  },
  {
    group: 'nannofossil',
    labelFa: 'نانوفسیل آهکی (Nannofossil)',
    labelEn: 'Calcareous Nannofossil',
    sampleName: 'Watznaueria barnesiae',
    color: '#065f46'
  },
  {
    group: 'palynomorph',
    labelFa: 'داینوفلاژله / پالینومورف',
    labelEn: 'Dinoflagellate / Palynomorph',
    sampleName: 'Ctenidodinium continuum',
    color: '#312e81'
  },
  {
    group: 'brachiopod',
    labelFa: 'بازوپایان (Brachiopod)',
    labelEn: 'Brachiopod',
    sampleName: 'Terebratula sp.',
    color: '#7c2d12'
  },
  {
    group: 'conodont',
    labelFa: 'کنودونت (Conodont)',
    labelEn: 'Conodont',
    sampleName: 'Hindeodus parvus',
    color: '#581c87'
  },
  {
    group: 'radiolaria',
    labelFa: 'رادیولار (Radiolaria)',
    labelEn: 'Radiolaria',
    sampleName: 'Archaeodictyomitra sp.',
    color: '#0f766e'
  },
  {
    group: 'calpionellid',
    labelFa: 'کالپیونلید (Calpionellid)',
    labelEn: 'Calpionellid',
    sampleName: 'Calpionella alpina',
    color: '#831843'
  }
];

export const TaxonManager: React.FC = () => {
  const {
    project,
    updateProject,
    activeSection,
    addTaxon,
    updateTaxon,
    deleteTaxon,
    reorderTaxon,
    addBiozone,
    updateBiozone,
    deleteBiozone,
    updateElementOffset,
    t,
    language
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'taxa' | 'placement' | 'biozones'>('taxa');
  const [newTaxonName, setNewTaxonName] = useState('');
  const [newTaxonAuthor, setNewTaxonAuthor] = useState('');
  const [newTaxonGroup, setNewTaxonGroup] = useState<FossilTaxon['group']>('foraminifera');
  const [newTaxonFad, setNewTaxonFad] = useState<number>(0);
  const [newTaxonLad, setNewTaxonLad] = useState<number>(6);
  const [newTaxonUnit, setNewTaxonUnit] = useState<UnitType>('m');
  const [newCollinearWithId, setNewCollinearWithId] = useState<string>('');
  const [newConnectWithId, setNewConnectWithId] = useState<string>('');
  const [newConnectStyle, setNewConnectStyle] = useState<'dotted' | 'dashed' | 'solid'>('dotted');
  const [spotElevInputs, setSpotElevInputs] = useState<Record<string, string>>({});

  if (!activeSection) return null;

  const isFa = language === 'fa';
  const maxSectionElev = activeSection.layers.reduce((m, l) => Math.max(m, l.topElevation), 10);

  const handleCreateTaxon = () => {
    if (!newTaxonName.trim()) return;
    const rawFad = Math.min(newTaxonFad, newTaxonLad);
    const rawLad = Math.max(newTaxonFad, newTaxonLad);
    const fadVal = convertUnitValue(rawFad, newTaxonUnit, activeSection.unit);
    const ladVal = convertUnitValue(
      rawLad > rawFad ? rawLad : rawFad + 2,
      newTaxonUnit,
      activeSection.unit
    );
    const newTax: FossilTaxon = {
      id: `tax_${Date.now()}`,
      scientificName: newTaxonName.trim(),
      authorReference: newTaxonAuthor.trim() || undefined,
      group: newTaxonGroup,
      inputUnit: newTaxonUnit,
      collinearWithTaxonId: newCollinearWithId || undefined,
      connectToTaxonId: newConnectWithId || newCollinearWithId || undefined,
      connectLineStyle:
        newConnectWithId || newCollinearWithId ? newConnectStyle : undefined,
      ranges: [
        {
          fad: fadVal,
          lad: ladVal,
          lineStyle: 'solid',
          intermediateOccurrences: []
        }
      ],
      color: '#0f172a',
      lineStyle: 'solid',
      lineWidth: 1.8,
      isVisible: true
    };
    addTaxon(newTax);
    setNewTaxonName('');
    setNewTaxonAuthor('');
  };

  // Add a second taxon in the EXACT same vertical line (collinear) and connected with a dotted line
  const handleAddCollinearDottedTaxon = (baseTaxon: FossilTaxon) => {
    const baseTop = baseTaxon.ranges.reduce((m, r) => Math.max(m, r.lad), 0);
    const nextFad = Number(Math.min(maxSectionElev * 0.85, baseTop + maxSectionElev * 0.08).toFixed(2));
    const nextLad = Number(Math.max(nextFad + 1.5, Math.min(maxSectionElev, nextFad + maxSectionElev * 0.25)).toFixed(2));
    const collinearTaxon: FossilTaxon = {
      id: `tax_${Date.now()}`,
      scientificName: `${baseTaxon.scientificName.split(' ')[0]} sp. nov.`,
      group: baseTaxon.group,
      inputUnit: baseTaxon.inputUnit || activeSection.unit,
      collinearWithTaxonId: baseTaxon.id,
      connectToTaxonId: baseTaxon.id,
      connectLineStyle: 'dotted',
      ranges: [
        {
          fad: nextFad,
          lad: nextLad,
          lineStyle: 'solid',
          intermediateOccurrences: []
        }
      ],
      color: baseTaxon.color || '#0f172a',
      lineStyle: 'solid',
      lineWidth: baseTaxon.lineWidth || 1.8,
      isVisible: true
    };
    addTaxon(collinearTaxon);
  };

  const handleAddSpotOccurrence = (taxon: FossilTaxon) => {
    const raw = normalizeNumericString(spotElevInputs[taxon.id] || '');
    const val = parseFloat(raw);
    if (isNaN(val)) return;
    const taxUnit = taxon.inputUnit || activeSection.unit;
    const convVal = convertUnitValue(val, taxUnit, activeSection.unit);
    const range = taxon.ranges[0] || { fad: 0, lad: maxSectionElev, intermediateOccurrences: [] };
    const updatedObs = [
      ...(range.intermediateOccurrences || []),
      { elevation: Number(convVal.toFixed(4)), type: 'spot' as const, fidelity: 'confirmed' as const }
    ];
    const r = [...taxon.ranges];
    r[0] = {
      ...range,
      fad: Math.min(range.fad, convVal),
      lad: Math.max(range.lad, convVal),
      intermediateOccurrences: updatedObs
    };
    updateTaxon(taxon.id, { ranges: r });
    setSpotElevInputs({ ...spotElevInputs, [taxon.id]: '' });
  };

  const handleRemoveSpotOccurrence = (taxon: FossilTaxon, occIndex: number) => {
    const range = taxon.ranges[0];
    if (!range || !range.intermediateOccurrences) return;
    const updatedObs = range.intermediateOccurrences.filter((_, idx) => idx !== occIndex);
    const r = [...taxon.ranges];
    r[0] = { ...range, intermediateOccurrences: updatedObs };
    updateTaxon(taxon.id, { ranges: r });
  };

  const handleCreateBiozone = () => {
    const lastTop = activeSection.biozones.reduce((m, b) => Math.max(m, b.topElevation), 0);
    const bot = lastTop < maxSectionElev ? lastTop : 0;
    const top = Math.max(bot + 4, Math.min(maxSectionElev, bot + 10));
    const newBz: Biozone = {
      id: `bio_${Date.now()}`,
      name: `Biozone ${activeSection.biozones.length + 1}`,
      type: 'interval_zone',
      bottomElevation: Number(bot.toFixed(2)),
      topElevation: Number(top.toFixed(2)),
      taxonIds: [],
      color: '#ffffff',
      opacity: 0.25,
      labelOrientation: 'vertical'
    };
    addBiozone(newBz);
  };

  const nudgeTaxonOnCanvas = (taxonId: string, dx: number, dy: number) => {
    const key = `taxon-${taxonId}`;
    const curr = project.elementOffsets?.[key] || { x: 0, y: 0 };
    updateElementOffset(key, { x: curr.x + dx, y: curr.y + dy });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F8F6] p-3 sm:p-5 text-[#17251D]">
      <div className="max-w-5xl mx-auto w-full space-y-4">
        {/* Title & Sub-tab Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D7E2DA]">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-[#17251D] flex items-center gap-2">
              <Dna className="w-5 h-5 text-[#276749] shrink-0" />
              <span>
                {isFa
                  ? 'آزمایشگاه تخصصی زیست‌چینه‌شناسی و چیدمان تاکسون‌ها روی بوم'
                  : 'Specialized Biostratigraphy & Taxon Placement Studio'}
              </span>
            </h1>
            <p className="text-xs text-[#46564C] mt-0.5">
              {isFa
                ? 'افزودن انواع تاکسون‌ها، قرار دادن دو یا چند تاکسون در یک راستا، اتصال نقطه‌چین بین گونه‌ها و تنظیم واحد متر / سانتی‌متر / میلی‌متر'
                : 'Add diverse fossil groups, align multiple taxa in a single vertical line, connect taxa with dotted lines, and set m/cm/mm units.'}
            </p>
          </div>

          <div className="flex flex-wrap bg-white p-1 rounded-xl border border-[#D7E2DA] shrink-0 gap-1 shadow-xs">
            <button
              onClick={() => setActiveSubTab('taxa')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeSubTab === 'taxa'
                  ? 'bg-[#276749] text-white shadow-xs'
                  : 'text-[#17251D] hover:bg-[#F5F8F6]'
              }`}
            >
              {isFa ? `تاکسون‌ها و اتصال نقطه‌چین (${activeSection.taxa.length})` : `Taxa & Links (${activeSection.taxa.length})`}
            </button>
            <button
              onClick={() => setActiveSubTab('placement')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeSubTab === 'placement'
                  ? 'bg-[#276749] text-white shadow-xs'
                  : 'text-[#17251D] hover:bg-[#F5F8F6]'
              }`}
            >
              {isFa ? 'نحوه قرارگیری و حرکت روی بوم' : 'Canvas Placement & Motion'}
            </button>
            <button
              onClick={() => setActiveSubTab('biozones')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeSubTab === 'biozones'
                  ? 'bg-[#276749] text-white shadow-xs'
                  : 'text-[#17251D] hover:bg-[#F5F8F6]'
              }`}
            >
              {t.biozones} ({activeSection.biozones.length})
            </button>
          </div>
        </div>

        {/* ================= TAXA TAB ================= */}
        {activeSubTab === 'taxa' && (
          <div className="space-y-4">
            {/* Quick Add by Fossil Group Bar */}
            <div className="p-3.5 bg-white rounded-2xl border border-[#D7E2DA] shadow-xs space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#276749]">
                  {isFa
                    ? 'افزودن سریع انواع مختلف تاکسون به بوم (با یک کلیک):'
                    : 'Quick-Add Different Taxon Groups to Canvas:'}
                </span>
                <span className="text-[11px] text-[#46564C]">
                  {isFa ? 'قابل تنظیم بر حسب متر (m)، سانتی‌متر (cm) و میلی‌متر (mm)' : 'Supports m, cm, mm'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAXON_PRESETS.map((preset) => (
                  <button
                    key={preset.group}
                    type="button"
                    onClick={() => {
                      addTaxon({
                        id: `tax_${Date.now()}`,
                        scientificName: preset.sampleName,
                        group: preset.group,
                        inputUnit: newTaxonUnit,
                        ranges: [
                          {
                            fad: Number((maxSectionElev * 0.1).toFixed(2)),
                            lad: Number((maxSectionElev * 0.65).toFixed(2)),
                            lineStyle: 'solid',
                            intermediateOccurrences: []
                          }
                        ],
                        color: preset.color,
                        lineStyle: 'solid',
                        lineWidth: 1.8,
                        isVisible: true
                      });
                    }}
                    className="px-2.5 py-1.5 rounded-xl bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] text-xs font-bold text-[#17251D] hover:text-[#276749] flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#276749]" />
                    <span>{isFa ? preset.labelFa : preset.labelEn}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Full Custom Taxon Creator (Includes Collinear Alignment & Dotted Connection!) */}
            <div className="p-4 bg-white rounded-2xl border border-[#D7E2DA] shadow-xs space-y-3">
              <h2 className="text-sm font-bold text-[#17251D] flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'ثبت تاکسون جدید (با قابلیت هم‌راستاسازی و اتصال نقطه‌چین)'
                    : 'Create Custom Taxon (with Collinear & Dotted Connection Options)'}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">{t.scientificName}</label>
                  <input
                    type="text"
                    dir="ltr"
                    placeholder="e.g. Nannoceratopsis pellucida"
                    value={newTaxonName}
                    onChange={(e) => setNewTaxonName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateTaxon()}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-sm text-[#17251D] font-serif italic focus:outline-none focus:border-[#276749] focus:ring-1 focus:ring-[#276749]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">{t.authorRef}</label>
                  <input
                    type="text"
                    dir="ltr"
                    placeholder="e.g. Deflandre, 1938"
                    value={newTaxonAuthor}
                    onChange={(e) => setNewTaxonAuthor(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-sm text-[#17251D] focus:outline-none focus:border-[#276749] focus:ring-1 focus:ring-[#276749]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">{t.fossilGroup}</label>
                  <select
                    value={newTaxonGroup}
                    onChange={(e) => setNewTaxonGroup(e.target.value as any)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-sm text-[#17251D] focus:outline-none focus:border-[#276749]"
                  >
                    <option value="foraminifera">Foraminifera (روزن‌داران / فرامینیفر)</option>
                    <option value="ammonite">Ammonite (آمونیت)</option>
                    <option value="nannofossil">Nannofossil (نانوفسیل آهکی)</option>
                    <option value="palynomorph">Dinoflagellate / Palynomorph (داینوفلاژله / پالینومورف)</option>
                    <option value="brachiopod">Brachiopod (بازوپایان / براکیوپود)</option>
                    <option value="ostracod">Ostracod (استراکود)</option>
                    <option value="conodont">Conodont (کنودونت)</option>
                    <option value="radiolaria">Radiolaria (رادیولار)</option>
                    <option value="calpionellid">Calpionellid (کالپیونلید)</option>
                    <option value="algae">Calcareous Algae (جلبک آهکی)</option>
                    <option value="coral">Coral (مرجان)</option>
                    <option value="macrofossil">Macrofossil (ماکروفسیل)</option>
                    <option value="other">Other Taxon (سایر تاکسون‌ها)</option>
                  </select>
                </div>
              </div>

              {/* Collinear Alignment & Dotted Connection Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div>
                  <label className="text-xs text-[#276749] font-bold block mb-1">
                    {isFa
                      ? 'قرارگیری در یک راستا با تاکسون (هم‌ستون):'
                      : 'Place in Same Vertical Line (Collinear) With:'}
                  </label>
                  <select
                    value={newCollinearWithId}
                    onChange={(e) => {
                      setNewCollinearWithId(e.target.value);
                      if (e.target.value && !newConnectWithId) {
                        setNewConnectWithId(e.target.value);
                      }
                    }}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-xs text-[#17251D] font-semibold focus:outline-none focus:border-[#276749]"
                  >
                    <option value="">
                      {isFa ? 'ستون مستقل جدید (پیش‌فرض)' : 'New Independent Column (Default)'}
                    </option>
                    {activeSection.taxa.map((tx) => (
                      <option key={tx.id} value={tx.id}>
                        {isFa ? `هم‌راستا در ستونِ: ${tx.scientificName}` : `Same line as: ${tx.scientificName}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-[#276749] font-bold block mb-1">
                    {isFa
                      ? 'اتصال نقطه‌چین به تاکسون دیگر:'
                      : 'Connect with Dotted Line To Taxon:'}
                  </label>
                  <select
                    value={newConnectWithId}
                    onChange={(e) => setNewConnectWithId(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-xs text-[#17251D] font-semibold focus:outline-none focus:border-[#276749]"
                  >
                    <option value="">{isFa ? 'بدون خط اتصال به گونه دیگر' : 'No Connection Line'}</option>
                    {activeSection.taxa.map((tx) => (
                      <option key={tx.id} value={tx.id}>
                        {isFa ? `متصل به: ${tx.scientificName}` : `Connect to: ${tx.scientificName}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">
                    {isFa ? 'سبک خط اتصال بین دو تاکسون:' : 'Connection Line Style:'}
                  </label>
                  <select
                    value={newConnectStyle}
                    onChange={(e) => setNewConnectStyle(e.target.value as any)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-xs text-[#17251D] font-semibold focus:outline-none focus:border-[#276749]"
                  >
                    <option value="dotted">{isFa ? 'نقطه‌چین استاندارد (Dotted ••••)' : 'Dotted (••••)'}</option>
                    <option value="dashed">{isFa ? 'خط‌چین (Dashed ----)' : 'Dashed (----)'}</option>
                    <option value="solid">{isFa ? 'خط ممتد (Solid ────)' : 'Solid (────)'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end pt-1">
                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">
                    {isFa ? `شروع حضور / FAD (${newTaxonUnit})` : `First Appearance / FAD (${newTaxonUnit})`}
                  </label>
                  <NumericInput
                    value={newTaxonFad}
                    onChange={(val) => setNewTaxonFad(val)}
                    placeholder="0"
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-sm text-[#17251D] font-mono focus:outline-none focus:border-[#276749]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">
                    {isFa ? `پایان حضور / LAD (${newTaxonUnit})` : `Last Appearance / LAD (${newTaxonUnit})`}
                  </label>
                  <NumericInput
                    value={newTaxonLad}
                    onChange={(val) => setNewTaxonLad(val)}
                    placeholder="6"
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-sm text-[#17251D] font-mono focus:outline-none focus:border-[#276749]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#17251D] font-bold block mb-1">
                    {isFa ? 'واحد طول بازه (اختیاری)' : 'Optional Range Unit'}
                  </label>
                  <select
                    value={newTaxonUnit}
                    onChange={(e) => setNewTaxonUnit(e.target.value as UnitType)}
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-sm font-bold text-[#276749] focus:outline-none cursor-pointer"
                  >
                    <option value="m">{isFa ? 'متر (m)' : 'Meters (m)'}</option>
                    <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'Centimeters (cm)'}</option>
                    <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'Millimeters (mm)'}</option>
                  </select>
                </div>
                <button
                  onClick={handleCreateTaxon}
                  disabled={!newTaxonName.trim()}
                  className="col-span-2 sm:col-span-1 min-h-[40px] px-5 py-1.5 bg-[#276749] hover:bg-[#20543B] disabled:opacity-40 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addTaxon}</span>
                </button>
              </div>
            </div>

            {/* Taxa Responsive Cards List */}
            {activeSection.taxa.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#D7E2DA] text-[#46564C] shadow-xs">
                <Dna className="w-10 h-10 mx-auto text-[#276749] mb-2" />
                <p className="text-sm font-semibold">
                  {isFa ? 'هنوز گونه فسیلی ثبت نشده است.' : 'No fossil taxa defined yet.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeSection.taxa.map((taxon) => {
                  const range = taxon.ranges[0] || {
                    fad: 0,
                    lad: maxSectionElev,
                    intermediateOccurrences: []
                  };
                  const currentOffset = project.elementOffsets?.[`taxon-${taxon.id}`] || { x: 0, y: 0 };

                  return (
                    <div
                      key={taxon.id}
                      className="p-4 bg-white rounded-2xl border border-[#D7E2DA] shadow-xs space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                          <input
                            type="color"
                            value={taxon.color || '#0f172a'}
                            onChange={(e) => updateTaxon(taxon.id, { color: e.target.value })}
                            className="w-8 h-8 rounded-lg border border-[#D7E2DA] bg-transparent cursor-pointer shrink-0"
                          />
                          <input
                            type="text"
                            dir="ltr"
                            value={taxon.scientificName}
                            onChange={(e) =>
                              updateTaxon(taxon.id, { scientificName: e.target.value })
                            }
                            className="flex-1 min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg font-serif italic font-bold text-[#17251D] text-sm focus:outline-none focus:border-[#276749]"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <select
                            aria-label={isFa ? 'واحد طول تاکسون' : 'Taxon Unit'}
                            value={taxon.inputUnit || activeSection.unit}
                            onChange={(e) =>
                              updateTaxon(taxon.id, { inputUnit: e.target.value as UnitType })
                            }
                            className="min-h-[36px] px-2.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl text-xs font-bold text-[#276749] cursor-pointer"
                          >
                            <option value="m">{isFa ? 'متر (m)' : 'm'}</option>
                            <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'cm'}</option>
                            <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'mm'}</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => handleAddCollinearDottedTaxon(taxon)}
                            className="min-h-[36px] px-2.5 bg-[#EAF2ED] hover:bg-[#D7E2DA] border border-[#D7E2DA] text-[#276749] rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition shadow-xs"
                            title={
                              isFa
                                ? 'افزودن تاکسون دوم دقیقاً در همین راستا و اتصال نقطه‌چین به این تاکسون'
                                : 'Add a second taxon in the exact same vertical line and connect with dotted line'
                            }
                          >
                            <GitCommitVertical className="w-3.5 h-3.5" />
                            <span>
                              {isFa ? '+ تاکسون هم‌راستا و نقطه‌چین' : '+ Collinear Dotted Taxon'}
                            </span>
                          </button>

                          <button
                            onClick={() => reorderTaxon(taxon.id, 'left')}
                            className="min-h-[36px] px-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-xs text-[#17251D] font-bold cursor-pointer"
                            title={isFa ? 'جابجایی ستون به چپ' : 'Move Column Left'}
                          >
                            {isFa ? '← چپ' : '←'}
                          </button>
                          <button
                            onClick={() => reorderTaxon(taxon.id, 'right')}
                            className="min-h-[36px] px-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-xs text-[#17251D] font-bold cursor-pointer"
                            title={isFa ? 'جابجایی ستون به راست' : 'Move Column Right'}
                          >
                            {isFa ? 'راست →' : '→'}
                          </button>
                          <button
                            onClick={() => {
                              const lastLad = taxon.ranges[taxon.ranges.length - 1]?.lad || 5;
                              updateTaxon(taxon.id, {
                                ranges: [
                                  ...taxon.ranges,
                                  {
                                    fad: Number((lastLad + 2).toFixed(2)),
                                    lad: Number((lastLad + 6).toFixed(2)),
                                    lineStyle: 'dotted',
                                    intermediateOccurrences: []
                                  }
                                ]
                              });
                            }}
                            className="min-h-[36px] px-2.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-xs text-[#276749] font-bold cursor-pointer"
                            title={isFa ? 'افزودن بازه حضور دوم (نقطه‌چین/ناپیوسته)' : 'Add Discontinuous Range Segment'}
                          >
                            + {isFa ? 'بازه دوم' : 'Segment'}
                          </button>
                          <button
                            onClick={() => updateTaxon(taxon.id, { isVisible: !taxon.isVisible })}
                            className="min-w-[36px] min-h-[36px] px-2 bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] rounded-xl text-[#17251D] flex items-center justify-center cursor-pointer"
                            title={isFa ? 'نمایش / مخفی‌سازی' : 'Toggle Visibility'}
                          >
                            {taxon.isVisible !== false ? (
                              <Eye className="w-4 h-4 text-[#276749]" />
                            ) : (
                              <EyeOff className="w-4 h-4 text-[#5F7065]" />
                            )}
                          </button>
                          <button
                            onClick={() => deleteTaxon(taxon.id)}
                            className="min-w-[36px] min-h-[36px] px-2 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-red-700 flex items-center justify-center cursor-pointer"
                            title={t.delete}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Collinear Alignment & Dotted Line Connection Bar for this Taxon */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-2.5 rounded-xl bg-[#F5F8F6] border border-[#D7E2DA] text-xs">
                        <div>
                          <label className="text-[11px] text-[#276749] font-bold block mb-1">
                            {isFa ? 'قرارگیری در یک راستا با (هم‌ستون):' : 'Collinear (Same Vertical Line) With:'}
                          </label>
                          <select
                            value={taxon.collinearWithTaxonId || ''}
                            onChange={(e) => {
                              const val = e.target.value || undefined;
                              updateTaxon(taxon.id, {
                                collinearWithTaxonId: val,
                                connectToTaxonId: val || taxon.connectToTaxonId,
                                connectLineStyle: val ? taxon.connectLineStyle || 'dotted' : taxon.connectLineStyle
                              });
                            }}
                            className="w-full min-h-[34px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-semibold focus:outline-none"
                          >
                            <option value="">{isFa ? 'ستون مستقل' : 'Independent Column'}</option>
                            {activeSection.taxa
                              .filter((other) => other.id !== taxon.id)
                              .map((other) => (
                                <option key={other.id} value={other.id}>
                                  {isFa ? `هم‌راستا با: ${other.scientificName}` : `Collinear with: ${other.scientificName}`}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] text-[#276749] font-bold block mb-1 flex items-center gap-1">
                            <Link2 className="w-3 h-3 text-[#276749]" />
                            <span>{isFa ? 'اتصال نقطه‌چین به تاکسون دیگر:' : 'Connect via Dotted Line To:'}</span>
                          </label>
                          <select
                            value={taxon.connectToTaxonId || ''}
                            onChange={(e) =>
                              updateTaxon(taxon.id, {
                                connectToTaxonId: e.target.value || undefined,
                                connectLineStyle: e.target.value
                                  ? taxon.connectLineStyle || 'dotted'
                                  : undefined
                              })
                            }
                            className="w-full min-h-[34px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-semibold focus:outline-none"
                          >
                            <option value="">{isFa ? 'بدون خط اتصال' : 'No Connection'}</option>
                            {activeSection.taxa
                              .filter((other) => other.id !== taxon.id)
                              .map((other) => (
                                <option key={other.id} value={other.id}>
                                  {isFa ? `اتصال به: ${other.scientificName}` : `Connect to: ${other.scientificName}`}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] text-[#17251D] font-bold block mb-1">
                            {isFa ? 'نوع خط اتصال و حرکت روی بوم:' : 'Connection Style & Canvas Nudge:'}
                          </label>
                          <div className="flex items-center gap-1.5">
                            <select
                              value={taxon.connectLineStyle || 'dotted'}
                              onChange={(e) =>
                                updateTaxon(taxon.id, {
                                  connectLineStyle: e.target.value as 'dotted' | 'dashed' | 'solid'
                                })
                              }
                              className="flex-1 min-h-[34px] px-2 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#276749] font-bold text-xs focus:outline-none"
                            >
                              <option value="dotted">{isFa ? 'نقطه‌چین (Dotted)' : 'Dotted'}</option>
                              <option value="dashed">{isFa ? 'خط‌چین (Dashed)' : 'Dashed'}</option>
                              <option value="solid">{isFa ? 'ممتد (Solid)' : 'Solid'}</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => nudgeTaxonOnCanvas(taxon.id, -10, 0)}
                              className="min-w-[30px] min-h-[34px] bg-white border border-[#D7E2DA] hover:bg-[#EAF2ED] rounded-lg flex items-center justify-center text-[#17251D] cursor-pointer"
                              title={isFa ? 'حرکت روی بوم به چپ' : 'Move Left on Canvas'}
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => nudgeTaxonOnCanvas(taxon.id, 10, 0)}
                              className="min-w-[30px] min-h-[34px] bg-white border border-[#D7E2DA] hover:bg-[#EAF2ED] rounded-lg flex items-center justify-center text-[#17251D] cursor-pointer"
                              title={isFa ? 'حرکت روی بوم به راست' : 'Move Right on Canvas'}
                            >
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            {(currentOffset.x !== 0 || currentOffset.y !== 0) && (
                              <button
                                type="button"
                                onClick={() => updateElementOffset(`taxon-${taxon.id}`, null)}
                                className="px-2 min-h-[34px] bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] border border-[#D7E2DA] rounded-lg text-[10px] font-bold cursor-pointer"
                              >
                                {isFa ? 'ریست' : 'Reset'}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Multi-segment Ranges (Supports m, cm, mm per taxon!) */}
                      <div className="space-y-2">
                        {taxon.ranges.map((seg, segIdx) => {
                          const taxUnit: UnitType = taxon.inputUnit || activeSection.unit;
                          const dispFad = convertUnitValue(seg.fad, activeSection.unit, taxUnit);
                          const dispLad = convertUnitValue(seg.lad, activeSection.unit, taxUnit);
                          return (
                            <div
                              key={segIdx}
                              className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm p-2.5 bg-[#F5F8F6] border border-[#D7E2DA] rounded-xl"
                            >
                              <div>
                                <label className="text-xs text-[#17251D] font-bold block mb-1">
                                  {t.fad} #{segIdx + 1} ({taxUnit})
                                </label>
                                <NumericInput
                                  value={dispFad}
                                  onChange={(val) => {
                                    const r = [...taxon.ranges];
                                    const conv = convertUnitValue(val, taxUnit, activeSection.unit);
                                    r[segIdx] = { ...seg, fad: conv };
                                    updateTaxon(taxon.id, { ranges: r, inputUnit: taxUnit });
                                  }}
                                  className="w-full min-h-[38px] px-3 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs focus:outline-none focus:border-[#276749]"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-[#17251D] font-bold block mb-1">
                                  {t.lad} #{segIdx + 1} ({taxUnit})
                                </label>
                                <NumericInput
                                  value={dispLad}
                                  onChange={(val) => {
                                    const r = [...taxon.ranges];
                                    const conv = convertUnitValue(val, taxUnit, activeSection.unit);
                                    r[segIdx] = { ...seg, lad: conv };
                                    updateTaxon(taxon.id, { ranges: r, inputUnit: taxUnit });
                                  }}
                                  className="w-full min-h-[38px] px-3 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs focus:outline-none focus:border-[#276749]"
                                />
                              </div>
                              <div className="flex items-end gap-2">
                                <div className="flex-1">
                                  <label className="text-xs text-[#17251D] font-bold block mb-1">
                                    {isFa ? 'سبک خط بازه (ممتد / نقطه‌چین)' : 'Range Line Style'}
                                  </label>
                                  <select
                                    value={seg.lineStyle || taxon.lineStyle || 'solid'}
                                    onChange={(e) => {
                                      const r = [...taxon.ranges];
                                      r[segIdx] = { ...seg, lineStyle: e.target.value as any };
                                      updateTaxon(taxon.id, {
                                        ranges: r,
                                        lineStyle:
                                          segIdx === 0 ? (e.target.value as any) : taxon.lineStyle
                                      });
                                    }}
                                    className="w-full min-h-[38px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] text-xs font-semibold focus:outline-none"
                                  >
                                    <option value="solid">
                                      {isFa ? 'پیوسته ممتد (Solid)' : 'Continuous (Solid)'}
                                    </option>
                                    <option value="dotted">
                                      {isFa ? 'نقطه‌چین (Dotted ••••)' : 'Dotted (••••)'}
                                    </option>
                                    <option value="dashed">
                                      {isFa ? 'خط‌چین (Dashed ----)' : 'Dashed (----)'}
                                    </option>
                                  </select>
                                </div>
                                {taxon.ranges.length > 1 && (
                                  <button
                                    onClick={() => {
                                      const r = taxon.ranges.filter((_, idx) => idx !== segIdx);
                                      updateTaxon(taxon.id, { ranges: r });
                                    }}
                                    className="min-h-[38px] px-2.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-lg text-xs font-bold"
                                  >
                                    ×
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Intermediate Spot Occurrences */}
                      <div className="pt-2 border-t border-[#D7E2DA] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[#46564C] font-bold">
                            {isFa ? 'نقاط مشاهده میانی:' : 'Spot Occurrences:'}
                          </span>
                          {(range.intermediateOccurrences || []).map((occ, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EAF2ED] border border-[#D7E2DA] text-[#276749] font-mono font-bold ltr-num"
                            >
                              {convertUnitValue(
                                occ.elevation,
                                activeSection.unit,
                                taxon.inputUnit || activeSection.unit
                              )}
                              {taxon.inputUnit || activeSection.unit}
                              <button
                                onClick={() => handleRemoveSpotOccurrence(taxon, idx)}
                                className="text-[#5F7065] hover:text-red-700 ms-1 font-bold cursor-pointer"
                                title={t.delete}
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            inputMode="decimal"
                            dir="ltr"
                            placeholder={
                              isFa
                                ? `ارتفاع (${taxon.inputUnit || activeSection.unit})`
                                : `Elev (${taxon.inputUnit || activeSection.unit})`
                            }
                            value={spotElevInputs[taxon.id] || ''}
                            onChange={(e) =>
                              setSpotElevInputs({
                                ...spotElevInputs,
                                [taxon.id]: normalizeNumericString(e.target.value)
                              })
                            }
                            onKeyDown={(e) => e.key === 'Enter' && handleAddSpotOccurrence(taxon)}
                            className="w-28 min-h-[36px] px-2.5 py-1 bg-white border border-[#D7E2DA] rounded-lg text-[#17251D] font-mono text-xs focus:outline-none focus:border-[#276749]"
                          />
                          <button
                            onClick={() => handleAddSpotOccurrence(taxon)}
                            className="min-h-[36px] px-3 bg-[#F5F8F6] hover:bg-[#EAF2ED] text-[#276749] border border-[#D7E2DA] rounded-lg text-xs font-bold cursor-pointer transition"
                          >
                            + {isFa ? 'ثبت مشاهده' : 'Add Spot'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= PLACEMENT & MOTION ON CANVAS TAB ================= */}
        {activeSubTab === 'placement' && (
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-2xl border border-[#D7E2DA] shadow-xs space-y-4">
              <h2 className="text-sm font-bold text-[#17251D] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'تنظیمات تخصصی نحوه قرار گرفتن، زاویه نام‌ها و فاصله ستون‌های تاکسون روی بوم'
                    : 'Global Taxon Chart Placement, Label Angle & Track Spacing'}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="text-[#17251D] block mb-1 font-bold">
                    {isFa ? 'محل قرارگیری نام علمی تاکسون‌ها:' : 'Taxon Label Placement:'}
                  </label>
                  <select
                    value={project.layout.taxonLabelPlacement || 'above_lad'}
                    onChange={(e) =>
                      updateProject({
                        ...project,
                        layout: {
                          ...project.layout,
                          taxonLabelPlacement: e.target.value as 'above_lad' | 'top_header'
                        }
                      })
                    }
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-semibold focus:outline-none focus:border-[#276749]"
                  >
                    <option value="above_lad">
                      {isFa
                        ? 'دقیقاً بالای نقطه آخرین حضور (LAD) هر تاکسون'
                        : 'Directly Above Each Taxon LAD'}
                    </option>
                    <option value="top_header">
                      {isFa ? 'در ردیف هدر بالای نمودار' : 'Aligned in Top Header Row'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-[#17251D] block mb-1 font-bold">
                    {isFa ? 'زاویه چرخش نام تاکسون‌ها:' : 'Taxon Label Rotation Angle:'}
                  </label>
                  <select
                    value={project.layout.taxonLabelAngle ?? -90}
                    onChange={(e) =>
                      updateProject({
                        ...project,
                        layout: {
                          ...project.layout,
                          taxonLabelAngle: Number(e.target.value) as -90 | -45 | 0
                        }
                      })
                    }
                    className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-semibold focus:outline-none focus:border-[#276749]"
                  >
                    <option value={-90}>{isFa ? 'عمودی استاندارد (-90 درجه)' : 'Vertical (-90°)'}</option>
                    <option value={-45}>{isFa ? 'مورب علمی (-45 درجه)' : 'Diagonal (-45°)'}</option>
                    <option value={0}>{isFa ? 'افقی (0 درجه)' : 'Horizontal (0°)'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#17251D] block mb-1 font-bold">
                    {isFa
                      ? `فاصله افقی بین ستون‌های تاکسون (${project.layout.taxonSpacing || 22}px):`
                      : `Horizontal Track Spacing (${project.layout.taxonSpacing || 22}px):`}
                  </label>
                  <input
                    type="range"
                    min={14}
                    max={55}
                    value={project.layout.taxonSpacing || 22}
                    onChange={(e) =>
                      updateProject({
                        ...project,
                        layout: {
                          ...project.layout,
                          taxonSpacing: Number(e.target.value)
                        }
                      })
                    }
                    className="w-full accent-[#276749] mt-2 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Individual Taxon Position & Movement Table */}
            <div className="p-4 bg-white rounded-2xl border border-[#D7E2DA] shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-[#17251D] flex items-center gap-2">
                <Move className="w-4 h-4 text-[#276749]" />
                <span>
                  {isFa
                    ? 'کنترل دقیق مکان و حرکت هر تاکسون روی بوم (همچنین می‌توانید مستقیماً با ماوس روی بوم بکشید)'
                    : 'Fine-Tune Individual Taxon Position on Canvas (or Drag Directly on Canvas)'}
                </span>
              </h3>

              <div className="space-y-2">
                {activeSection.taxa.map((taxon, idx) => {
                  const off = project.elementOffsets?.[`taxon-${taxon.id}`] || { x: 0, y: 0 };
                  return (
                    <div
                      key={taxon.id}
                      className="p-3 rounded-xl bg-[#F5F8F6] border border-[#D7E2DA] flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[#276749] font-bold">{idx + 1}.</span>
                        <span className="font-serif italic font-bold text-[#17251D] text-sm">
                          {taxon.scientificName}
                        </span>
                        {taxon.collinearWithTaxonId && (
                          <span className="px-2 py-0.5 rounded-md bg-[#EAF2ED] text-[#276749] font-bold text-[10px] border border-[#D7E2DA]">
                            {isFa ? 'هم‌راستا' : 'Collinear'}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[#46564C] font-semibold">
                          {isFa ? `مختصات جابجایی: X=${off.x}, Y=${off.y}` : `Offset: X=${off.x}, Y=${off.y}`}
                        </span>
                        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#D7E2DA]">
                          <button
                            type="button"
                            onClick={() => nudgeTaxonOnCanvas(taxon.id, -12, 0)}
                            className="p-1.5 hover:bg-[#EAF2ED] rounded text-[#17251D] cursor-pointer"
                            title={isFa ? 'چپ' : 'Left'}
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => nudgeTaxonOnCanvas(taxon.id, 12, 0)}
                            className="p-1.5 hover:bg-[#EAF2ED] rounded text-[#17251D] cursor-pointer"
                            title={isFa ? 'راست' : 'Right'}
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => nudgeTaxonOnCanvas(taxon.id, 0, -10)}
                            className="p-1.5 hover:bg-[#EAF2ED] rounded text-[#17251D] cursor-pointer"
                            title={isFa ? 'بالا' : 'Up'}
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => nudgeTaxonOnCanvas(taxon.id, 0, 10)}
                            className="p-1.5 hover:bg-[#EAF2ED] rounded text-[#17251D] cursor-pointer"
                            title={isFa ? 'پایین' : 'Down'}
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {(off.x !== 0 || off.y !== 0) && (
                          <button
                            type="button"
                            onClick={() => updateElementOffset(`taxon-${taxon.id}`, null)}
                            className="px-2.5 py-1 bg-[#EAF2ED] hover:bg-[#D7E2DA] text-[#276749] border border-[#D7E2DA] rounded-lg font-bold cursor-pointer"
                          >
                            {isFa ? 'مکان پیش‌فرض' : 'Reset'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= BIOZONES TAB ================= */}
        {activeSubTab === 'biozones' && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <span className="text-xs sm:text-sm text-[#46564C] font-semibold">
                {isFa
                  ? 'تعریف زون‌های زیستی متصل به مختصات واقعی ستون چینه‌شناسی'
                  : 'Biozones directly bound to the section vertical coordinate scale'}
              </span>
              <button
                onClick={handleCreateBiozone}
                className="min-h-[42px] flex items-center gap-1.5 px-4 py-2 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-sm font-bold transition cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>{t.addBiozone}</span>
              </button>
            </div>

            {activeSection.biozones.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#D7E2DA] text-[#46564C] shadow-xs">
                <Layers className="w-10 h-10 mx-auto text-[#276749] mb-2" />
                <p className="text-sm font-semibold">
                  {isFa ? 'هیچ زیست‌زونی تعریف نشده است.' : 'No biozones defined yet.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeSection.biozones.map((bz) => {
                  const isInvalidRange = bz.topElevation <= bz.bottomElevation;
                  return (
                    <div
                      key={bz.id}
                      className={`p-4 bg-white rounded-2xl border space-y-3 shadow-xs ${
                        isInvalidRange ? 'border-amber-500' : 'border-[#D7E2DA]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          dir="ltr"
                          value={bz.name}
                          onChange={(e) => updateBiozone(bz.id, { name: e.target.value })}
                          className="min-h-[40px] px-3 py-1.5 font-bold text-sm bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] flex-1 focus:outline-none focus:border-[#276749]"
                        />
                        <button
                          onClick={() => deleteBiozone(bz.id)}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-red-700"
                          title={t.delete}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {isInvalidRange && (
                        <p className="text-xs text-amber-700 font-bold">
                          {isFa
                            ? 'هشدار: مرز بالایی باید بزرگ‌تر از مرز پایینی باشد.'
                            : 'Warning: Top boundary must be greater than bottom boundary.'}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <label className="text-xs text-[#17251D] font-bold block mb-1">{t.biozoneType}</label>
                          <select
                            value={bz.type}
                            onChange={(e) =>
                              updateBiozone(bz.id, { type: e.target.value as BiozoneType })
                            }
                            className="w-full min-h-[40px] px-2.5 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] text-sm focus:outline-none"
                          >
                            <option value="range_zone">{t.rangeZone}</option>
                            <option value="interval_zone">{t.intervalZone}</option>
                            <option value="assemblage_zone">{t.assemblageZone}</option>
                            <option value="lineage_zone">{t.lineageZone}</option>
                            <option value="abundance_zone">{t.abundanceZone}</option>
                            <option value="barren_zone">
                              {isFa ? 'ناحیه فاقد زون (Not zoned / Barren)' : 'Barren / Not zoned'}
                            </option>
                          </select>
                        </div>

                        <div className="flex items-center gap-3">
                          <div>
                            <label className="text-xs text-[#17251D] font-bold block mb-1">{t.color}</label>
                            <input
                              type="color"
                              value={bz.color}
                              onChange={(e) => updateBiozone(bz.id, { color: e.target.value })}
                              className="w-10 h-10 rounded-lg border border-[#D7E2DA] bg-transparent cursor-pointer"
                            />
                          </div>
                          <div className="flex-1">
                            <label className="text-xs text-[#17251D] font-bold block mb-1">
                              {isFa ? 'شفافیت' : 'Opacity'}
                            </label>
                            <input
                              type="range"
                              min="0.1"
                              max="0.8"
                              step="0.05"
                              value={bz.opacity}
                              onChange={(e) =>
                                updateBiozone(bz.id, { opacity: parseFloat(e.target.value) })
                              }
                              className="w-full accent-[#276749] cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <label className="text-xs text-[#17251D] font-bold block mb-1">
                            {t.bottomElev} ({activeSection.unit})
                          </label>
                          <NumericInput
                            value={bz.bottomElevation}
                            onChange={(val) =>
                              updateBiozone(bz.id, {
                                bottomElevation: val
                              })
                            }
                            className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-sm focus:outline-none focus:border-[#276749]"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-[#17251D] font-bold block mb-1">
                            {t.topElev} ({activeSection.unit})
                          </label>
                          <NumericInput
                            value={bz.topElevation}
                            onChange={(val) =>
                              updateBiozone(bz.id, {
                                topElevation: val
                              })
                            }
                            className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-[#D7E2DA] rounded-xl text-[#17251D] font-mono text-sm focus:outline-none focus:border-[#276749]"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
