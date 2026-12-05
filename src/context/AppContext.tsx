/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Central Application State & Geological Modeling Context
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  StratProject,
  StratigraphicSection,
  StratigraphicLayer,
  SamplePoint,
  FossilTaxon,
  Biozone,
  ChronoUnit,
  CorrelationTieLine,
  LithologyPattern,
  CanvasTextAnnotation,
  CanvasComponentInstance,
  CanvasComponentType,
  UnitType,
  UserProfile
} from '../types/stratigraphy';
import { Language, TRANSLATIONS } from '../constants/translations';
import { SCIENTIFIC_TEMPLATES } from '../constants/templates';
import { dbService } from '../services/db';
import { reconcileSamplesWithLayers, convertUnitValue } from '../services/svgRenderer';
import {
  buildDefaultCanvasComponentsForProject,
  applyComponentAdditionToProject,
  updateCanvasComponentInProject,
  removeCanvasComponentFromProject,
  reorderCanvasComponentInProject,
  ensureLeftChronoColumnOrder
} from '../constants/canvasToolboxConfig';

export type NavTab =
  | 'home'
  | 'projects'
  | 'editor'
  | 'biostrat'
  | 'correlation'
  | 'lithology'
  | 'templates'
  | 'layout'
  | 'export'
  | 'import'
  | 'guide'
  | 'profile'
  | 'tests'
  | 'settings';

const DEFAULT_USER_PROFILE: UserProfile = {
  fullName: 'انجمن علمی زمین‌شناسی دانشگاه بین‌المللی امام خمینی (ره)',
  roleTitle: 'ابوالفضل ترک — دبیر انجمن علمی زمین‌شناسی',
  university: 'دانشگاه بین‌المللی امام خمینی (ره) قزوین',
  department: 'گروه علوم زمین / انجمن علمی زمین‌شناسی',
  specialty: 'چینه‌شناسی و زیست‌چینه‌شناسی',
  bio: '',
  email: 'geology@ikiu.ac.ir',
  orcid: '',
  researchInterests: 'چینه‌شناسی، زیست‌چینه‌شناسی، رسوب‌شناسی، پالئونتولوژی',
  societyPageId: '@ikiu.geology',
  societyTelegramId: '@geologyikiu',
  secretaryPhone: '09908515667',
  defaultUnit: 'm',
  defaultLegendLanguage: 'both'
};

interface AppContextType {
  project: StratProject;
  activeSection: StratigraphicSection | null;
  language: Language;
  t: typeof TRANSLATIONS.en;
  activeTab: NavTab;
  selectedElementId: string | null;
  selectedType:
    | 'layer'
    | 'sample'
    | 'taxon'
    | 'biozone'
    | 'tie'
    | 'section'
    | 'chrono'
    | 'annotation'
    | 'component'
    | null;
  zoom: number;
  panOffset: { x: number; y: number };
  canUndo: boolean;
  canRedo: boolean;
  isSaving: boolean;
  lastSavedAt: string | null;
  theme: 'light' | 'dark';
  canvasSheetVisible: boolean;
  canvasComponents: CanvasComponentInstance[];
  userProfile: UserProfile;

  setLanguage: (lang: Language) => void;
  setActiveTab: (tab: NavTab) => void;
  setZoom: (z: number | ((prev: number) => number)) => void;
  setPanOffset: (pos: { x: number; y: number } | ((prev: { x: number; y: number }) => { x: number; y: number })) => void;
  resetView: () => void;
  selectElement: (id: string | null, type?: any) => void;
  setActiveSectionId: (id: string) => void;
  setTheme: (t: 'light' | 'dark') => void;
  setCanvasSheetVisible: (v: boolean) => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;

  undo: () => void;
  redo: () => void;

  // Project operations
  updateProject: (updated: StratProject, recordHistory?: boolean) => void;
  loadProject: (p: StratProject) => void;
  createNewProject: (title?: string) => void;
  loadTemplate: (templateId: string) => void;
  saveCurrentProject: () => Promise<void>;

  // Section operations
  addSection: (name?: string) => void;
  updateActiveSection: (patch: Partial<StratigraphicSection>) => void;
  deleteSection: (id: string) => void;

  // Layer operations
  addLayer: (layerData?: Partial<StratigraphicLayer>) => void;
  updateLayer: (layerId: string, patch: Partial<StratigraphicLayer>) => void;
  deleteLayer: (layerId: string) => void;
  duplicateLayer: (layerId: string) => void;
  reorderLayers: (newLayers: StratigraphicLayer[]) => void;
  moveLayerOrder: (layerId: string, direction: 'up' | 'down') => void;

  // Sample operations
  addSample: (sample: SamplePoint) => void;
  updateSample: (id: string, patch: Partial<SamplePoint>) => void;
  deleteSample: (id: string) => void;

  // Taxon operations
  addTaxon: (taxon: FossilTaxon) => void;
  updateTaxon: (id: string, patch: Partial<FossilTaxon>) => void;
  deleteTaxon: (id: string) => void;
  reorderTaxon: (taxonId: string, direction: 'left' | 'right') => void;

  // Biozone operations
  addBiozone: (bz: Biozone) => void;
  updateBiozone: (id: string, patch: Partial<Biozone>) => void;
  deleteBiozone: (id: string) => void;

  // Chrono operations
  addChronoUnit: (cu: ChronoUnit) => void;
  updateChronoUnit: (id: string, patch: Partial<ChronoUnit>) => void;
  deleteChronoUnit: (id: string) => void;

  // Correlation operations
  addTieLine: (tie: CorrelationTieLine) => void;
  updateTieLine: (id: string, patch: Partial<CorrelationTieLine>) => void;
  deleteTieLine: (id: string) => void;

  // Custom Patterns, Annotations, Unit Conversion & Canvas Clear
  addCustomPattern: (pattern: LithologyPattern) => void;
  addAnnotation: (ann: CanvasTextAnnotation) => void;
  updateAnnotation: (id: string, patch: Partial<CanvasTextAnnotation>) => void;
  deleteAnnotation: (id: string) => void;
  convertProjectUnit: (targetUnit: UnitType) => void;
  clearCanvas: () => void;

  // Modular Canvas Component Toolbox operations
  addCanvasComponent: (
    type: CanvasComponentType,
    options?: { allowDuplicate?: boolean }
  ) => { component: CanvasComponentInstance; wasExistingSingleton: boolean };
  updateCanvasComponent: (id: string, patch: Partial<CanvasComponentInstance>) => void;
  removeCanvasComponent: (id: string) => void;
  duplicateCanvasComponent: (id: string) => void;
  reorderCanvasComponent: (id: string, direction: 'up' | 'down') => void;
  toggleCanvasComponentVisibility: (id: string) => void;
  updateElementOffset: (
    key: string,
    offset: { x: number; y: number } | null,
    recordHistory?: boolean
  ) => void;
}

function sanitizeProject(raw: StratProject | null | undefined): StratProject {
  const fallback = SCIENTIFIC_TEMPLATES[2].createProject();
  if (!raw || !Array.isArray(raw.sections) || raw.sections.length === 0) {
    return fallback;
  }

  const safeSections: StratigraphicSection[] = raw.sections.map((sec, sIdx) => {
    const baseElev = typeof sec.baseElevation === 'number' && !isNaN(sec.baseElevation) ? sec.baseElevation : 0;
    let curr = baseElev;
    const safeLayers: StratigraphicLayer[] = (Array.isArray(sec.layers)
      ? sec.layers
      : fallback.sections[0].layers
    ).map((l, idx) => {
      const thick = Math.max(0.0001, Number(l.thickness) || 1.0);
      const bot = typeof l.bottomElevation === 'number' && !isNaN(l.bottomElevation) ? l.bottomElevation : curr;
      const top = typeof l.topElevation === 'number' && !isNaN(l.topElevation) && l.topElevation > bot ? l.topElevation : Number((bot + thick).toFixed(4));
      curr = top;
      return {
        ...l,
        id: l.id || `lay_${sIdx}_${idx}`,
        order: idx,
        name: l.name || `Bed ${idx + 1}`,
        lithologyId: l.lithologyId || 'limestone',
        thickness: Number(thick.toFixed(4)),
        bottomElevation: Number(bot.toFixed(4)),
        topElevation: Number(top.toFixed(4)),
        bottomContact: l.bottomContact || 'sharp',
        topContact: l.topContact || 'sharp',
        color: l.color || '#ffffff'
      };
    });

    return {
      ...sec,
      id: sec.id || `sec_${sIdx}`,
      name: sec.name || `Section ${sIdx + 1}`,
      unit: sec.unit || raw.unit || 'm',
      direction: sec.direction || 'upward',
      columnWidth: Number(sec.columnWidth) || 110,
      layers: safeLayers,
      samples: Array.isArray(sec.samples) ? sec.samples : [],
      taxa: Array.isArray(sec.taxa) ? sec.taxa : [],
      biozones: Array.isArray(sec.biozones) ? sec.biozones : [],
      chronoUnits: Array.isArray(sec.chronoUnits) ? sec.chronoUnits : [],
      taxonConnections: Array.isArray(sec.taxonConnections) ? sec.taxonConnections : []
    };
  });

  return {
    ...fallback,
    ...raw,
    sections: safeSections,
    activeSectionId: safeSections.some((s) => s.id === raw.activeSectionId)
      ? raw.activeSectionId
      : safeSections[0].id,
    correlationLines: Array.isArray(raw.correlationLines) ? raw.correlationLines : [],
    customPatterns: Array.isArray(raw.customPatterns) ? raw.customPatterns : [],
    annotations: Array.isArray(raw.annotations) ? raw.annotations : [],
    elementOffsets: raw.elementOffsets || {},
    canvasComponents: Array.isArray(raw.canvasComponents)
      ? raw.layout?.customColumnOrder
        ? raw.canvasComponents
        : ensureLeftChronoColumnOrder(raw.canvasComponents)
      : undefined,
    layout: {
      ...fallback.layout,
      ...(raw.layout || {}),
      legendPosition: raw.layout?.legendPosition || 'bottom',
      legendLanguage: raw.layout?.legendLanguage || 'both',
      marginsMm: {
        top: raw.layout?.marginsMm?.top ?? 14,
        bottom: raw.layout?.marginsMm?.bottom ?? 14,
        left: raw.layout?.marginsMm?.left ?? 14,
        right: raw.layout?.marginsMm?.right ?? 14
      }
    }
  };
}

const CURRENT_PROJECT_STORAGE_KEY = 'strati_active_project_data_v1';
const ACTIVE_PROJECT_ID_KEY = 'strati_active_project_id_v1';
const ACTIVE_TAB_STORAGE_KEY = 'strati_active_nav_tab_v1';
const LAST_SAVED_AT_KEY = 'strati_last_saved_at_v1';

function persistProjectSync(proj: StratProject) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CURRENT_PROJECT_STORAGE_KEY, JSON.stringify(proj));
    window.localStorage.setItem(ACTIVE_PROJECT_ID_KEY, proj.id);
    window.localStorage.setItem(LAST_SAVED_AT_KEY, new Date().toISOString());
  } catch (e) {
    console.error('Failed to persist project synchronously', e);
  }
}

function getInitialProject(): StratProject {
  if (typeof window !== 'undefined') {
    try {
      const cached = window.localStorage.getItem(CURRENT_PROJECT_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
          const rawStr = JSON.stringify(parsed);
          const isOldAsmari = rawStr.includes('Asmari') || rawStr.includes('آسماری');
          if (!isOldAsmari) {
            return sanitizeProject(parsed);
          }
        }
      }
    } catch (e) {
      console.error('Failed to load initial project from localStorage', e);
    }
  }
  return sanitizeProject(SCIENTIFIC_TEMPLATES[2].createProject());
}

function getInitialTab(): NavTab {
  if (typeof window !== 'undefined') {
    try {
      const savedTab = window.localStorage.getItem(ACTIVE_TAB_STORAGE_KEY);
      if (savedTab === 'editor' || savedTab === 'home' || savedTab === 'projects' || savedTab === 'analytics' || savedTab === 'settings') {
        return savedTab as NavTab;
      }
    } catch (e) {
      console.error(e);
    }
  }
  return 'editor';
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [project, setProject] = useState<StratProject>(getInitialProject);
  const [language, setLanguageState] = useState<Language>('fa');
  const [activeTab, setActiveTabState] = useState<NavTab>(getInitialTab);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<any>(null);
  const [zoom, setZoom] = useState<number>(1.0);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem(LAST_SAVED_AT_KEY) || new Date().toISOString();
    }
    return null;
  });
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [canvasSheetVisible, setCanvasSheetVisible] = useState<boolean>(true);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('strati_user_profile_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            ...DEFAULT_USER_PROFILE,
            ...parsed,
            societyPageId: parsed.societyPageId || DEFAULT_USER_PROFILE.societyPageId,
            societyTelegramId: parsed.societyTelegramId || DEFAULT_USER_PROFILE.societyTelegramId,
            secretaryPhone: parsed.secretaryPhone || DEFAULT_USER_PROFILE.secretaryPhone
          };
        }
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_USER_PROFILE;
  });

  const projectRef = useRef<StratProject>(project);
  projectRef.current = project;

  const setActiveTab = useCallback((tab: NavTab) => {
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, tab);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const updateUserProfile = useCallback((patch: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const next = { ...prev, ...patch };
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('strati_user_profile_v1', JSON.stringify(next));
        } catch (e) {
          console.error(e);
        }
      }
      return next;
    });
  }, []);

  // History stacks
  const [past, setPast] = useState<StratProject[]>([]);
  const [future, setFuture] = useState<StratProject[]>([]);

  // Translations object
  const t = useMemo(() => TRANSLATIONS[language], [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    // Initial check from IndexedDB: if no project was cached in localStorage, load the latest project from IndexedDB
    const cached = typeof window !== 'undefined' ? window.localStorage.getItem(CURRENT_PROJECT_STORAGE_KEY) : null;
    if (!cached) {
      dbService.getProjects().then((list) => {
        if (list && list.length > 0) {
          const sorted = [...list].sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
          const best = sorted[0];
          const rawJson = JSON.stringify(best);
          const isOldAsmari = rawJson.includes('Asmari') || rawJson.includes('آسماری');
          if (!isOldAsmari) {
            const loaded = sanitizeProject(best);
            setProject(loaded);
            persistProjectSync(loaded);
            setLastSavedAt(loaded.updatedAt || new Date().toISOString());
          }
        }
      }).catch(console.error);
    }
    // Set initial dir
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, []);

  // Browser exit and visibility listeners for immediate state flush
  useEffect(() => {
    const handleExit = () => {
      if (projectRef.current) {
        persistProjectSync(projectRef.current);
        dbService.saveProject(projectRef.current).catch(console.error);
      }
    };

    window.addEventListener('beforeunload', handleExit);
    window.addEventListener('pagehide', handleExit);
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden' && projectRef.current) {
        persistProjectSync(projectRef.current);
        dbService.saveProject(projectRef.current).catch(console.error);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('beforeunload', handleExit);
      window.removeEventListener('pagehide', handleExit);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const activeSection = useMemo(() => {
    return project.sections.find((s) => s.id === project.activeSectionId) || project.sections[0] || null;
  }, [project]);

  // Recalculates layer elevations when thicknesses change (supports m, cm, and mm precision)
  const recalculateLayers = useCallback((layers: StratigraphicLayer[], baseElev = 0): StratigraphicLayer[] => {
    let curr = baseElev;
    return layers.map((l, idx) => {
      const bot = curr;
      const top = curr + Math.max(0.0001, l.thickness);
      curr = top;
      return {
        ...l,
        order: idx,
        bottomElevation: Number(bot.toFixed(4)),
        topElevation: Number(top.toFixed(4))
      };
    });
  }, []);

  const updateProject = useCallback(
    (updated: StratProject, recordHistory = true) => {
      const stamped: StratProject = {
        ...updated,
        updatedAt: new Date().toISOString()
      };
      if (recordHistory) {
        setPast((prev) => [...prev.slice(-25), project]);
        setFuture([]);
      }
      setProject(stamped);
      persistProjectSync(stamped);
      setLastSavedAt(stamped.updatedAt);
      dbService.saveProject(stamped).catch(console.error);
    },
    [project]
  );

  const undo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    setFuture((prev) => [project, ...prev]);
    setPast(newPast);
    setProject(previous);
    setCanvasSheetVisible(true);
    dbService.saveProject(previous).catch(console.error);
  }, [past, project]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    const newFuture = future.slice(1);
    setPast((prev) => [...prev, project]);
    setFuture(newFuture);
    setProject(next);
    setCanvasSheetVisible(true);
    dbService.saveProject(next).catch(console.error);
  }, [future, project]);

  const resetView = useCallback(() => {
    setZoom(1.0);
    setPanOffset({ x: 0, y: 0 });
  }, []);

  const selectElement = useCallback((id: string | null, type: any = null) => {
    setSelectedElementId(id);
    setSelectedType(type);
  }, []);

  const setActiveSectionId = useCallback(
    (id: string) => {
      updateProject({ ...project, activeSectionId: id }, false);
      setSelectedElementId(null);
      setCanvasSheetVisible(true);
    },
    [project, updateProject]
  );

  const loadProject = useCallback((p: StratProject) => {
    const clean = sanitizeProject(p);
    setProject(clean);
    setPast([]);
    setFuture([]);
    setSelectedElementId(null);
    setPanOffset({ x: 0, y: 0 });
    setCanvasSheetVisible(true);
    persistProjectSync(clean);
    setLastSavedAt(clean.updatedAt || new Date().toISOString());
    dbService.saveProject(clean).catch(console.error);
  }, []);

  const createNewProject = useCallback(
    (title = 'ستون چینه‌شناسی جدید') => {
      const secId = `sec_${Date.now()}`;
      const newProj: StratProject = {
        id: `proj_${Date.now()}`,
        title,
        author: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        unit: 'm',
        version: '1.0',
        sections: [
          {
            id: secId,
            name: 'مقطع ۱ / Section 1',
            region: '',
            unit: 'm',
            direction: 'upward',
            baseElevation: 0,
            columnWidth: 110,
            layers: [],
            samples: [],
            taxa: [],
            biozones: [],
            chronoUnits: []
          }
        ],
        activeSectionId: secId,
        correlationLines: [],
        customPatterns: [],
        annotations: [],
        canvasComponents: [],
        layout: {
          paperSize: 'A4',
          orientation: 'portrait',
          customWidthMm: 210,
          customHeightMm: 297,
          marginsMm: { top: 14, bottom: 14, left: 14, right: 14 },
          figureNumber: '',
          title: '',
          subtitle: '',
          author: '',
          affiliation: '',
          showFigureBorder: false,
          showGridLines: false,
          showLegend: true,
          legendPosition: 'bottom',
          legendLanguage: 'both',
          legendColumns: 3,
          showScaleBar: true,
          scaleBarMeters: 4,
          scaleInterval: 2,
          scaleSubdivisions: 2,
          scalePosition: 'left',
          verticalScaleRatio: 16,
          fontSize: 11,
          fontFamily: 'Vazirmatn, Inter, system-ui, sans-serif',
          showChronoColumn: true,
          showSampleColumn: true,
          showFossilChart: true,
          showBiozoneColumn: true,
          showBedLabelsInColumn: true,
          showBedNumbersInColumn: false
        }
      };
      loadProject(newProj);
      setCanvasSheetVisible(true);
      setActiveTab('editor');
    },
    [loadProject]
  );

  const loadTemplate = useCallback(
    (templateId: string) => {
      const tDef = SCIENTIFIC_TEMPLATES.find((t) => t.id === templateId) || SCIENTIFIC_TEMPLATES[0];
      const newProj = tDef.createProject();
      loadProject(newProj);
      setCanvasSheetVisible(true);
      setActiveTab('editor');
    },
    [loadProject]
  );

  const saveCurrentProject = useCallback(async () => {
    setIsSaving(true);
    const stamped = {
      ...project,
      updatedAt: new Date().toISOString()
    };
    persistProjectSync(stamped);
    setProject(stamped);
    await dbService.saveProject(stamped);
    setLastSavedAt(stamped.updatedAt);
    setTimeout(() => setIsSaving(false), 400);
  }, [project]);

  // Section handlers
  const addSection = useCallback(
    (name = 'New Section') => {
      const newSec: StratigraphicSection = {
        id: `sec_${Date.now()}`,
        name,
        region: '',
        unit: project.unit,
        direction: 'upward',
        columnWidth: 110,
        layers: [],
        samples: [],
        taxa: [],
        biozones: [],
        chronoUnits: []
      };
      updateProject({
        ...project,
        sections: [...project.sections, newSec],
        activeSectionId: newSec.id
      });
      setCanvasSheetVisible(true);
    },
    [project, updateProject]
  );

  const updateActiveSection = useCallback(
    (patch: Partial<StratigraphicSection>) => {
      if (!activeSection) return;
      const updatedSecs = project.sections.map((sec) => (sec.id === activeSection.id ? { ...sec, ...patch } : sec));
      updateProject({ ...project, sections: updatedSecs });
    },
    [activeSection, project, updateProject]
  );

  const deleteSection = useCallback(
    (id: string) => {
      if (project.sections.length <= 1) return; // Keep at least one
      const updatedSecs = project.sections.filter((s) => s.id !== id);
      updateProject({
        ...project,
        sections: updatedSecs,
        activeSectionId: updatedSecs[0].id
      });
    },
    [project, updateProject]
  );

  // Layer handlers
  const addLayer = useCallback(
    (layerData?: Partial<StratigraphicLayer>) => {
      if (!activeSection) return;
      const layers = [...activeSection.layers];
      const newOrder = layers.length;
      const newLay: StratigraphicLayer = {
        id: `lay_${Date.now()}`,
        order: newOrder,
        name: `Bed ${newOrder + 1}`,
        lithologyId: 'limestone',
        thickness: 3.0,
        bottomElevation: 0,
        topElevation: 0,
        weatheringProfile: 0.8,
        color: '#ffffff',
        bottomContact: 'sharp',
        topContact: 'sharp',
        description: '',
        ...layerData
      };
      const baseElev = activeSection.baseElevation || 0;
      const updatedLayers = recalculateLayers([...layers, newLay], baseElev);
      const updatedSamples = reconcileSamplesWithLayers(activeSection.samples, updatedLayers, baseElev);
      const updatedSecs = project.sections.map((sec) =>
        sec.id === activeSection.id
          ? { ...sec, layers: updatedLayers, samples: updatedSamples }
          : sec
      );
      let nextProj: StratProject = { ...project, sections: updatedSecs };
      if (Array.isArray(nextProj.canvasComponents)) {
        if (!nextProj.canvasComponents.some((c) => c.type === 'thickness_axis')) {
          nextProj = applyComponentAdditionToProject(nextProj, 'thickness_axis').updatedProject;
        }
        if (!nextProj.canvasComponents?.some((c) => c.type === 'lithology_column')) {
          nextProj = applyComponentAdditionToProject(nextProj, 'lithology_column').updatedProject;
        }
      }
      updateProject(nextProj);
      setSelectedElementId(newLay.id);
      setSelectedType('layer');
      setCanvasSheetVisible(true);
    },
    [activeSection, project, recalculateLayers, updateProject]
  );

  const updateLayer = useCallback(
    (layerId: string, patch: Partial<StratigraphicLayer>) => {
      if (!activeSection) return;
      const layers = activeSection.layers.map((l) => (l.id === layerId ? { ...l, ...patch } : l));
      const baseElev = activeSection.baseElevation || 0;
      const recalculated = recalculateLayers(layers, baseElev);
      const updatedSamples = reconcileSamplesWithLayers(activeSection.samples, recalculated, baseElev);
      updateActiveSection({ layers: recalculated, samples: updatedSamples });
    },
    [activeSection, recalculateLayers, updateActiveSection]
  );

  const deleteLayer = useCallback(
    (layerId: string) => {
      if (!activeSection) return;
      const filtered = activeSection.layers.filter((l) => l.id !== layerId);
      const baseElev = activeSection.baseElevation || 0;
      const recalculated = recalculateLayers(filtered, baseElev);
      const updatedSamples = reconcileSamplesWithLayers(activeSection.samples, recalculated, baseElev);
      updateActiveSection({ layers: recalculated, samples: updatedSamples });
      if (selectedElementId === layerId) {
        setSelectedElementId(null);
        setSelectedType(null);
      }
    },
    [activeSection, recalculateLayers, selectedElementId, updateActiveSection]
  );

  const clearCanvas = useCallback(() => {
    if (!activeSection) return;
    const updatedSecs = project.sections.map((sec) =>
      sec.id === activeSection.id
        ? {
            ...sec,
            layers: [],
            samples: [],
            taxa: [],
            biozones: [],
            chronoUnits: []
          }
        : sec
    );
    updateProject({
      ...project,
      sections: updatedSecs,
      annotations: [],
      canvasComponents: []
    });
    setSelectedElementId(null);
    setSelectedType(null);
    setCanvasSheetVisible(false);
  }, [activeSection, project, updateProject]);

  const duplicateLayer = useCallback(
    (layerId: string) => {
      if (!activeSection) return;
      const idx = activeSection.layers.findIndex((l) => l.id === layerId);
      if (idx === -1) return;
      const target = activeSection.layers[idx];
      const cloned: StratigraphicLayer = {
        ...target,
        id: `lay_${Date.now()}`,
        name: `${target.name} (Copy)`
      };
      const newLayers = [...activeSection.layers];
      newLayers.splice(idx + 1, 0, cloned);
      const baseElev = activeSection.baseElevation || 0;
      const recalculated = recalculateLayers(newLayers, baseElev);
      const updatedSamples = reconcileSamplesWithLayers(activeSection.samples, recalculated, baseElev);
      updateActiveSection({ layers: recalculated, samples: updatedSamples });
      setSelectedElementId(cloned.id);
      setSelectedType('layer');
    },
    [activeSection, recalculateLayers, updateActiveSection]
  );

  const reorderLayers = useCallback(
    (newLayers: StratigraphicLayer[]) => {
      const baseElev = activeSection?.baseElevation || 0;
      const recalculated = recalculateLayers(newLayers, baseElev);
      const updatedSamples = activeSection
        ? reconcileSamplesWithLayers(activeSection.samples, recalculated, baseElev)
        : [];
      updateActiveSection({ layers: recalculated, samples: updatedSamples });
    },
    [activeSection, recalculateLayers, updateActiveSection]
  );

  const moveLayerOrder = useCallback(
    (layerId: string, direction: 'up' | 'down') => {
      if (!activeSection) return;
      const idx = activeSection.layers.findIndex((l) => l.id === layerId);
      if (idx === -1) return;
      const targetIdx = direction === 'up' ? idx + 1 : idx - 1;
      if (targetIdx < 0 || targetIdx >= activeSection.layers.length) return;
      const copy = [...activeSection.layers];
      const temp = copy[idx];
      copy[idx] = copy[targetIdx];
      copy[targetIdx] = temp;
      reorderLayers(copy);
    },
    [activeSection, reorderLayers]
  );

  // Sample handlers (prevents duplicate IDs and reconciles relative/absolute positioning)
  const addSample = useCallback(
    (sample: SamplePoint) => {
      if (!activeSection) return;
      const uniqueId = activeSection.samples.some((s) => s.id === sample.id)
        ? `${sample.id}_${Date.now()}`
        : sample.id;
      const newSample = { ...sample, id: uniqueId };
      const reconciled = reconcileSamplesWithLayers(
        [...activeSection.samples, newSample],
        activeSection.layers,
        activeSection.baseElevation || 0
      );
      const updatedSecs = project.sections.map((sec) =>
        sec.id === activeSection.id ? { ...sec, samples: reconciled } : sec
      );
      let nextProj: StratProject = {
        ...project,
        sections: updatedSecs,
        layout: { ...project.layout, showSampleColumn: true }
      };
      if (Array.isArray(nextProj.canvasComponents)) {
        if (!nextProj.canvasComponents.some((c) => c.type === 'sample_column')) {
          nextProj = applyComponentAdditionToProject(nextProj, 'sample_column').updatedProject;
        } else {
          nextProj = {
            ...nextProj,
            canvasComponents: nextProj.canvasComponents.map((c) =>
              c.type === 'sample_column' ? { ...c, visible: true } : c
            )
          };
        }
      }
      updateProject(nextProj);
      setSelectedElementId(uniqueId);
      setSelectedType('sample');
      setCanvasSheetVisible(true);
    },
    [activeSection, project, updateProject]
  );

  const updateSample = useCallback(
    (id: string, patch: Partial<SamplePoint>) => {
      if (!activeSection) return;
      const samples = activeSection.samples.map((s) => (s.id === id ? { ...s, ...patch } : s));
      const reconciled = reconcileSamplesWithLayers(
        samples,
        activeSection.layers,
        activeSection.baseElevation || 0
      );
      updateActiveSection({ samples: reconciled });
    },
    [activeSection, updateActiveSection]
  );

  const deleteSample = useCallback(
    (id: string) => {
      if (!activeSection) return;
      updateActiveSection({ samples: activeSection.samples.filter((s) => s.id !== id) });
      if (selectedElementId === id) setSelectedElementId(null);
    },
    [activeSection, selectedElementId, updateActiveSection]
  );

  // Taxon handlers
  const addTaxon = useCallback(
    (taxon: FossilTaxon) => {
      if (!activeSection) return;
      const updatedTaxa = [...activeSection.taxa, taxon];
      const updatedSecs = project.sections.map((sec) =>
        sec.id === activeSection.id ? { ...sec, taxa: updatedTaxa } : sec
      );
      let nextProj: StratProject = {
        ...project,
        sections: updatedSecs,
        layout: { ...project.layout, showFossilChart: true }
      };

      if (Array.isArray(nextProj.canvasComponents)) {
        if (!nextProj.canvasComponents.some((c) => c.type === 'fossil_chart')) {
          nextProj = applyComponentAdditionToProject(nextProj, 'fossil_chart').updatedProject;
        } else {
          nextProj = {
            ...nextProj,
            canvasComponents: nextProj.canvasComponents.map((c) =>
              c.type === 'fossil_chart' || c.type === 'taxon_labels' ? { ...c, visible: true } : c
            )
          };
        }
      }
      updateProject(nextProj);
      setSelectedElementId(taxon.id);
      setSelectedType('taxon');
      setCanvasSheetVisible(true);
    },
    [activeSection, project, updateProject]
  );

  const updateTaxon = useCallback(
    (id: string, patch: Partial<FossilTaxon>) => {
      if (!activeSection) return;
      const taxa = activeSection.taxa.map((t) => (t.id === id ? { ...t, ...patch } : t));
      updateActiveSection({ taxa });
    },
    [activeSection, updateActiveSection]
  );

  const deleteTaxon = useCallback(
    (id: string) => {
      if (!activeSection) return;
      updateActiveSection({ taxa: activeSection.taxa.filter((t) => t.id !== id) });
      if (selectedElementId === id) setSelectedElementId(null);
    },
    [activeSection, selectedElementId, updateActiveSection]
  );

  const reorderTaxon = useCallback(
    (taxonId: string, direction: 'left' | 'right') => {
      if (!activeSection) return;
      const idx = activeSection.taxa.findIndex((t) => t.id === taxonId);
      if (idx === -1) return;
      const targetIdx = direction === 'left' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= activeSection.taxa.length) return;
      const copy = [...activeSection.taxa];
      const temp = copy[idx];
      copy[idx] = copy[targetIdx];
      copy[targetIdx] = temp;
      updateActiveSection({ taxa: copy });
    },
    [activeSection, updateActiveSection]
  );

  // Biozone handlers
  const addBiozone = useCallback(
    (bz: Biozone) => {
      if (!activeSection) return;
      const updatedBiozones = [...activeSection.biozones, bz];
      const updatedSecs = project.sections.map((sec) =>
        sec.id === activeSection.id ? { ...sec, biozones: updatedBiozones } : sec
      );
      let nextProj: StratProject = {
        ...project,
        sections: updatedSecs,
        layout: { ...project.layout, showBiozoneColumn: true }
      };

      if (Array.isArray(nextProj.canvasComponents)) {
        if (!nextProj.canvasComponents.some((c) => c.type === 'biozone_column')) {
          nextProj = applyComponentAdditionToProject(nextProj, 'biozone_column').updatedProject;
        } else {
          nextProj = {
            ...nextProj,
            canvasComponents: nextProj.canvasComponents.map((c) =>
              c.type === 'biozone_column' ? { ...c, visible: true } : c
            )
          };
        }
      }
      updateProject(nextProj);
      setSelectedElementId(bz.id);
      setSelectedType('biozone');
      setCanvasSheetVisible(true);
    },
    [activeSection, project, updateProject]
  );

  const updateBiozone = useCallback(
    (id: string, patch: Partial<Biozone>) => {
      if (!activeSection) return;
      const biozones = activeSection.biozones.map((b) => (b.id === id ? { ...b, ...patch } : b));
      updateActiveSection({ biozones });
    },
    [activeSection, updateActiveSection]
  );

  const deleteBiozone = useCallback(
    (id: string) => {
      if (!activeSection) return;
      updateActiveSection({ biozones: activeSection.biozones.filter((b) => b.id !== id) });
      if (selectedElementId === id) setSelectedElementId(null);
    },
    [activeSection, selectedElementId, updateActiveSection]
  );

  // Chrono handlers
  const addChronoUnit = useCallback(
    (cu: ChronoUnit) => {
      if (!activeSection) return;
      const updatedSecs = project.sections.map((sec) =>
        sec.id === activeSection.id
          ? { ...sec, chronoUnits: [...sec.chronoUnits, cu] }
          : sec
      );
      let nextProj: StratProject = { ...project, sections: updatedSecs };
      if (Array.isArray(nextProj.canvasComponents)) {
        const headerLower = (cu.columnHeader || cu.level || '').toLowerCase();
        const targetType: CanvasComponentType =
          headerLower.includes('era') || headerLower.includes('دوران') || cu.level === 'Era' || cu.level === 'Eon'
            ? 'era_column'
            : headerLower.includes('period') || headerLower.includes('system') || headerLower.includes('دوره') || cu.level === 'Period'
            ? 'period_column'
            : headerLower.includes('series') || headerLower.includes('epoch') || headerLower.includes('اپوچ') || cu.level === 'Epoch' || cu.level === 'Series'
            ? 'series_column'
            : headerLower.includes('stage') || headerLower.includes('age') || headerLower.includes('سن') || headerLower.includes('اشکوب') || cu.level === 'Age' || cu.level === 'Stage'
            ? 'stage_age_column'
            : 'rock_unit_column';
        nextProj = applyComponentAdditionToProject(nextProj, targetType).updatedProject;
      }
      updateProject(nextProj);
      setSelectedElementId(cu.id);
      setSelectedType('chrono');
      setCanvasSheetVisible(true);
    },
    [activeSection, project, updateProject]
  );

  const updateChronoUnit = useCallback(
    (id: string, patch: Partial<ChronoUnit>) => {
      if (!activeSection) return;
      const normalizedPatch: Partial<ChronoUnit> =
        patch.nameEn !== undefined && patch.nameFa === undefined
          ? { ...patch, nameFa: patch.nameEn }
          : patch;
      const chronoUnits = activeSection.chronoUnits.map((c) =>
        c.id === id ? { ...c, ...normalizedPatch } : c
      );
      updateActiveSection({ chronoUnits });
    },
    [activeSection, updateActiveSection]
  );

  const deleteChronoUnit = useCallback(
    (id: string) => {
      if (!activeSection) return;
      updateActiveSection({ chronoUnits: activeSection.chronoUnits.filter((c) => c.id !== id) });
    },
    [activeSection, updateActiveSection]
  );

  // Correlation Tie-Line handlers
  const addTieLine = useCallback(
    (tie: CorrelationTieLine) => {
      updateProject({
        ...project,
        correlationLines: [...project.correlationLines, tie]
      });
      setSelectedElementId(tie.id);
      setSelectedType('tie');
    },
    [project, updateProject]
  );

  const updateTieLine = useCallback(
    (id: string, patch: Partial<CorrelationTieLine>) => {
      const correlationLines = project.correlationLines.map((t) => (t.id === id ? { ...t, ...patch } : t));
      updateProject({ ...project, correlationLines });
    },
    [project, updateProject]
  );

  const deleteTieLine = useCallback(
    (id: string) => {
      updateProject({
        ...project,
        correlationLines: project.correlationLines.filter((t) => t.id !== id)
      });
      if (selectedElementId === id) setSelectedElementId(null);
    },
    [project, selectedElementId, updateProject]
  );

  // Custom Patterns (replaces existing pattern with same id so default patterns can also be customized)
  const addCustomPattern = useCallback(
    (pattern: LithologyPattern) => {
      const existing = (project.customPatterns || []).filter((p) => p.id !== pattern.id);
      updateProject({
        ...project,
        customPatterns: [...existing, pattern]
      });
    },
    [project, updateProject]
  );

  // Canvas Freeform Text Annotation handlers
  const addAnnotation = useCallback(
    (ann: CanvasTextAnnotation) => {
      updateProject({
        ...project,
        annotations: [...(project.annotations || []), ann]
      });
      setSelectedElementId(ann.id);
      setSelectedType('annotation');
      setCanvasSheetVisible(true);
    },
    [project, updateProject]
  );

  const updateAnnotation = useCallback(
    (id: string, patch: Partial<CanvasTextAnnotation>) => {
      const annotations = (project.annotations || []).map((a) => (a.id === id ? { ...a, ...patch } : a));
      updateProject({ ...project, annotations });
    },
    [project, updateProject]
  );

  const deleteAnnotation = useCallback(
    (id: string) => {
      updateProject({
        ...project,
        annotations: (project.annotations || []).filter((a) => a.id !== id)
      });
      if (selectedElementId === id) {
        setSelectedElementId(null);
        setSelectedType(null);
      }
    },
    [project, selectedElementId, updateProject]
  );

  // Mathematical unit conversion across project (m <-> cm <-> mm <-> ft)
  const convertProjectUnit = useCallback(
    (targetUnit: UnitType) => {
      const fromUnit = project.unit;
      if (fromUnit === targetUnit) return;

      const conv = (v: number) => convertUnitValue(v, fromUnit, targetUnit);

      const convertedSections = project.sections.map((sec) => ({
        ...sec,
        unit: targetUnit,
        baseElevation: sec.baseElevation !== undefined ? conv(sec.baseElevation) : undefined,
        maxScaleElevation:
          sec.maxScaleElevation !== undefined ? conv(sec.maxScaleElevation) : undefined,
        layers: sec.layers.map((l) => ({
          ...l,
          thickness: conv(l.thickness),
          bottomElevation: conv(l.bottomElevation),
          topElevation: conv(l.topElevation)
        })),
        samples: sec.samples.map((s) => ({
          ...s,
          elevation: conv(s.elevation),
          offsetFromLayerBase:
            s.offsetFromLayerBase !== undefined ? conv(s.offsetFromLayerBase) : undefined
        })),
        taxa: sec.taxa.map((t) => ({
          ...t,
          ranges: t.ranges.map((r) => ({
            ...r,
            fad: conv(r.fad),
            lad: conv(r.lad),
            intermediateOccurrences: (r.intermediateOccurrences || []).map((occ) => ({
              ...occ,
              elevation: conv(occ.elevation)
            }))
          }))
        })),
        biozones: sec.biozones.map((b) => ({
          ...b,
          bottomElevation: conv(b.bottomElevation),
          topElevation: conv(b.topElevation)
        })),
        chronoUnits: sec.chronoUnits.map((c) => ({
          ...c,
          bottomElevation: conv(c.bottomElevation),
          topElevation: conv(c.topElevation)
        }))
      }));

      updateProject({
        ...project,
        unit: targetUnit,
        sections: convertedSections,
        correlationLines: project.correlationLines.map((tie) => ({
          ...tie,
          elevationA: conv(tie.elevationA),
          elevationB: conv(tie.elevationB)
        })),
        layout: {
          ...project.layout,
          scaleInterval: conv(project.layout.scaleInterval),
          scaleBarMeters: project.layout.scaleBarMeters
            ? conv(project.layout.scaleBarMeters)
            : undefined
        }
      });
    },
    [project, updateProject]
  );

  const canvasComponents = useMemo(() => {
    return project.canvasComponents ?? buildDefaultCanvasComponentsForProject(project);
  }, [project]);

  const addCanvasComponent = useCallback(
    (type: CanvasComponentType, options?: { allowDuplicate?: boolean }) => {
      const res = applyComponentAdditionToProject(project, type, options);
      if (!res.wasExistingSingleton) {
        updateProject(res.updatedProject);
      }
      setSelectedElementId(res.component.id);
      setSelectedType('component');
      setCanvasSheetVisible(true);
      return { component: res.component, wasExistingSingleton: res.wasExistingSingleton };
    },
    [project, updateProject]
  );

  const updateCanvasComponent = useCallback(
    (id: string, patch: Partial<CanvasComponentInstance>) => {
      const nextProj = updateCanvasComponentInProject(project, id, patch);
      updateProject(nextProj);
    },
    [project, updateProject]
  );

  const removeCanvasComponent = useCallback(
    (id: string) => {
      const nextProj = removeCanvasComponentFromProject(project, id);
      updateProject(nextProj);
      if (selectedElementId === id) {
        setSelectedElementId(null);
        setSelectedType(null);
      }
    },
    [project, selectedElementId, updateProject]
  );

  const duplicateCanvasComponent = useCallback(
    (id: string) => {
      const currentList = project.canvasComponents ?? buildDefaultCanvasComponentsForProject(project);
      const target = currentList.find((c) => c.id === id);
      if (!target) return;
      const res = applyComponentAdditionToProject(project, target.type, { allowDuplicate: true });
      const customizedList = (res.updatedProject.canvasComponents || []).map((c) =>
        c.id === res.component.id
          ? {
              ...target,
              id: res.component.id,
              order: res.component.order,
              title: `${target.title} (Copy)`,
              titleFa: `${target.titleFa} (کپی)`
            }
          : c
      );
      updateProject({
        ...res.updatedProject,
        canvasComponents: customizedList
      });
      setSelectedElementId(res.component.id);
      setSelectedType('component');
    },
    [project, updateProject]
  );

  const reorderCanvasComponent = useCallback(
    (id: string, direction: 'up' | 'down') => {
      const nextProj = reorderCanvasComponentInProject(project, id, direction);
      updateProject(nextProj);
    },
    [project, updateProject]
  );

  const toggleCanvasComponentVisibility = useCallback(
    (id: string) => {
      const currentList = project.canvasComponents ?? buildDefaultCanvasComponentsForProject(project);
      const target = currentList.find((c) => c.id === id);
      if (!target) return;
      const nextProj = updateCanvasComponentInProject(project, id, { visible: !target.visible });
      updateProject(nextProj);
    },
    [project, updateProject]
  );

  const updateElementOffset = useCallback(
    (key: string, offset: { x: number; y: number } | null, recordHistory = true) => {
      const currentOffsets = { ...(project.elementOffsets || {}) };
      if (!offset || (offset.x === 0 && offset.y === 0)) {
        delete currentOffsets[key];
      } else {
        currentOffsets[key] = {
          x: Math.round(offset.x),
          y: Math.round(offset.y)
        };
      }
      updateProject({ ...project, elementOffsets: currentOffsets }, recordHistory);
    },
    [project, updateProject]
  );

  return (
    <AppContext.Provider
      value={{
        project,
        activeSection,
        language,
        t,
        activeTab,
        selectedElementId,
        selectedType,
        zoom,
        panOffset,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
        isSaving,
        lastSavedAt,
        theme,
        canvasSheetVisible,
        canvasComponents,
        userProfile,

        setLanguage,
        setActiveTab,
        setZoom,
        setPanOffset,
        resetView,
        selectElement,
        setActiveSectionId,
        setTheme,
        setCanvasSheetVisible,
        updateUserProfile,

        undo,
        redo,

        updateProject,
        loadProject,
        createNewProject,
        loadTemplate,
        saveCurrentProject,

        addSection,
        updateActiveSection,
        deleteSection,

        addLayer,
        updateLayer,
        deleteLayer,
        duplicateLayer,
        reorderLayers,
        moveLayerOrder,

        addSample,
        updateSample,
        deleteSample,

        addTaxon,
        updateTaxon,
        deleteTaxon,
        reorderTaxon,

        addBiozone,
        updateBiozone,
        deleteBiozone,

        addChronoUnit,
        updateChronoUnit,
        deleteChronoUnit,

        addTieLine,
        updateTieLine,
        deleteTieLine,

        addCustomPattern,
        addAnnotation,
        updateAnnotation,
        deleteAnnotation,
        convertProjectUnit,
        clearCanvas,

        addCanvasComponent,
        updateCanvasComponent,
        removeCanvasComponent,
        duplicateCanvasComponent,
        reorderCanvasComponent,
        toggleCanvasComponentVisibility,
        updateElementOffset
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
