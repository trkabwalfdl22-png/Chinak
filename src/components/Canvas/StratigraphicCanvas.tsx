/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Interactive Stratigraphic Vector Graphic Canvas
 * Native viewBox vector scaling (immune to RTL transform bugs), Select / Write Text / Hand Pan tools,
 * Click-Anywhere-on-Canvas English/Bilingual Text & Direct Action Popover,
 * Inline On-Canvas Element Editor (Layers, Taxa FAD/LAD, Samples, Biozones, Chrono Units, Text Annotations),
 * Reference Image overlay with 1-click removal, and Full Canvas Clear/Delete with Undo.
 */

import React, { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { generateProjectSvgString, getPageDimensionsPx, convertUnitValue } from '../../services/svgRenderer';
import { createDalichaiLithoProject, createDalichaiBiostratProject } from '../../constants/dalichaiPresets';
import { DEFAULT_LITHOLOGY_PATTERNS } from '../../constants/defaultPatterns';
import {
  getMatchingChronoUnitsForComponent,
  isChronoOrRockColumnType,
  subdivideChronoRectangle,
  subdivideChronoColumnIntoBoxes
} from '../../constants/canvasToolboxConfig';
import { UnitType } from '../../types/stratigraphy';
import { NumericInput } from '../Common/NumericInput';
import { CanvasToolboxPanel } from './CanvasToolboxPanel';
import { GeologicalUnitConverter } from '../Tools/GeologicalUnitConverter';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sliders,
  Plus,
  Layers,
  Bug,
  MousePointer,
  Hand,
  Type,
  Copy,
  Trash2,
  MoveHorizontal,
  ImageIcon,
  X,
  RotateCcw,
  FilePlus,
  Check,
  MapPin,
  Clock,
  Wrench,
  Eye,
  EyeOff,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Move,
  Save,
  Calculator,
  ArrowRightLeft,
  Scissors,
  Smartphone
} from 'lucide-react';

interface CanvasTapPopoverState {
  svgX: number;
  svgY: number;
  pctX: number; // 0 to 100 percentage across the sheet
  pctY: number; // 0 to 100 percentage down the sheet
  text: string;
  fontSize: number;
  color: string;
  bold: boolean;
  italic: boolean;
  rotation: number;
  editingAnnotationId?: string | null;
}

export const StratigraphicCanvas: React.FC<{
  onOpenMobileInspector?: () => void;
  onOpenMobileLayers?: () => void;
}> = ({ onOpenMobileInspector, onOpenMobileLayers }) => {
  const {
    project,
    activeSection,
    activeTab,
    updateProject,
    updateActiveSection,
    addSection,
    zoom,
    setZoom,
    setPanOffset,
    selectedElementId,
    selectedType,
    selectElement,
    addLayer,
    updateLayer,
    duplicateLayer,
    deleteLayer,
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
    deleteTieLine,
    addAnnotation,
    updateAnnotation,
    deleteAnnotation,
    canvasComponents,
    updateCanvasComponent,
    removeCanvasComponent,
    duplicateCanvasComponent,
    reorderCanvasComponent,
    toggleCanvasComponentVisibility,
    updateElementOffset,
    convertProjectUnit,
    clearCanvas,
    createNewProject,
    canvasSheetVisible,
    setCanvasSheetVisible,
    canUndo,
    undo,
    loadProject,
    saveCurrentProject,
    isSaving,
    lastSavedAt,
    language,
    t
  } = useApp();

  const viewportRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const popoverInputRef = useRef<HTMLInputElement>(null);

  const [toolMode, setToolMode] = useState<'select' | 'text' | 'pan'>('select');
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const [isToolboxOpen, setIsToolboxOpen] = useState<boolean>(false);
  const [canvasSaveToast, setCanvasSaveToast] = useState(false);
  const [showConverterModal, setShowConverterModal] = useState<boolean>(false);
  const [showPresetsMenu, setShowPresetsMenu] = useState<boolean>(false);
  const [showSectionHeaderEditor, setShowSectionHeaderEditor] = useState<boolean>(false);
  const [askBannerPermission, setAskBannerPermission] = useState<boolean>(false);

  // Interactive Tap-Anywhere-on-Canvas Popover State
  const [tapPopover, setTapPopover] = useState<CanvasTapPopoverState | null>(null);

  // Dragging state for moving ANY canvas element or text annotation directly on the sheet
  const [draggingAnnotation, setDraggingAnnotation] = useState<{
    id: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [draggingElement, setDraggingElement] = useState<{
    offsetKey: string;
    elementId: string;
    elementType: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Reference image placed on canvas (can be uploaded or loaded from reference figures, and deleted anytime)
  const [referenceImage, setReferenceImage] = useState<{
    url: string;
    name: string;
    opacity: number;
    mode: 'side_by_side' | 'overlay';
  } | null>(null);

  const panStartRef = useRef<{
    clientX: number;
    clientY: number;
    scrollLeft: number;
    scrollTop: number;
    moved: boolean;
  }>({ clientX: 0, clientY: 0, scrollLeft: 0, scrollTop: 0, moved: false });

  // Android Touch Pinch-to-Zoom & Pan state
  const touchPinchRef = useRef<{
    initialDistance: number | null;
    initialZoom: number;
  }>({ initialDistance: null, initialZoom: 1 });

  const isFa = language === 'fa';
  const allPatterns = useMemo(
    () => [...DEFAULT_LITHOLOGY_PATTERNS, ...(project.customPatterns || [])],
    [project.customPatterns]
  );

  const hasChartContent = Boolean(
    (project.canvasComponents && project.canvasComponents.some((c) => c.visible)) ||
      (project.annotations && project.annotations.length > 0) ||
      (activeSection &&
        (activeSection.showHeaderBanner ||
          activeSection.layers.length > 0 ||
          activeSection.samples.length > 0 ||
          activeSection.taxa.length > 0 ||
          activeSection.biozones.length > 0 ||
          activeSection.chronoUnits.length > 0))
  );

  const showWhiteSheet = canvasSheetVisible || hasChartContent;

  // Safely generate SVG string with fallback
  const svgString = useMemo(() => {
    if (!hasChartContent) return '';
    try {
      return generateProjectSvgString(project, {
        selectedElementId,
        selectedType,
        language
      });
    } catch (err) {
      console.error('SVG Render error:', err);
      return '';
    }
  }, [project, selectedElementId, selectedType, language, hasChartContent]);

  // Extract exact rendered SVG dimensions from viewBox so wide charts/legends are never clipped
  const { width: pageWidth, height: pageHeight } = useMemo(() => {
    const match = svgString.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
    if (match) {
      return { width: Number(match[1]), height: Number(match[2]) };
    }
    return getPageDimensionsPx(project.layout);
  }, [svgString, project.layout]);

  const scaledWidth = Math.max(200, Math.round(pageWidth * zoom));
  const scaledHeight = Math.max(280, Math.round(pageHeight * zoom));

  // Auto-focus the English text input whenever user taps on the canvas to open the popover
  useEffect(() => {
    if (tapPopover) {
      const timer = setTimeout(() => {
        popoverInputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [tapPopover?.svgX, tapPopover?.svgY, tapPopover?.editingAnnotationId]);

  // Delete currently selected element on canvas
  const handleDeleteSelectedElement = useCallback(() => {
    if (!selectedElementId || !selectedType) return;
    if (selectedType === 'layer') {
      deleteLayer(selectedElementId);
    } else if (selectedType === 'sample') {
      deleteSample(selectedElementId);
    } else if (selectedType === 'taxon') {
      deleteTaxon(selectedElementId);
    } else if (selectedType === 'biozone') {
      deleteBiozone(selectedElementId);
    } else if (selectedType === 'chrono') {
      deleteChronoUnit(selectedElementId);
    } else if (selectedType === 'tie') {
      deleteTieLine(selectedElementId);
    } else if (selectedType === 'annotation') {
      deleteAnnotation(selectedElementId);
    } else if (selectedType === 'component') {
      removeCanvasComponent(selectedElementId);
    }
    setTapPopover(null);
  }, [
    selectedElementId,
    selectedType,
    deleteLayer,
    deleteSample,
    deleteTaxon,
    deleteBiozone,
    deleteChronoUnit,
    deleteTieLine,
    deleteAnnotation,
    removeCanvasComponent
  ]);

  // Keyboard Delete / Backspace support for selected element on canvas
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (ev.key === 'Delete' || ev.key === 'Backspace') {
        if (selectedElementId && selectedType) {
          ev.preventDefault();
          handleDeleteSelectedElement();
        }
      } else if (ev.key === 'Escape') {
        setTapPopover(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedElementId, selectedType, handleDeleteSelectedElement]);

  // Upload custom reference image onto canvas
  const handleUploadReferenceImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceImage({
          url: reader.result,
          name: file.name,
          opacity: 0.85,
          mode: 'side_by_side'
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Fit entire page or fit width inside the visible canvas viewport
  const fitCanvasToViewport = useCallback(
    (mode: 'page' | 'width' = 'width') => {
      const el = viewportRef.current;
      if (!el) {
        setZoom(0.85);
        return;
      }
      const cw = Math.max(280, el.clientWidth - 36);
      const ch = Math.max(320, el.clientHeight - 48);
      if (mode === 'page') {
        const ratio = Math.min(cw / pageWidth, ch / pageHeight);
        const clamped = Math.max(0.28, Math.min(1.5, Number(ratio.toFixed(2))));
        setZoom(clamped);
      } else {
        const ratio = cw / pageWidth;
        const clamped = Math.max(0.32, Math.min(1.15, Number(ratio.toFixed(2))));
        setZoom(clamped);
      }
      setPanOffset({ x: 0, y: 0 });
    },
    [pageWidth, pageHeight, setZoom, setPanOffset]
  );

  // Auto-fit when switching projects or when pageWidth changes significantly
  useEffect(() => {
    const timer = setTimeout(() => {
      const el = viewportRef.current;
      if (!el || el.clientWidth === 0) return;
      const cw = el.clientWidth - 32;
      if (cw < pageWidth) {
        const ratio = Math.max(0.34, Math.min(1.0, Number((cw / pageWidth).toFixed(2))));
        setZoom(ratio);
      } else {
        setZoom(0.9);
      }
    }, 30);
    return () => clearTimeout(timer);
  }, [project.id, pageWidth, setZoom]);

  // Helper to convert a mouse/touch event on the white sheet into exact SVG coordinates
  const getSvgCoordsFromEvent = (e: React.MouseEvent<HTMLDivElement>) => {
    const sheetEl = sheetRef.current;
    if (!sheetEl) return { svgX: 100, svgY: 100, pctX: 50, pctY: 50 };
    const rect = sheetEl.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const svgX = Math.round((relX / Math.max(1, rect.width)) * pageWidth);
    const svgY = Math.round((relY / Math.max(1, rect.height)) * pageHeight);
    const pctX = Number(((relX / Math.max(1, rect.width)) * 100).toFixed(1));
    const pctY = Number(((relY / Math.max(1, rect.height)) * 100).toFixed(1));
    return { svgX, svgY, pctX, pctY };
  };

  // Open the floating text/action popover at the clicked coordinates
  const openTextPopoverAt = (
    svgX: number,
    svgY: number,
    pctX: number,
    pctY: number,
    existingAnn?: {
      id: string;
      text: string;
      fontSize?: number;
      color?: string;
      bold?: boolean;
      italic?: boolean;
      rotation?: number;
    }
  ) => {
    setTapPopover({
      svgX,
      svgY,
      pctX,
      pctY,
      text: existingAnn ? existingAnn.text : '',
      fontSize: existingAnn?.fontSize || 15,
      color: existingAnn?.color || '#0f172a',
      bold: existingAnn?.bold ?? true,
      italic: existingAnn?.italic ?? false,
      rotation: existingAnn?.rotation || 0,
      editingAnnotationId: existingAnn?.id || null
    });
  };

  // Save or update text annotation from the floating canvas popover
  const handleCommitPopoverText = () => {
    if (!tapPopover) return;
    const trimmed = tapPopover.text.trim();
    if (!trimmed) {
      if (tapPopover.editingAnnotationId) {
        deleteAnnotation(tapPopover.editingAnnotationId);
      }
      setTapPopover(null);
      return;
    }

    if (tapPopover.editingAnnotationId) {
      updateAnnotation(tapPopover.editingAnnotationId, {
        text: trimmed,
        fontSize: tapPopover.fontSize,
        color: tapPopover.color,
        bold: tapPopover.bold,
        italic: tapPopover.italic,
        rotation: tapPopover.rotation
      });
    } else {
      addAnnotation({
        id: `ann_${Date.now()}`,
        x: tapPopover.svgX,
        y: tapPopover.svgY,
        text: trimmed,
        fontSize: tapPopover.fontSize,
        color: tapPopover.color,
        bold: tapPopover.bold,
        italic: tapPopover.italic,
        rotation: tapPopover.rotation
      });
    }
    setTapPopover(null);
  };

  // Handle tap/click anywhere on the white SVG sheet
  const handleSvgClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (panStartRef.current.moved) {
      panStartRef.current.moved = false;
      return;
    }
    if (toolMode === 'pan') return;

    const { svgX, svgY, pctX, pctY } = getSvgCoordsFromEvent(e);

    // If user is in dedicated "Write Text on Canvas" mode, tapping ANYWHERE opens the text input at that spot
    if (toolMode === 'text') {
      let node: Element | null = e.target as Element | null;
      while (node && node !== e.currentTarget) {
        const id = node.getAttribute?.('id') || '';
        if (id.startsWith('annotation-')) {
          const annId = id.replace('annotation-', '');
          const found = (project.annotations || []).find((a) => a.id === annId);
          if (found) {
            selectElement(annId, 'annotation');
            openTextPopoverAt(found.x, found.y, pctX, pctY, found);
            return;
          }
        }
        node = node.parentElement;
      }
      openTextPopoverAt(svgX, svgY, pctX, pctY);
      return;
    }

    // In default 'select' mode: check if user tapped a specific SVG element
    let node: Element | null = e.target as Element | null;
    while (node && node !== e.currentTarget) {
      const id = node.getAttribute?.('id') || '';
      if (id.startsWith('annotation-')) {
        const annId = id.replace('annotation-', '');
        const found = (project.annotations || []).find((a) => a.id === annId);
        selectElement(annId, 'annotation');
        if (found) {
          openTextPopoverAt(found.x, found.y, pctX, pctY, found);
        }
        return;
      }
      if (id.startsWith('layer-')) {
        selectElement(id.replace('layer-', ''), 'layer');
        setTapPopover(null);
        return;
      }
      if (id.startsWith('sample-')) {
        selectElement(id.replace('sample-', ''), 'sample');
        setTapPopover(null);
        return;
      }
      if (id.startsWith('taxon-')) {
        selectElement(id.replace('taxon-', ''), 'taxon');
        setTapPopover(null);
        return;
      }
      if (id.startsWith('biozone-')) {
        selectElement(id.replace('biozone-', ''), 'biozone');
        setTapPopover(null);
        return;
      }
      if (id.startsWith('chrono-')) {
        const rawChronoId = id.replace('chrono-', '');
        if (rawChronoId.startsWith('placeholder_')) {
          selectElement(rawChronoId.replace('placeholder_', ''), 'component');
        } else {
          selectElement(rawChronoId, 'chrono');
        }
        setTapPopover(null);
        return;
      }
      if (id.startsWith('tie-')) {
        selectElement(id.replace('tie-', ''), 'tie');
        setTapPopover(null);
        return;
      }
      if (id.startsWith('comp-')) {
        selectElement(id.replace('comp-', ''), 'component');
        setTapPopover(null);
        return;
      }
      if (id.startsWith('section-banner-')) {
        selectElement(id.replace('section-banner-', ''), 'section');
        setShowSectionHeaderEditor(true);
        setTapPopover(null);
        return;
      }
      node = node.parentElement;
    }

    // Tapped on any blank/empty area of the white canvas sheet -> Open the Write English Text & Quick Action Popover right there!
    selectElement(null);
    openTextPopoverAt(svgX, svgY, pctX, pctY);
  };

  // Start dragging ANY canvas element (layer, chrono, taxon, biozone, sample, component, annotation, section-banner) or panning the viewport
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    if (!el) return;

    if (toolMode !== 'pan' && e.button === 0) {
      let node: Element | null = e.target as Element | null;
      while (node && node !== el) {
        const id = node.getAttribute?.('id') || '';
        if (id.startsWith('annotation-')) {
          const annId = id.replace('annotation-', '');
          const found = (project.annotations || []).find((a) => a.id === annId);
          if (found) {
            setDraggingAnnotation({
              id: annId,
              startClientX: e.clientX,
              startClientY: e.clientY,
              origX: found.x,
              origY: found.y
            });
            panStartRef.current.moved = false;
            return;
          }
        }
        if (
          id.startsWith('layer-') ||
          id.startsWith('chrono-') ||
          id.startsWith('taxon-') ||
          id.startsWith('biozone-') ||
          id.startsWith('sample-') ||
          id.startsWith('comp-') ||
          id.startsWith('section-banner-')
        ) {
          let offsetKey = id;
          let elemId = id;
          let elemType = 'component';
          if (id.startsWith('layer-')) {
            elemId = id.replace('layer-', '');
            elemType = 'layer';
          } else if (id.startsWith('chrono-')) {
            const rawId = id.replace('chrono-', '');
            if (rawId.startsWith('placeholder_')) {
              elemId = rawId.replace('placeholder_', '');
              elemType = 'component';
              offsetKey = `comp-${elemId}`;
            } else {
              elemId = rawId;
              elemType = 'chrono';
            }
          } else if (id.startsWith('taxon-')) {
            elemId = id.replace('taxon-', '');
            elemType = 'taxon';
          } else if (id.startsWith('biozone-')) {
            elemId = id.replace('biozone-', '');
            elemType = 'biozone';
          } else if (id.startsWith('sample-')) {
            elemId = id.replace('sample-', '');
            elemType = 'sample';
          } else if (id.startsWith('comp-')) {
            elemId = id.replace('comp-', '');
            elemType = 'component';
          } else if (id.startsWith('section-banner-')) {
            elemId = id.replace('section-banner-', '');
            elemType = 'section';
            offsetKey = id;
          }
          const existingOff = project.elementOffsets?.[offsetKey] || { x: 0, y: 0 };
          setDraggingElement({
            offsetKey,
            elementId: elemId,
            elementType: elemType,
            startClientX: e.clientX,
            startClientY: e.clientY,
            origX: existingOff.x,
            origY: existingOff.y
          });
          panStartRef.current.moved = false;
          return;
        }
        node = node.parentElement;
      }
    }

    const isBackground = e.target === el || (e.target as HTMLElement)?.dataset?.canvasBg === 'true';
    if (toolMode === 'pan' || e.button === 1 || e.altKey || isBackground) {
      setIsDraggingPan(true);
      panStartRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        scrollLeft: el.scrollLeft,
        scrollTop: el.scrollTop,
        moved: false
      };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggingAnnotation) {
      const dx = e.clientX - draggingAnnotation.startClientX;
      const dy = e.clientY - draggingAnnotation.startClientY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        panStartRef.current.moved = true;
        const scale = zoom || 1;
        const newX = Math.max(10, Math.min(pageWidth - 10, Math.round(draggingAnnotation.origX + dx / scale)));
        const newY = Math.max(15, Math.min(pageHeight - 10, Math.round(draggingAnnotation.origY + dy / scale)));
        updateAnnotation(draggingAnnotation.id, { x: newX, y: newY });
      }
      return;
    }

    if (draggingElement) {
      const dx = e.clientX - draggingElement.startClientX;
      const dy = e.clientY - draggingElement.startClientY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        panStartRef.current.moved = true;
        if (selectedElementId !== draggingElement.elementId) {
          selectElement(draggingElement.elementId, draggingElement.elementType);
        }
        const scale = zoom || 1;
        const newX = Math.round(draggingElement.origX + dx / scale);
        const newY = Math.round(draggingElement.origY + dy / scale);
        updateElementOffset(draggingElement.offsetKey, { x: newX, y: newY }, false);
      }
      return;
    }

    if (!isDraggingPan || !viewportRef.current) return;
    const dx = e.clientX - panStartRef.current.clientX;
    const dy = e.clientY - panStartRef.current.clientY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      panStartRef.current.moved = true;
    }
    viewportRef.current.scrollLeft = panStartRef.current.scrollLeft - dx;
    viewportRef.current.scrollTop = panStartRef.current.scrollTop - dy;
  };

  const handleMouseUp = () => {
    setDraggingAnnotation(null);
    setDraggingElement(null);
    setIsDraggingPan(false);
  };

  // Ctrl/Cmd + Wheel Zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      setZoom((z) => Math.max(0.25, Math.min(2.5, Number((z + delta).toFixed(2)))));
    }
  };

  // Android Two-Finger Pinch-to-Zoom on the Canvas Viewport
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchPinchRef.current = {
        initialDistance: Math.hypot(dx, dy),
        initialZoom: zoom
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && touchPinchRef.current.initialDistance) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const scaleFactor = dist / Math.max(20, touchPinchRef.current.initialDistance);
      const nextZoom = Math.max(
        0.28,
        Math.min(2.4, Number((touchPinchRef.current.initialZoom * scaleFactor).toFixed(2)))
      );
      setZoom(nextZoom);
    }
  };

  const handleTouchEnd = () => {
    touchPinchRef.current.initialDistance = null;
  };

  // Currently selected elements for direct on-canvas editing
  const selectedLayer = useMemo(() => {
    if (selectedType !== 'layer' || !selectedElementId || !activeSection) return null;
    return activeSection.layers.find((l) => l.id === selectedElementId) || null;
  }, [selectedElementId, selectedType, activeSection]);

  const selectedTaxon = useMemo(() => {
    if (selectedType !== 'taxon' || !selectedElementId || !activeSection) return null;
    return activeSection.taxa.find((tx) => tx.id === selectedElementId) || null;
  }, [selectedElementId, selectedType, activeSection]);

  const selectedSample = useMemo(() => {
    if (selectedType !== 'sample' || !selectedElementId || !activeSection) return null;
    return activeSection.samples.find((s) => s.id === selectedElementId) || null;
  }, [selectedElementId, selectedType, activeSection]);

  const selectedBiozone = useMemo(() => {
    if (selectedType !== 'biozone' || !selectedElementId || !activeSection) return null;
    return activeSection.biozones.find((b) => b.id === selectedElementId) || null;
  }, [selectedElementId, selectedType, activeSection]);

  const selectedChrono = useMemo(() => {
    if (selectedType !== 'chrono' || !selectedElementId || !activeSection) return null;
    return activeSection.chronoUnits.find((c) => c.id === selectedElementId) || null;
  }, [selectedElementId, selectedType, activeSection]);

  const selectedComponent = useMemo(() => {
    if (selectedType !== 'component' || !selectedElementId) return null;
    return canvasComponents.find((c) => c.id === selectedElementId) || null;
  }, [selectedElementId, selectedType, canvasComponents]);

  const selectedComponentChronoUnits = useMemo(() => {
    if (!selectedComponent || !isChronoOrRockColumnType(selectedComponent.type) || !activeSection) {
      return [];
    }
    return getMatchingChronoUnitsForComponent(selectedComponent, activeSection.chronoUnits);
  }, [selectedComponent, activeSection]);

  // Helper to nudge or reset the on-canvas position of any selected element
  const selectedOffsetKey = useMemo(() => {
    if (!selectedElementId || !selectedType) return null;
    if (selectedType === 'component') return `comp-${selectedElementId}`;
    return `${selectedType}-${selectedElementId}`;
  }, [selectedElementId, selectedType]);

  const currentElementOffset = useMemo(() => {
    if (!selectedOffsetKey) return { x: 0, y: 0 };
    return project.elementOffsets?.[selectedOffsetKey] || { x: 0, y: 0 };
  }, [project.elementOffsets, selectedOffsetKey]);

  const nudgeSelectedElement = useCallback(
    (dx: number, dy: number) => {
      if (!selectedOffsetKey) return;
      updateElementOffset(selectedOffsetKey, {
        x: currentElementOffset.x + dx,
        y: currentElementOffset.y + dy
      });
    },
    [selectedOffsetKey, currentElementOffset, updateElementOffset]
  );

  const resetSelectedElementOffset = useCallback(() => {
    if (!selectedOffsetKey) return;
    updateElementOffset(selectedOffsetKey, null);
  }, [selectedOffsetKey, updateElementOffset]);

  const renderPositionMoveControls = () => (
    <div className="flex items-center gap-1 bg-slate-950 border border-slate-700/80 px-1.5 py-0.5 rounded-xl">
      <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1 px-1">
        <Move className="w-3 h-3" />
        <span className="hidden md:inline">{isFa ? 'جابجایی روی صفحه:' : 'Move:'}</span>
      </span>
      <button
        type="button"
        onClick={() => nudgeSelectedElement(-14, 0)}
        className="min-w-[28px] min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
        title={isFa ? 'حرکت به چپ روی بوم (یا با ماوس بکشید)' : 'Move Left on Canvas (or drag with mouse)'}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => nudgeSelectedElement(14, 0)}
        className="min-w-[28px] min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
        title={isFa ? 'حرکت به راست روی بوم (یا با ماوس بکشید)' : 'Move Right on Canvas (or drag with mouse)'}
      >
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => nudgeSelectedElement(0, -12)}
        className="min-w-[28px] min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
        title={isFa ? 'حرکت به بالا روی بوم' : 'Move Up on Canvas'}
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => nudgeSelectedElement(0, 12)}
        className="min-w-[28px] min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
        title={isFa ? 'حرکت به پایین روی بوم' : 'Move Down on Canvas'}
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
      {(currentElementOffset.x !== 0 || currentElementOffset.y !== 0) && (
        <button
          type="button"
          onClick={resetSelectedElementOffset}
          className="px-2 min-h-[28px] rounded-lg bg-amber-600/30 hover:bg-amber-600 text-amber-200 hover:text-white text-[11px] font-bold cursor-pointer"
          title={isFa ? 'بازنشانی به مکان اولیه' : 'Reset Position'}
        >
          {isFa ? 'مکان اولیه' : 'Reset'}
        </button>
      )}
    </div>
  );

  return (
    <div className="relative flex-1 w-full bg-[#F5F8F6] flex flex-col select-none">
      {/* Hidden File Input for Placing a Reference Image on the Canvas */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={handleUploadReferenceImage}
        className="hidden"
      />

      {/* Sleek Modern Studio Command Bar */}
      <div className="z-20 w-full bg-white border-b border-[#D7E2DA] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-xs">
        {/* Left / Start Controls: Segmented Pointer Mode + Primary Actions + Clean Presets Dropdown */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Pointer Mode Segmented Control */}
          <div className="flex items-center bg-zinc-50 border border-zinc-200 p-1 rounded-xl">
            <button
              onClick={() => setToolMode('select')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                toolMode === 'select'
                  ? 'bg-black text-white shadow-xs font-extrabold'
                  : 'text-zinc-800 hover:text-black hover:bg-zinc-100'
              }`}
              title={
                isFa
                  ? 'انتخاب عناصر یا ضربه روی بوم برای نوشتن و افزودن'
                  : 'Select Elements or Tap Anywhere on Canvas'
              }
            >
              <MousePointer className="w-3.5 h-3.5" />
              <span>{isFa ? 'انتخاب' : 'Select'}</span>
            </button>

            <button
              onClick={() => setToolMode('text')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                toolMode === 'text'
                  ? 'bg-black text-white shadow-xs font-extrabold'
                  : 'text-zinc-800 hover:text-black hover:bg-zinc-100'
              }`}
              title={
                isFa
                  ? 'نوشتن مستقیم انگلیسی و متن در هر نقطه از بوم'
                  : 'Click anywhere on canvas to write text'
              }
            >
              <Type className="w-3.5 h-3.5" />
              <span>{isFa ? 'نوشتن متن' : 'Write Text'}</span>
            </button>

            <button
              onClick={() => {
                setToolMode('pan');
                setTapPopover(null);
              }}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                toolMode === 'pan'
                  ? 'bg-black text-white shadow-xs font-extrabold'
                  : 'text-zinc-800 hover:text-black hover:bg-zinc-100'
              }`}
              title={isFa ? 'جابجایی روی بوم' : 'Pan Canvas'}
            >
              <Hand className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFa ? 'جابجایی' : 'Pan'}</span>
            </button>
          </div>

          {/* Workspace-Specific Primary Actions */}
          {activeTab === 'editor' && (
            <>
              <button
                onClick={() => setIsToolboxOpen((prev) => !prev)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
                  isToolboxOpen
                    ? 'bg-black border-black text-white shadow-xs font-extrabold'
                    : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-black'
                }`}
              >
                <Wrench className="w-3.5 h-3.5 shrink-0" />
                <span>{isFa ? 'افزودن دوره، سن و اجزای بوم' : 'Add Chrono Boxes & Tools'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${isToolboxOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <button
                onClick={() => {
                  setCanvasSheetVisible(true);
                  addLayer({
                    name: `Bed ${(activeSection?.layers.length || 0) + 1}`,
                    thickness: 2.0,
                    lithologyId: 'limestone'
                  });
                }}
                className="min-h-[36px] px-3.5 py-1.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span>{isFa ? 'افزودن لایه' : 'Add Bed'}</span>
              </button>

              <button
                onClick={() => setShowSectionHeaderEditor((prev) => !prev)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
                  showSectionHeaderEditor || activeSection?.showHeaderBanner
                    ? 'bg-black border-black text-white shadow-xs font-extrabold'
                    : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-black'
                }`}
                title={
                  isFa
                    ? 'ثبت نام مقطع، سازند و مکان + نمایش مستطیل سراسری بالای بوم با اجازه شما'
                    : 'Section Name, Formation & Locality + Optional Full-Width Top Banner'
                }
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isFa ? 'مشخصات مقطع (کادر بالای بوم)' : 'Section Header Box'}
                </span>
              </button>
            </>
          )}

          {activeTab === 'biostrat' && (
            <>
              <button
                onClick={() => {
                  setCanvasSheetVisible(true);
                  const maxElev =
                    activeSection?.layers.reduce((m, l) => Math.max(m, l.topElevation), 10) || 10;
                  addTaxon({
                    id: `tax_${Date.now()}`,
                    scientificName: `Taxon ${(activeSection?.taxa.length || 0) + 1}`,
                    group: 'foraminifera',
                    ranges: [
                      {
                        fad: 0,
                        lad: Number((maxElev * 0.45).toFixed(2)),
                        lineStyle: 'solid',
                        intermediateOccurrences: []
                      }
                    ],
                    color: '#0f172a',
                    lineStyle: 'solid',
                    lineWidth: 1.8,
                    isVisible: true
                  });
                }}
                className="min-h-[36px] px-3.5 py-1.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              >
                <Bug className="w-3.5 h-3.5 shrink-0" />
                <span>{isFa ? '+ افزودن تاکسون جدید' : '+ Add Taxon'}</span>
              </button>

              {activeSection && activeSection.taxa.length > 0 && (
                <button
                  onClick={() => {
                    setCanvasSheetVisible(true);
                    const lastTaxon = activeSection.taxa[activeSection.taxa.length - 1];
                    const maxElev =
                      activeSection.layers.reduce((m, l) => Math.max(m, l.topElevation), 10) || 10;
                    const prevTop =
                      lastTaxon.ranges.reduce((m, r) => Math.max(m, r.lad), 0) || maxElev * 0.4;
                    const newFad = Number(Math.min(maxElev * 0.85, prevTop + maxElev * 0.1).toFixed(2));
                    const newLad = Number(Math.max(newFad + 1, maxElev * 0.95).toFixed(2));
                    addTaxon({
                      id: `tax_${Date.now()}`,
                      scientificName: `Collinear sp. ${activeSection.taxa.length + 1}`,
                      group: lastTaxon.group || 'foraminifera',
                      collinearWithTaxonId: lastTaxon.id,
                      connectToTaxonId: lastTaxon.id,
                      connectLineStyle: 'dotted',
                      ranges: [
                        {
                          fad: newFad,
                          lad: newLad,
                          lineStyle: 'solid',
                          intermediateOccurrences: []
                        }
                      ],
                      color: lastTaxon.color || '#0f172a',
                      lineStyle: 'solid',
                      lineWidth: 1.8,
                      isVisible: true
                    });
                  }}
                  className="min-h-[36px] px-3 py-1.5 bg-[#EAF2ED] hover:bg-[#D7E2DA] border border-[#D7E2DA] text-[#276749] rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                  title={
                    isFa
                      ? 'افزودن تاکسون دوم دقیقاً در امتداد همان ستون عمودی و اتصال نقطه‌چین به تاکسون قبلی'
                      : 'Add second taxon in the exact same vertical line and connect with dotted line'
                  }
                >
                  <Plus className="w-3.5 h-3.5 shrink-0" />
                  <span>{isFa ? '+ تاکسون هم‌راستا (نقطه‌چین)' : '+ Collinear Dotted Taxon'}</span>
                </button>
              )}

              <button
                onClick={() => setIsToolboxOpen((prev) => !prev)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
                  isToolboxOpen
                    ? 'bg-[#276749] border-[#276749] text-white shadow-xs'
                    : 'bg-[#F5F8F6] hover:bg-[#EAF2ED] border-[#D7E2DA] text-[#276749]'
                }`}
              >
                <Wrench className="w-3.5 h-3.5 shrink-0" />
                <span>{isFa ? 'ابزارهای زیست‌چینه' : 'Biostrat Tools'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${isToolboxOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </>
          )}

          {activeTab === 'correlation' && (
            <button
              onClick={() => {
                setCanvasSheetVisible(true);
                addSection(
                  isFa
                    ? `مقطع ${project.sections.length + 1}`
                    : `Section ${project.sections.length + 1}`
                );
              }}
              className="min-h-[36px] px-3.5 py-1.5 bg-[#276749] hover:bg-[#20543B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isFa
                  ? `+ افزودن مقطع برای همبستگی (${project.sections.length} مقطع فعال)`
                  : `+ Add Section for Correlation (${project.sections.length})`}
              </span>
            </button>
          )}

          {/* Clean Consolidated Dropdown for New Sheet / Presets / Reference Image / Clear */}
          <div className="relative">
            <button
              onClick={() => setShowPresetsMenu((prev) => !prev)}
              className="min-h-[36px] px-3 py-1.5 bg-[#F5F8F6] hover:bg-[#EAF2ED] border border-[#D7E2DA] text-[#17251D] rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#276749] shrink-0" />
              <span>{isFa ? 'صفحه و قالب‌ها' : 'Sheet & Presets'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#5F7065] transition-transform ${
                  showPresetsMenu ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showPresetsMenu && (
              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className="absolute top-full mt-1.5 start-0 z-40 w-64 bg-white border border-[#D7E2DA] rounded-2xl shadow-xl p-1.5 space-y-1 text-xs"
              >
                <button
                  onClick={() => {
                    setReferenceImage(null);
                    setTapPopover(null);
                    createNewProject(isFa ? 'ستون چینه‌شناسی جدید' : 'New Stratigraphic Column');
                    setCanvasSheetVisible(true);
                    setShowPresetsMenu(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl hover:bg-[#F5F8F6] text-[#276749] font-bold flex items-center gap-2 text-start cursor-pointer"
                >
                  <FilePlus className="w-4 h-4 shrink-0" />
                  <span>{isFa ? 'رسم ستون چینه‌شناسی جدید (صفحه سفید)' : 'New Blank Stratigraphic Sheet'}</span>
                </button>

                <button
                  onClick={() => {
                    setTapPopover(null);
                    loadProject(createDalichaiLithoProject());
                    setShowPresetsMenu(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl hover:bg-[#F5F8F6] text-[#276749] font-semibold flex items-center gap-2 text-start cursor-pointer"
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>{isFa ? 'شکل ۱: ستون سازند دلیچای و راهنما' : 'Fig. 1: Dalichai Litho Column'}</span>
                </button>

                <button
                  onClick={() => {
                    setTapPopover(null);
                    loadProject(createDalichaiBiostratProject());
                    setShowPresetsMenu(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl hover:bg-[#F5F8F6] text-[#276749] font-semibold flex items-center gap-2 text-start cursor-pointer"
                >
                  <Bug className="w-4 h-4 shrink-0" />
                  <span>{isFa ? 'شکل ۲: چارت فسیلی (۲۶ گونه)' : 'Fig. 2: Dalichai Biostrat (26 Taxa)'}</span>
                </button>

                <div className="border-t border-[#D7E2DA] my-1" />

                <button
                  onClick={() => {
                    imageInputRef.current?.click();
                    setShowPresetsMenu(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl hover:bg-[#F5F8F6] text-[#17251D] font-medium flex items-center gap-2 text-start cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4 text-[#276749] shrink-0" />
                  <span>{isFa ? 'قرار دادن تصویر مرجع روی بوم' : 'Place Reference Image'}</span>
                </button>

                {(showWhiteSheet || referenceImage) && (
                  <button
                    onClick={() => {
                      if (referenceImage) setReferenceImage(null);
                      setTapPopover(null);
                      clearCanvas();
                      setShowPresetsMenu(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-red-50 text-red-700 font-bold flex items-center gap-2 text-start cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 shrink-0" />
                    <span>{isFa ? 'حذف نمودار فعلی از بوم' : 'Clear Canvas'}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right / End Controls: Bottom Legend Language + Section Scale Unit (m / cm / mm) + Zoom & Fit */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Bottom Legend Language Selector (Pure Persian | Pure English | Combined Bilingual) */}
          <div className="flex items-center gap-1 bg-[#F5F8F6] border border-[#D7E2DA] px-2 py-1 rounded-xl text-xs">
            <span className="text-[#17251D] font-bold">
              {isFa ? 'زبان لجند پایین:' : 'Legend Lang:'}
            </span>
            <select
              aria-label={isFa ? 'زبان لجند پایین نقشه' : 'Bottom Legend Language'}
              value={project.layout.legendLanguage || 'both'}
              onChange={(e) => {
                const newLang = e.target.value as 'fa' | 'en' | 'both';
                updateProject({
                  ...project,
                  layout: {
                    ...project.layout,
                    showLegend: true,
                    legendPosition: 'bottom',
                    legendLanguage: newLang
                  }
                });
              }}
              className="bg-white border border-[#D7E2DA] rounded-lg px-2 py-1 text-[#276749] font-bold text-xs focus:outline-none cursor-pointer"
            >
              <option value="both">{isFa ? 'ترکیبی (فارسی + EN)' : 'Bilingual (FA + EN)'}</option>
              <option value="fa">{isFa ? 'کاملاً فارسی' : 'Persian Only (FA)'}</option>
              <option value="en">{isFa ? 'کاملاً انگلیسی (EN)' : 'English Only (EN)'}</option>
            </select>
          </div>

          {/* Global Section Unit Selector (m / cm / mm) */}
          <div className="flex items-center gap-1 bg-[#F5F8F6] border border-[#D7E2DA] px-2 py-1 rounded-xl text-xs">
            <span className="text-[#17251D] font-bold">
              {isFa ? 'واحد مقیاس:' : 'Scale Unit:'}
            </span>
            <select
              aria-label={isFa ? 'واحد مقیاس ستون' : 'Column Scale Unit'}
              value={activeSection?.unit || project.unit || 'm'}
              onChange={(e) => convertProjectUnit(e.target.value as UnitType)}
              className="bg-white border border-[#D7E2DA] rounded-lg px-2 py-1 text-[#276749] font-bold text-xs focus:outline-none cursor-pointer"
            >
              <option value="m">{isFa ? 'متر (m)' : 'Meters (m)'}</option>
              <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'Centimeters (cm)'}</option>
              <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'Millimeters (mm)'}</option>
            </select>
          </div>

          {/* Direct Canvas Save Button & Auto-Save Status */}
          <button
            type="button"
            onClick={async () => {
              await saveCurrentProject();
              setCanvasSaveToast(true);
              setTimeout(() => setCanvasSaveToast(false), 2000);
            }}
            className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border shadow-xs ${
              canvasSaveToast
                ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                : isSaving
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-[#F5F8F6] hover:bg-[#EAF2ED] border-[#D7E2DA] text-[#276749]'
            }`}
            title={
              isFa
                ? 'ذخیره پروژه روی حافظه دستگاه (تغییرات به شکل زنده و خودکار نیز ذخیره می‌شوند)'
                : 'Save Project to Device Storage (Changes are also auto-saved in real-time)'
            }
          >
            {canvasSaveToast ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{isFa ? 'ذخیره شد' : 'Saved'}</span>
              </>
            ) : isSaving ? (
              <>
                <div className="w-3 h-3 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin shrink-0" />
                <span className="hidden sm:inline">{isFa ? 'در حال ذخیره...' : 'Saving...'}</span>
              </>
            ) : (
              <>
                <div className="relative flex items-center justify-center">
                  <Save className="w-3.5 h-3.5 text-[#276749]" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600"></span>
                  </span>
                </div>
                <span>{isFa ? 'ذخیره' : 'Save'}</span>
              </>
            )}
          </button>

          {/* Geological Unit Converter Toolbox Button */}
          <button
            type="button"
            onClick={() => setShowConverterModal((prev) => !prev)}
            className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border shadow-xs ${
              showConverterModal
                ? 'bg-[#276749] text-white border-[#276749]'
                : 'bg-[#F5F8F6] hover:bg-[#EAF2ED] border-[#D7E2DA] text-[#276749]'
            }`}
            title={
              isFa
                ? 'جعبه‌ابزار مبدل واحدهای چینه‌شناسی (کیلومتر km ⇄ متر m ⇄ سانتی‌متر cm ⇄ میلی‌متر mm)'
                : 'Stratigraphic Unit Converter Toolbox (km ⇄ m ⇄ cm ⇄ mm)'
            }
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            <span>{isFa ? 'مبدل واحدها' : 'Unit Converter'}</span>
          </button>

          <div className="flex items-center gap-1 bg-[#F5F8F6] border border-[#D7E2DA] p-1 rounded-xl">
            <button
              onClick={() => setZoom((z) => Math.max(0.25, Number((z - 0.15).toFixed(2))))}
              className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-[#EAF2ED] text-[#17251D] font-bold cursor-pointer"
              title={t.zoomOut}
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(1.0)}
              className="text-xs font-mono px-1.5 min-w-[44px] text-center text-[#276749] hover:text-[#20543B] font-bold ltr-num cursor-pointer"
              title={isFa ? 'بزرگ‌نمایی ۱۰۰٪' : 'Reset 100% Zoom'}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
              className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-[#EAF2ED] text-[#17251D] font-bold cursor-pointer"
              title={t.zoomIn}
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => fitCanvasToViewport('width')}
              className="min-h-[32px] px-2.5 flex items-center gap-1 rounded-lg bg-black hover:bg-zinc-800 text-white text-xs font-extrabold cursor-pointer shadow-2xs"
              title={isFa ? 'تناسب کامل با صفحه گوشی اندروید / عرض صفحه' : 'Fit to Phone / Width'}
            >
              <Smartphone className="w-3.5 h-3.5 sm:hidden text-emerald-400" />
              <MoveHorizontal className="w-3.5 h-3.5 hidden sm:inline text-emerald-400" />
              <span>{isFa ? 'تناسب با صفحه' : 'Fit Width'}</span>
            </button>
            <button
              onClick={() => fitCanvasToViewport('page')}
              className="min-h-[32px] px-2 flex items-center gap-1 rounded-lg hover:bg-[#EAF2ED] text-[#276749] text-xs font-bold cursor-pointer"
              title={isFa ? 'جاگذاری کل شیت در صفحه' : 'Fit Entire Sheet'}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{isFa ? 'کل شیت' : 'Fit'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Multi-Column Modular Toolbox Panel (Scrolls naturally with the page, never squeezes canvas width) */}
      <CanvasToolboxPanel
        isOpen={isToolboxOpen}
        onClose={() => setIsToolboxOpen(false)}
        onOpenInspector={onOpenMobileInspector}
      />

      {/* Top Contextual Quick-Editor Bar (Appears immediately above the canvas sheet whenever a rectangle, column, layer, taxon, or sample is selected) */}
      {selectedLayer ? (
        <div className="sticky top-0 z-30 mx-2 sm:mx-4 my-2 bg-slate-900/98 backdrop-blur-md border-2 border-emerald-500 p-3 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-2 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-emerald-400">
              {isFa ? 'نام لایه:' : 'Bed Name:'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={selectedLayer.name}
              onChange={(e) => updateLayer(selectedLayer.id, { name: e.target.value })}
              placeholder="Bed Name (EN/FA)..."
              className="w-32 sm:w-40 min-h-[36px] px-2.5 py-1 bg-slate-950 border border-emerald-600/70 rounded-xl text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
            />

            <select
              aria-label={isFa ? 'تغییر سریع لیتولوژی' : 'Quick Lithology'}
              value={selectedLayer.lithologyId}
              onChange={(e) => {
                const pat = allPatterns.find((p) => p.id === e.target.value);
                updateLayer(selectedLayer.id, {
                  lithologyId: e.target.value,
                  color: pat?.defaultBgColor || selectedLayer.color
                });
              }}
              className="min-h-[36px] px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white font-semibold focus:outline-none focus:border-emerald-500"
            >
              {allPatterns.map((p) => (
                <option key={p.id} value={p.id}>
                  {isFa ? `${p.nameFa} (${p.nameEn})` : p.nameEn}
                </option>
              ))}
            </select>

            {/* Layer Thickness + Custom Unit Selector (m / cm / mm) */}
            {(() => {
              const secUnit = activeSection?.unit || 'm';
              const layUnit: UnitType = selectedLayer.inputUnit || secUnit;
              const displayVal =
                selectedLayer.displayThickness !== undefined && selectedLayer.inputUnit
                  ? selectedLayer.displayThickness
                  : convertUnitValue(selectedLayer.thickness, secUnit, layUnit);

              return (
                <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl overflow-hidden min-h-[36px]">
                  <span className="px-2 text-[11px] text-slate-300 font-semibold">
                    {isFa ? 'طول/ضخامت:' : 'Length:'}
                  </span>
                  <NumericInput
                    min={0.001}
                    value={displayVal}
                    onChange={(val) => {
                      if (val > 0) {
                        const convertedThick = convertUnitValue(val, layUnit, secUnit);
                        updateLayer(selectedLayer.id, {
                          thickness: Math.max(0.0001, convertedThick),
                          inputUnit: layUnit,
                          displayThickness: val
                        });
                      }
                    }}
                    className="w-16 px-1.5 py-1 bg-slate-950 text-center text-xs font-mono font-bold text-emerald-400 focus:outline-none"
                  />
                  <select
                    aria-label={isFa ? 'واحد طول لایه' : 'Layer Length Unit'}
                    value={layUnit}
                    onChange={(e) => {
                      const newU = e.target.value as UnitType;
                      const convertedThick = convertUnitValue(displayVal, newU, secUnit);
                      updateLayer(selectedLayer.id, {
                        thickness: Math.max(0.0001, convertedThick),
                        inputUnit: newU,
                        displayThickness: displayVal
                      });
                    }}
                    className="px-2 py-1 bg-slate-900 text-xs font-bold text-emerald-300 border-s border-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="m">{isFa ? 'متر (m)' : 'm'}</option>
                    <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'cm'}</option>
                    <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'mm'}</option>
                  </select>
                </div>
              );
            })()}

            {/* Lithology Column Width Control directly on canvas floating bar */}
            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl overflow-hidden min-h-[36px] px-2 gap-1.5">
              <span className="text-[11px] text-slate-300 font-semibold">
                {isFa ? 'عرض ستون:' : 'Width:'}
              </span>
              <NumericInput
                min={40}
                max={600}
                step={5}
                value={activeSection?.columnWidth || 140}
                onChange={(val) => {
                  if (val >= 40) {
                    updateActiveSection({ columnWidth: val });
                    const lc = canvasComponents.find((c) => c.type === 'lithology_column');
                    if (lc) {
                      updateCanvasComponent(lc.id, { width: val });
                    }
                  }
                }}
                className="w-16 px-1.5 py-1 bg-slate-950 text-center text-xs font-mono font-bold text-emerald-400 rounded-lg focus:outline-none"
              />
              <span className="text-[10px] text-slate-400 font-mono">px</span>
            </div>

            {/* Reorder layer in stratigraphic column + Free Move on Canvas */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 px-1.5 py-0.5 rounded-xl">
              <button
                type="button"
                onClick={() => moveLayerOrder(selectedLayer.id, 'up')}
                className="px-2 min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                title={isFa ? 'انتقال لایه به بالاتر در ستون' : 'Move Bed Up in Column'}
              >
                <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isFa ? 'لایه بالاتر' : 'Bed Up'}</span>
              </button>
              <button
                type="button"
                onClick={() => moveLayerOrder(selectedLayer.id, 'down')}
                className="px-2 min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                title={isFa ? 'انتقال لایه به پایین‌تر در ستون' : 'Move Bed Down in Column'}
              >
                <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isFa ? 'لایه پایین‌تر' : 'Bed Down'}</span>
              </button>
            </div>

            {renderPositionMoveControls()}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => duplicateLayer(selectedLayer.id)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFa ? 'تکثیر' : 'Copy'}</span>
            </button>

            <button
              onClick={() => deleteLayer(selectedLayer.id)}
              className="min-h-[36px] px-2.5 bg-red-950/80 hover:bg-red-700 text-red-200 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFa ? 'حذف لایه' : 'Delete'}</span>
            </button>

            {onOpenMobileInspector && (
              <button
                onClick={onOpenMobileInspector}
                className="min-h-[36px] px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isFa ? 'جزئیات' : 'Inspector'}</span>
              </button>
            )}

            <button
              onClick={() => selectElement(null)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : selectedTaxon ? (
        <div className="sticky top-0 z-30 mx-2 sm:mx-4 my-2 bg-slate-900/98 backdrop-blur-md border-2 border-indigo-500 p-3 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-2 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-indigo-400">
              {isFa ? 'تاکسون:' : 'Taxon:'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={selectedTaxon.scientificName}
              onChange={(e) => updateTaxon(selectedTaxon.id, { scientificName: e.target.value })}
              className="w-40 sm:w-52 min-h-[36px] px-2.5 py-1 bg-slate-950 border border-indigo-500/60 rounded-xl text-xs text-white font-serif italic font-bold"
            />
            {(() => {
              const secUnit = activeSection?.unit || 'm';
              const taxUnit: UnitType = selectedTaxon.inputUnit || secUnit;
              const rawFad = selectedTaxon.ranges[0]?.fad ?? 0;
              const rawLad = selectedTaxon.ranges[0]?.lad ?? 10;
              const dispFad = convertUnitValue(rawFad, secUnit, taxUnit);
              const dispLad = convertUnitValue(rawLad, secUnit, taxUnit);

              return (
                <div className="flex flex-wrap items-center gap-1.5 text-xs bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-xl">
                  <span className="text-slate-400">FAD:</span>
                  <NumericInput
                    value={dispFad}
                    onChange={(val) => {
                      const r = [...selectedTaxon.ranges];
                      const convVal = convertUnitValue(val, taxUnit, secUnit);
                      r[0] = { ...(r[0] || { lad: rawLad, lineStyle: 'solid' }), fad: convVal };
                      updateTaxon(selectedTaxon.id, { ranges: r, inputUnit: taxUnit });
                    }}
                    className="w-16 min-h-[30px] px-2 py-0.5 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono text-xs"
                  />
                  <span className="text-slate-400">LAD:</span>
                  <NumericInput
                    value={dispLad}
                    onChange={(val) => {
                      const r = [...selectedTaxon.ranges];
                      const convVal = convertUnitValue(val, taxUnit, secUnit);
                      r[0] = { ...(r[0] || { fad: rawFad, lineStyle: 'solid' }), lad: convVal };
                      updateTaxon(selectedTaxon.id, { ranges: r, inputUnit: taxUnit });
                    }}
                    className="w-16 min-h-[30px] px-2 py-0.5 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono text-xs"
                  />
                  <select
                    aria-label={isFa ? 'واحد طول تاکسون' : 'Taxon Range Unit'}
                    value={taxUnit}
                    onChange={(e) => {
                      const newU = e.target.value as UnitType;
                      const r = [...selectedTaxon.ranges];
                      const newFad = convertUnitValue(dispFad, newU, secUnit);
                      const newLad = convertUnitValue(dispLad, newU, secUnit);
                      r[0] = {
                        ...(r[0] || { lineStyle: 'solid' }),
                        fad: newFad,
                        lad: newLad
                      };
                      updateTaxon(selectedTaxon.id, { ranges: r, inputUnit: newU });
                    }}
                    className="min-h-[30px] px-2 py-0.5 bg-slate-900 border border-indigo-500/50 rounded-lg text-indigo-300 font-bold text-xs focus:outline-none cursor-pointer"
                  >
                    <option value="m">{isFa ? 'متر (m)' : 'm'}</option>
                    <option value="cm">{isFa ? 'سانتی‌متر (cm)' : 'cm'}</option>
                    <option value="mm">{isFa ? 'میلی‌متر (mm)' : 'mm'}</option>
                  </select>
                </div>
              );
            })()}

            {/* Collinear Alignment & Dotted Connection Controls right on the canvas bar */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 border border-slate-800 px-2 py-1 rounded-xl text-xs">
              <span className="text-amber-300 font-bold">
                {isFa ? 'هم‌راستا و اتصال نقطه‌چین:' : 'Collinear & Dotted Link:'}
              </span>
              <select
                aria-label={isFa ? 'هم‌راستا و اتصال به تاکسون دیگر' : 'Collinear & Connect to Taxon'}
                value={selectedTaxon.collinearWithTaxonId || selectedTaxon.connectToTaxonId || ''}
                onChange={(e) => {
                  const targetId = e.target.value || undefined;
                  updateTaxon(selectedTaxon.id, {
                    collinearWithTaxonId: targetId,
                    connectToTaxonId: targetId,
                    connectLineStyle: targetId ? selectedTaxon.connectLineStyle || 'dotted' : undefined
                  });
                }}
                className="min-h-[28px] px-2 py-0.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-xs cursor-pointer"
              >
                <option value="">{isFa ? 'ستون مستقل (بدون اتصال)' : 'Independent Column'}</option>
                {(activeSection?.taxa || [])
                  .filter((tItem) => tItem.id !== selectedTaxon.id)
                  .map((tItem) => (
                    <option key={tItem.id} value={tItem.id}>
                      {isFa
                        ? `در امتداد و متصل به: ${tItem.scientificName}`
                        : `Collinear & Dotted to: ${tItem.scientificName}`}
                    </option>
                  ))}
              </select>

              {(selectedTaxon.collinearWithTaxonId || selectedTaxon.connectToTaxonId) && (
                <select
                  aria-label={isFa ? 'نوع خط اتصال تاکسون' : 'Connection Line Style'}
                  value={selectedTaxon.connectLineStyle || 'dotted'}
                  onChange={(e) =>
                    updateTaxon(selectedTaxon.id, {
                      connectLineStyle: e.target.value as 'dotted' | 'dashed' | 'solid'
                    })
                  }
                  className="min-h-[28px] px-2 py-0.5 bg-slate-900 border border-amber-500/40 rounded-lg text-amber-300 font-bold text-xs cursor-pointer"
                >
                  <option value="dotted">{isFa ? 'نقطه‌چین (Dotted)' : 'Dotted'}</option>
                  <option value="dashed">{isFa ? 'خط‌چین (Dashed)' : 'Dashed'}</option>
                  <option value="solid">{isFa ? 'خط ممتد (Solid)' : 'Solid'}</option>
                </select>
              )}
            </div>

            {/* Reorder Taxon Column Left / Right */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 px-1.5 py-0.5 rounded-xl">
              <button
                type="button"
                onClick={() => reorderTaxon(selectedTaxon.id, 'left')}
                className="px-2 min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                title={isFa ? 'جابجایی ستون تاکسون به چپ' : 'Move Taxon Left'}
              >
                {isFa ? '← ستون چپ' : '← Left'}
              </button>
              <button
                type="button"
                onClick={() => reorderTaxon(selectedTaxon.id, 'right')}
                className="px-2 min-h-[28px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                title={isFa ? 'جابجایی ستون تاکسون به راست' : 'Move Taxon Right'}
              >
                {isFa ? 'ستون راست →' : 'Right →'}
              </button>
            </div>

            {renderPositionMoveControls()}
          </div>
          <div className="flex items-center gap-1.5">
            {onOpenMobileInspector && (
              <button
                type="button"
                onClick={onOpenMobileInspector}
                className="min-h-[36px] px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                title={isFa ? 'رفتن به پنل کامل تنظیمات تاکسون (بالاتر از فهرست)' : 'Open Full Taxon Inspector'}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isFa ? 'تنظیمات کامل' : 'Inspector'}</span>
              </button>
            )}
            <button
              onClick={handleDeleteSelectedElement}
              className="min-h-[36px] px-3 bg-red-950/80 hover:bg-red-700 text-red-200 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isFa ? 'حذف' : 'Delete'}</span>
            </button>
            <button
              onClick={() => selectElement(null)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : selectedSample ? (
        <div className="sticky top-0 z-30 mx-2 sm:mx-4 my-2 bg-slate-900/98 backdrop-blur-md border-2 border-amber-500 p-3 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-2 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-amber-400">
              {isFa ? 'شماره نمونه:' : 'Sample No:'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={selectedSample.number}
              onChange={(e) => updateSample(selectedSample.id, { number: e.target.value })}
              className="w-24 min-h-[36px] px-2.5 py-1 bg-slate-950 border border-amber-500/60 rounded-xl text-xs text-white font-mono font-bold"
            />
            <span className="text-xs text-slate-400">
              {isFa ? `ارتفاع (${activeSection?.unit}):` : `Elev (${activeSection?.unit}):`}
            </span>
            <NumericInput
              value={selectedSample.elevation}
              onChange={(val) => updateSample(selectedSample.id, { elevation: val })}
              className="w-20 min-h-[36px] px-2 py-1 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-xs"
            />
            {renderPositionMoveControls()}
          </div>
          <div className="flex items-center gap-1.5">
            {onOpenMobileInspector && (
              <button
                type="button"
                onClick={onOpenMobileInspector}
                className="min-h-[36px] px-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                title={isFa ? 'رفتن به پنل تنظیمات نمونه' : 'Open Sample Inspector'}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isFa ? 'جزئیات' : 'Inspector'}</span>
              </button>
            )}
            <button
              onClick={handleDeleteSelectedElement}
              className="min-h-[36px] px-3 bg-red-950/80 hover:bg-red-700 text-red-200 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isFa ? 'حذف' : 'Delete'}</span>
            </button>
            <button
              onClick={() => selectElement(null)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : selectedBiozone || selectedChrono ? (
        <div className="sticky top-0 z-30 mx-2 sm:mx-4 my-2 bg-slate-900/98 backdrop-blur-md border-2 border-sky-500 p-3 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-2 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-sky-400">
              {selectedBiozone
                ? isFa
                  ? 'متن داخل زیست‌زون:'
                  : 'Biozone Text:'
                : isFa
                ? 'متن داخل مستطیل (دوره / سن / سازند):'
                : 'Box Text (Age / Period / Unit):'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={selectedBiozone ? selectedBiozone.name : selectedChrono?.nameEn || ''}
              onChange={(e) => {
                if (selectedBiozone) {
                  updateBiozone(selectedBiozone.id, { name: e.target.value });
                } else if (selectedChrono) {
                  updateChronoUnit(selectedChrono.id, {
                    nameEn: e.target.value,
                    nameFa: e.target.value
                  });
                }
              }}
              placeholder={isFa ? 'متن داخل کادر را وارد کنید...' : 'Enter text inside rectangle...'}
              className="w-44 sm:w-56 min-h-[36px] px-2.5 py-1 bg-slate-950 border border-sky-500/70 rounded-xl text-xs text-white font-bold focus:outline-none focus:border-sky-400"
            />

            {selectedChrono && (
              <>
                <span className="text-xs text-slate-400">
                  {isFa ? 'سرستون:' : 'Header:'}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedChrono.columnHeader || selectedChrono.level}
                  onChange={(e) =>
                    updateChronoUnit(selectedChrono.id, { columnHeader: e.target.value })
                  }
                  className="w-28 min-h-[34px] px-2 py-1 bg-slate-950 border border-slate-700 rounded-lg text-xs text-slate-200"
                />
              </>
            )}

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-400">{isFa ? 'کف:' : 'Base:'}</span>
              <NumericInput
                value={
                  selectedBiozone
                    ? selectedBiozone.bottomElevation
                    : selectedChrono?.bottomElevation ?? 0
                }
                onChange={(val) => {
                  if (selectedBiozone) {
                    updateBiozone(selectedBiozone.id, { bottomElevation: val });
                  } else if (selectedChrono) {
                    updateChronoUnit(selectedChrono.id, { bottomElevation: val });
                  }
                }}
                className="w-16 min-h-[34px] px-2 py-1 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono text-xs"
              />
              <span className="text-slate-400">{isFa ? 'سقف:' : 'Top:'}</span>
              <NumericInput
                value={
                  selectedBiozone
                    ? selectedBiozone.topElevation
                    : selectedChrono?.topElevation ?? 10
                }
                onChange={(val) => {
                  if (selectedBiozone) {
                    updateBiozone(selectedBiozone.id, { topElevation: val });
                  } else if (selectedChrono) {
                    updateChronoUnit(selectedChrono.id, { topElevation: val });
                  }
                }}
                className="w-16 min-h-[34px] px-2 py-1 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono text-xs"
              />
            </div>

            {selectedChrono && (() => {
              const matchingComp = canvasComponents.find(
                (c) =>
                  c.config?.chronoLevel?.toLowerCase() === selectedChrono.level?.toLowerCase() ||
                  ((selectedChrono.level === 'Era' || selectedChrono.level === 'Eon') && c.type === 'era_column') ||
                  (selectedChrono.level === 'Period' && c.type === 'period_column') ||
                  ((selectedChrono.level === 'Series' || selectedChrono.level === 'Epoch') &&
                    c.type === 'series_column') ||
                  ((selectedChrono.level === 'Stage' || selectedChrono.level === 'Age') &&
                    c.type === 'stage_age_column') ||
                  ((selectedChrono.level === 'Formation' ||
                    selectedChrono.level === 'RockUnit' ||
                    selectedChrono.level === 'Member') &&
                    c.type === 'rock_unit_column')
              );
              const cWidth =
                selectedChrono.customWidth ||
                matchingComp?.width ||
                (selectedChrono.level === 'Period'
                  ? 38
                  : selectedChrono.level === 'Series' || selectedChrono.level === 'Epoch'
                  ? 40
                  : 42);
              const boxHeightVal = Math.max(
                0.1,
                Number((selectedChrono.topElevation - selectedChrono.bottomElevation).toFixed(2))
              );
              return (
                <>
                  <div className="flex items-center gap-1 bg-slate-950 border border-emerald-500/60 px-2 py-1 rounded-xl text-xs">
                    <span className="text-emerald-400 font-extrabold">
                      {isFa ? `سایز/ارتفاع (${activeSection?.unit}):` : `Height:`}
                    </span>
                    <NumericInput
                      min={0.1}
                      step={0.5}
                      value={boxHeightVal}
                      onChange={(val) => {
                        if (val > 0 && activeSection) {
                          const newTop = Number((selectedChrono.bottomElevation + val).toFixed(2));
                          const delta = Number((newTop - selectedChrono.topElevation).toFixed(2));
                          const updatedList = (activeSection.chronoUnits || []).map((u) => {
                            if (u.id === selectedChrono.id) {
                              return { ...u, topElevation: newTop };
                            }
                            const sameCol =
                              (u.columnHeader || u.level || '').toLowerCase() ===
                              (selectedChrono.columnHeader || selectedChrono.level || '').toLowerCase();
                            if (
                              sameCol &&
                              u.bottomElevation >= selectedChrono.topElevation - 0.01 &&
                              delta !== 0
                            ) {
                              return {
                                ...u,
                                bottomElevation: Number((u.bottomElevation + delta).toFixed(2)),
                                topElevation: Number((u.topElevation + delta).toFixed(2))
                              };
                            }
                            return u;
                          });
                          updateActiveSection({ chronoUnits: updatedList });
                        }
                      }}
                      className="w-16 min-h-[30px] px-1.5 py-0.5 bg-slate-900 border border-emerald-500 rounded-lg text-emerald-300 font-mono text-xs font-extrabold text-center"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-slate-950 border border-slate-700 px-2 py-1 rounded-xl text-xs">
                    <span className="text-emerald-400 font-bold">{isFa ? 'عرض:' : 'Width:'}</span>
                    <NumericInput
                      min={20}
                      max={400}
                      step={2}
                      value={cWidth}
                      onChange={(val) => {
                        if (val >= 20) {
                          updateChronoUnit(selectedChrono.id, { customWidth: val });
                          if (matchingComp) {
                            updateCanvasComponent(matchingComp.id, { width: val });
                          }
                        }
                      }}
                      className="w-14 min-h-[30px] px-1.5 py-0.5 bg-slate-900 border border-emerald-500/50 rounded-lg text-emerald-300 font-mono text-xs font-bold text-center"
                    />
                    <span className="text-slate-400 font-mono text-[10px]">px</span>
                  </div>
                </>
              );
            })()}

            {selectedChrono && (
              <button
                type="button"
                onClick={() =>
                  updateChronoUnit(selectedChrono.id, {
                    textOrientation:
                      selectedChrono.textOrientation === 'horizontal' ? 'vertical' : 'horizontal'
                  })
                }
                className="min-h-[34px] px-3 bg-[#276749] hover:bg-[#20543B] text-white border border-emerald-300/40 rounded-xl text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <span className="text-emerald-200">{isFa ? 'جهت متن:' : 'Orientation:'}</span>
                <span className="font-extrabold underline">
                  {selectedChrono.textOrientation === 'horizontal'
                    ? isFa
                      ? 'افقی'
                      : 'Horizontal'
                    : isFa
                    ? 'عمودی'
                    : 'Vertical'}
                </span>
              </button>
            )}

            {renderPositionMoveControls()}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedChrono && activeSection && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const updated = subdivideChronoRectangle(
                      activeSection.chronoUnits || [],
                      selectedChrono,
                      2
                    );
                    updateActiveSection({ chronoUnits: updated });
                  }}
                  className="min-h-[36px] px-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl text-xs font-extrabold flex items-center gap-1 cursor-pointer shadow-xs"
                  title={isFa ? 'تقسیم این مستطیل به ۲ مستطیل مستقل' : 'Subdivide into 2 Independent Boxes'}
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>{isFa ? 'بخش‌بندی به ۲ مستطیل' : 'Split into 2'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const updated = subdivideChronoRectangle(
                      activeSection.chronoUnits || [],
                      selectedChrono,
                      3
                    );
                    updateActiveSection({ chronoUnits: updated });
                  }}
                  className="min-h-[36px] px-2.5 bg-white hover:bg-emerald-400 text-black rounded-xl text-xs font-extrabold flex items-center gap-1 cursor-pointer shadow-xs"
                  title={isFa ? 'تقسیم این مستطیل به ۳ مستطیل مستقل' : 'Subdivide into 3 Independent Boxes'}
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>{isFa ? '۳ مستطیل' : 'Split 3x'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const topE = selectedChrono.topElevation || 10;
                    const newId = `cu_${Date.now()}`;
                    addChronoUnit({
                      id: newId,
                      level: selectedChrono.level,
                      columnHeader: selectedChrono.columnHeader || selectedChrono.level,
                      nameEn: 'New Stage / Period',
                      nameFa: 'New Stage / Period',
                      bottomElevation: topE,
                      topElevation: Number((topE + 5).toFixed(2)),
                      color: '#ffffff',
                      customWidth: selectedChrono.customWidth,
                      textOrientation: selectedChrono.textOrientation || 'vertical'
                    });
                  }}
                  className="min-h-[36px] px-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isFa ? '+ مستطیل جدید' : '+ Add Box'}</span>
                </button>
              </>
            )}
            {onOpenMobileInspector && (
              <button
                type="button"
                onClick={onOpenMobileInspector}
                className="min-h-[36px] px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                title={isFa ? 'رفتن به پنل تنظیمات' : 'Open Inspector'}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isFa ? 'جزئیات و سایز' : 'Inspector'}</span>
              </button>
            )}
            <button
              onClick={handleDeleteSelectedElement}
              className="min-h-[36px] px-3 bg-red-950/80 hover:bg-red-700 text-red-200 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isFa ? 'حذف' : 'Delete'}</span>
            </button>
            <button
              onClick={() => selectElement(null)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : selectedComponent ? (
        <div className="sticky top-0 z-30 mx-2 sm:mx-4 my-2 bg-slate-900/98 backdrop-blur-md border-2 border-emerald-500 p-3 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-2 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            {isChronoOrRockColumnType(selectedComponent.type) && (
              <div className="flex flex-wrap items-center gap-1.5 bg-sky-950/50 border border-sky-500/50 px-2.5 py-1 rounded-xl">
                <span className="text-xs font-bold text-sky-300">
                  {isFa ? 'متن داخل مستطیل:' : 'Text Inside Box:'}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={
                    selectedComponentChronoUnits[0]?.nameEn ??
                    selectedComponent.config.boxText ??
                    ''
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    updateCanvasComponent(selectedComponent.id, {
                      config: { ...selectedComponent.config, boxText: val }
                    });
                  }}
                  placeholder={isFa ? 'مثلاً Jurassic یا Bajocian...' : 'e.g. Jurassic / Bajocian...'}
                  className="w-40 sm:w-48 min-h-[34px] px-2.5 py-1 bg-slate-950 border border-sky-400/80 rounded-lg text-xs text-white font-bold focus:outline-none focus:border-sky-300"
                />
                {activeSection && (
                  <div className="flex items-center gap-1">
                    {[2, 3, 4].map((cnt) => {
                      const maxE =
                        activeSection.maxScaleElevation ||
                        (activeSection.layers.length > 0
                          ? Math.max(...activeSection.layers.map((l) => l.topElevation))
                          : 10);
                      const minE = activeSection.baseElevation || 0;
                      return (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => {
                            const updated = subdivideChronoColumnIntoBoxes(
                              activeSection.chronoUnits || [],
                              selectedComponent,
                              minE,
                              maxE,
                              cnt
                            );
                            updateActiveSection({ chronoUnits: updated });
                          }}
                          className="min-h-[30px] px-2 py-0.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                          title={
                            isFa
                              ? `بخش‌بندی این ستون به ${cnt} مستطیل مستقل`
                              : `Subdivide this column into ${cnt} independent boxes`
                          }
                        >
                          <Scissors className="w-3 h-3" />
                          <span>{isFa ? `${cnt} مستطیل` : `${cnt} Boxes`}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {selectedComponentChronoUnits.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1">
                    {selectedComponentChronoUnits.map((u, idx) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => selectElement(u.id, 'chrono')}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-sky-600 text-[11px] text-sky-200 hover:text-white font-semibold cursor-pointer"
                        title={isFa ? 'ویرایش سایز و متن این مستطیل' : 'Edit this box'}
                      >
                        #{idx + 1} {u.nameEn}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <Wrench className="w-3.5 h-3.5" />
              {isFa ? 'عنوان سرستون:' : 'Header:'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={selectedComponent.title}
              onChange={(e) =>
                updateCanvasComponent(selectedComponent.id, {
                  title: e.target.value,
                  titleFa: e.target.value
                })
              }
              placeholder="Column / Component Title..."
              className="w-32 sm:w-40 min-h-[36px] px-2.5 py-1 bg-slate-950 border border-emerald-500/60 rounded-xl text-xs text-white font-bold"
            />
            <div className="flex items-center gap-1 text-xs">
              <span className="text-slate-400">{isFa ? 'عرض (px):' : 'Width:'}</span>
              <NumericInput
                min={28}
                max={420}
                value={selectedComponent.width}
                onChange={(val) =>
                  updateCanvasComponent(selectedComponent.id, {
                    width: Math.max(28, Math.min(420, Math.round(val)))
                  })
                }
                className="w-16 min-h-[34px] px-2 py-1 bg-slate-950 border border-slate-700 rounded-lg text-emerald-400 font-mono text-xs font-bold"
              />
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => reorderCanvasComponent(selectedComponent.id, 'up')}
                className="min-h-[34px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold cursor-pointer"
                title={isFa ? 'جابجایی جایگاه ستون به چپ' : 'Reorder Column Left'}
              >
                {isFa ? '← ستون چپ' : '← Col Left'}
              </button>
              <button
                onClick={() => reorderCanvasComponent(selectedComponent.id, 'down')}
                className="min-h-[34px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold cursor-pointer"
                title={isFa ? 'جابجایی جایگاه ستون به راست' : 'Reorder Column Right'}
              >
                {isFa ? 'ستون راست →' : 'Col Right →'}
              </button>
            </div>

            {renderPositionMoveControls()}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleCanvasComponentVisibility(selectedComponent.id)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              {selectedComponent.visible ? (
                <EyeOff className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span className="hidden sm:inline">
                {selectedComponent.visible
                  ? isFa
                    ? 'مخفی'
                    : 'Hide'
                  : isFa
                  ? 'نمایش'
                  : 'Show'}
              </span>
            </button>

            <button
              onClick={() => duplicateCanvasComponent(selectedComponent.id)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFa ? 'تکثیر' : 'Copy'}</span>
            </button>

            <button
              onClick={() => removeCanvasComponent(selectedComponent.id)}
              className="min-h-[36px] px-2.5 bg-red-950/80 hover:bg-red-700 text-red-200 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isFa ? 'حذف از بوم' : 'Remove'}</span>
            </button>

            {onOpenMobileInspector && (
              <button
                onClick={onOpenMobileInspector}
                className="min-h-[36px] px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isFa ? 'تنظیمات' : 'Settings'}</span>
              </button>
            )}

            <button
              onClick={() => selectElement(null)}
              className="min-h-[36px] px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Main Vector Viewport (Scrolls smoothly with the page and supports horizontal pan & two-finger pinch zoom on Android) */}
      <div
        ref={viewportRef}
        dir="ltr"
        data-canvas-bg="true"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className={`relative flex-1 w-full overflow-x-auto touch-pan-x touch-pan-y ${
          toolMode === 'pan'
            ? isDraggingPan
              ? 'cursor-grabbing'
              : 'cursor-grab'
            : toolMode === 'text'
            ? 'cursor-text'
            : 'cursor-crosshair'
        }`}
        style={{
          backgroundImage: `radial-gradient(#334155 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        <div
          data-canvas-bg="true"
          className="min-w-full min-h-full flex flex-wrap items-start justify-center gap-6 p-4 sm:p-8 pb-32"
        >
          {/* Reference Image Card on Canvas (with direct Delete / Remove button on top-right) */}
          {referenceImage && (
            <div className="relative bg-slate-900 border-2 border-sky-500/70 rounded-xl shadow-2xl overflow-hidden shrink-0 max-w-full">
              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className="px-3 py-2 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ImageIcon className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-xs font-bold text-white truncate">
                    {referenceImage.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0.2"
                    max="1"
                    step="0.05"
                    value={referenceImage.opacity}
                    onChange={(e) =>
                      setReferenceImage({
                        ...referenceImage,
                        opacity: parseFloat(e.target.value)
                      })
                    }
                    className="w-20 accent-sky-400 cursor-pointer"
                    title={isFa ? 'شفافیت تصویر مرجع' : 'Image Opacity'}
                  />
                  <button
                    onClick={() => setReferenceImage(null)}
                    className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer shadow"
                    title={isFa ? 'حذف این تصویر از بوم' : 'Remove this image from canvas'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isFa ? 'حذف تصویر' : 'Delete Image'}</span>
                  </button>
                </div>
              </div>
              <div className="p-2 bg-white flex items-center justify-center">
                <img
                  src={referenceImage.url}
                  alt={referenceImage.name}
                  style={{
                    opacity: referenceImage.opacity,
                    maxHeight: `${Math.max(420, scaledHeight)}px`,
                    width: 'auto'
                  }}
                  className="block object-contain select-none"
                />
              </div>
            </div>
          )}

          {/* Active Stratigraphic Vector Sheet (Blank White Sheet when 0 layers, or Drawn SVG when layers/annotations exist) */}
          {showWhiteSheet ? (
            <div className="relative group m-auto shrink-0">
              {/* Top Helper Badge & Quick Delete Sheet Button */}
              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className="absolute top-2 right-2 z-10 opacity-90 group-hover:opacity-100 transition flex items-center gap-1.5"
              >
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900/85 text-slate-200 border border-slate-700 text-[11px] font-medium backdrop-blur-xs pointer-events-none">
                  <Type className="w-3 h-3 text-indigo-400" />
                  {isFa
                    ? 'با ضربه روی هر جای بوم می‌توانید انگلیسی بنویسید یا عنصر اضافه کنید'
                    : 'Tap anywhere on canvas to write English text or add items'}
                </span>
                <button
                  onClick={() => {
                    setTapPopover(null);
                    clearCanvas();
                  }}
                  className="px-2.5 py-1.5 bg-red-600/90 hover:bg-red-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-lg cursor-pointer backdrop-blur-xs"
                  title={isFa ? 'حذف این صفحه/تصویر از روی بوم' : 'Delete this sheet/chart from canvas'}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isFa ? 'حذف از بوم' : 'Remove from Canvas'}</span>
                </button>
              </div>

              {/* The Interactive White Vector Sheet */}
              <div
                ref={sheetRef}
                onClick={handleSvgClick}
                style={{
                  width: `${scaledWidth}px`,
                  height: `${scaledHeight}px`
                }}
                className="relative bg-white shadow-2xl rounded-sm ring-1 ring-slate-700/80 shrink-0 overflow-hidden transition-[width,height] duration-75 [&_svg]:w-full [&_svg]:h-full [&_svg]:block"
                dangerouslySetInnerHTML={{
                  __html: hasChartContent
                    ? svgString
                    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${pageWidth} ${pageHeight}" width="${pageWidth}" height="${pageHeight}" style="background-color: #ffffff;"></svg>`
                }}
              />

              {/* Floating On-Canvas Popover when user taps ANYWHERE on the canvas */}
              {tapPopover && (
                <div
                  dir="ltr"
                  onClick={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  style={{
                    left: `${Math.min(Math.max(tapPopover.pctX, 6), 65)}%`,
                    top: `${Math.min(Math.max(tapPopover.pctY, 6), 75)}%`
                  }}
                  className="absolute z-30 w-76 sm:w-88 bg-slate-900/98 border-2 border-indigo-500 rounded-2xl shadow-2xl p-3 space-y-2.5 text-slate-100 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1.5">
                    <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                      <Type className="w-3.5 h-3.5 text-indigo-400" />
                      {tapPopover.editingAnnotationId
                        ? isFa
                          ? 'ویرایش متن روی بوم (Edit Canvas Text)'
                          : 'Edit Canvas Text'
                        : isFa
                        ? 'نوشتن انگلیسی / عملیات در این نقطه از بوم'
                        : 'Write English Text or Act Here'}
                    </span>
                    <button
                      onClick={() => setTapPopover(null)}
                      className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Direct English / Bilingual Text Input (Always dir="ltr" for instant English scientific typing) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <input
                        ref={popoverInputRef}
                        type="text"
                        dir="ltr"
                        lang="en"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                        placeholder="Type English or text here (e.g. Dalichai Fm., Bed 1)..."
                        value={tapPopover.text}
                        onChange={(e) => setTapPopover({ ...tapPopover, text: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCommitPopoverText();
                          } else if (e.key === 'Escape') {
                            setTapPopover(null);
                          }
                        }}
                        className="flex-1 min-h-[38px] px-3 py-1.5 bg-slate-950 border border-indigo-500/70 rounded-xl text-sm text-white font-serif focus:outline-none focus:border-indigo-400"
                      />
                      <button
                        onClick={handleCommitPopoverText}
                        className="min-h-[38px] px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 shadow"
                        title={isFa ? 'ثبت متن روی بوم (Enter)' : 'Place Text on Canvas (Enter)'}
                      >
                        <Check className="w-4 h-4" />
                        <span>{isFa ? 'ثبت متن' : 'Write'}</span>
                      </button>
                    </div>

                    {/* Formatting Controls for the Canvas Text */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5 text-xs">
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-slate-400">Size:</span>
                        <NumericInput
                          min={8}
                          max={60}
                          value={tapPopover.fontSize}
                          onChange={(val) => setTapPopover({ ...tapPopover, fontSize: val })}
                          className="w-12 px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-white font-mono text-xs text-center"
                        />
                        <button
                          type="button"
                          onClick={() => setTapPopover({ ...tapPopover, bold: !tapPopover.bold })}
                          className={`px-2 py-0.5 rounded font-bold border cursor-pointer ${
                            tapPopover.bold
                              ? 'bg-indigo-600 border-indigo-500 text-white'
                              : 'bg-slate-800 border-slate-700 text-slate-300'
                          }`}
                        >
                          B
                        </button>
                        <button
                          type="button"
                          onClick={() => setTapPopover({ ...tapPopover, italic: !tapPopover.italic })}
                          className={`px-2 py-0.5 rounded italic font-serif border cursor-pointer ${
                            tapPopover.italic
                              ? 'bg-indigo-600 border-indigo-500 text-white'
                              : 'bg-slate-800 border-slate-700 text-slate-300'
                          }`}
                        >
                          I
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setTapPopover({
                              ...tapPopover,
                              rotation: tapPopover.rotation === -90 ? 0 : -90
                            })
                          }
                          className={`px-2 py-0.5 rounded border text-[11px] cursor-pointer ${
                            tapPopover.rotation === -90
                              ? 'bg-indigo-600 border-indigo-500 text-white'
                              : 'bg-slate-800 border-slate-700 text-slate-300'
                          }`}
                          title="Rotate Vertical (-90°) / Horizontal (0°)"
                        >
                          {tapPopover.rotation === -90 ? '-90°' : '0°'}
                        </button>
                        <input
                          type="color"
                          value={tapPopover.color}
                          onChange={(e) => setTapPopover({ ...tapPopover, color: e.target.value })}
                          className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                      </div>

                      {tapPopover.editingAnnotationId && (
                        <button
                          type="button"
                          onClick={() => {
                            deleteAnnotation(tapPopover.editingAnnotationId!);
                            setTapPopover(null);
                          }}
                          className="px-2 py-0.5 bg-red-900/80 hover:bg-red-700 text-red-200 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{isFa ? 'حذف متن' : 'Delete'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Quick Stratigraphic Actions right at the tapped canvas spot (filtered by active workspace tab) */}
                  {!tapPopover.editingAnnotationId && activeTab !== 'correlation' && (
                    <div
                      dir={isFa ? 'rtl' : 'ltr'}
                      className="pt-2 border-t border-slate-800 space-y-1.5"
                    >
                      <span className="text-[11px] text-slate-400 block">
                        {activeTab === 'biostrat'
                          ? isFa
                            ? 'یا افزودن سریع تاکسون در بخش زیست‌چینه‌شناسی:'
                            : 'Or quick-add taxa in Biostratigraphy:'
                          : isFa
                          ? 'یا افزودن سریع اجزای ستون چینه‌شناسی (بدون تاکسون):'
                          : 'Or quick-add stratigraphic elements right here:'}
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {activeTab === 'editor' && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const bedTitle =
                                  tapPopover.text.trim() ||
                                  `Bed ${(activeSection?.layers.length || 0) + 1}`;
                                addLayer({
                                  name: bedTitle,
                                  thickness: 2.0,
                                  lithologyId: 'limestone'
                                });
                                setTapPopover(null);
                              }}
                              className="px-2.5 py-1.5 bg-emerald-600/25 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-300 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>{isFa ? 'افزودن لایه (Bed)' : 'Add Bed'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const nextNum = String(
                                  (activeSection?.samples.length || 0) + 1
                                ).padStart(2, '0');
                                const code = tapPopover.text.trim() || nextNum;
                                const maxElev =
                                  activeSection?.layers.reduce(
                                    (m, l) => Math.max(m, l.topElevation),
                                    0
                                  ) || 2;
                                addSample({
                                  id: `smp_${Date.now()}`,
                                  number: code,
                                  name: `Sample ${code}`,
                                  elevation: Number((maxElev / 2).toFixed(2)),
                                  positionMode: 'absolute',
                                  type: 'thin_section',
                                  symbol: 'tick',
                                  showLabel: true,
                                  color: '#0f172a'
                                });
                                setTapPopover(null);
                              }}
                              className="px-2.5 py-1.5 bg-amber-600/25 hover:bg-amber-600 border border-amber-500/40 text-amber-300 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{isFa ? 'افزودن نمونه (Sample)' : 'Add Sample'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const unitName = tapPopover.text.trim() || 'Dalichai Formation';
                                const maxElev =
                                  activeSection?.layers.reduce(
                                    (m, l) => Math.max(m, l.topElevation),
                                    10
                                  ) || 10;
                                addChronoUnit({
                                  id: `cu_${Date.now()}`,
                                  level: 'Formation',
                                  columnHeader: 'Rock Unit',
                                  nameEn: unitName,
                                  nameFa: unitName,
                                  bottomElevation: 0,
                                  topElevation: Number(maxElev.toFixed(2)),
                                  color: '#e2e8f0'
                                });
                                setTapPopover(null);
                              }}
                              className="col-span-2 px-2.5 py-1.5 bg-sky-600/25 hover:bg-sky-600 border border-sky-500/40 text-sky-300 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                            >
                              <Clock className="w-3.5 h-3.5" />
                              <span>
                                {isFa
                                  ? 'افزودن باکس دوره / سن / سازند'
                                  : 'Add Period / Age / Formation Box'}
                              </span>
                            </button>
                          </>
                        )}

                        {activeTab === 'biostrat' && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const sciName =
                                  tapPopover.text.trim() ||
                                  `Species ${(activeSection?.taxa.length || 0) + 1}`;
                                const maxElev =
                                  activeSection?.layers.reduce(
                                    (m, l) => Math.max(m, l.topElevation),
                                    10
                                  ) || 10;
                                addTaxon({
                                  id: `tax_${Date.now()}`,
                                  scientificName: sciName,
                                  group: 'foraminifera',
                                  ranges: [
                                    {
                                      fad: 0,
                                      lad: Number((maxElev * 0.5).toFixed(2)),
                                      lineStyle: 'solid',
                                      intermediateOccurrences: []
                                    }
                                  ],
                                  color: '#0f172a',
                                  lineStyle: 'solid',
                                  lineWidth: 1.8,
                                  isVisible: true
                                });
                                setTapPopover(null);
                              }}
                              className="px-2.5 py-1.5 bg-indigo-600/25 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-300 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                            >
                              <Bug className="w-3.5 h-3.5" />
                              <span>{isFa ? 'افزودن تاکسون جدید' : 'Add New Taxon'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const sciName =
                                  tapPopover.text.trim() ||
                                  `Collinear sp. ${(activeSection?.taxa.length || 0) + 1}`;
                                const lastTaxon =
                                  activeSection?.taxa[activeSection.taxa.length - 1];
                                const maxElev =
                                  activeSection?.layers.reduce(
                                    (m, l) => Math.max(m, l.topElevation),
                                    10
                                  ) || 10;
                                addTaxon({
                                  id: `tax_${Date.now()}`,
                                  scientificName: sciName,
                                  group: lastTaxon?.group || 'foraminifera',
                                  collinearWithTaxonId: lastTaxon?.id,
                                  connectToTaxonId: lastTaxon?.id,
                                  connectLineStyle: 'dotted',
                                  ranges: [
                                    {
                                      fad: Number((maxElev * 0.55).toFixed(2)),
                                      lad: Number((maxElev * 0.95).toFixed(2)),
                                      lineStyle: 'solid',
                                      intermediateOccurrences: []
                                    }
                                  ],
                                  color: '#0f172a',
                                  lineStyle: 'solid',
                                  lineWidth: 1.8,
                                  isVisible: true
                                });
                                setTapPopover(null);
                              }}
                              className="px-2.5 py-1.5 bg-amber-600/25 hover:bg-amber-600 border border-amber-500/40 text-amber-300 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>
                                {isFa ? '+ تاکسون هم‌راستا (نقطه‌چین)' : '+ Collinear Dotted Taxon'}
                              </span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            !referenceImage && (
              /* Clean Empty Canvas State when user deletes the chart/image from canvas */
              <div
                dir={isFa ? 'rtl' : 'ltr'}
                className="m-auto max-w-md w-full p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-emerald-400">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {isFa ? 'بوم ترسیم خالی است' : 'Canvas is Empty'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {isFa
                      ? 'تصویر/نمودار قبلی از روی بوم حذف شد. برای باز کردن یک صفحه سفید خام (بدون هیچ لایه‌ای)، روی «رسم ستون چینه‌شناسی جدید» بزنید.'
                      : 'The previous chart/image was removed from the canvas. Click "New Stratigraphic Column" to open a blank white sheet with no pre-existing layers.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    onClick={() => {
                      createNewProject(isFa ? 'ستون چینه‌شناسی جدید' : 'New Stratigraphic Column');
                      setCanvasSheetVisible(true);
                    }}
                    className="w-full sm:w-auto min-h-[40px] px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow"
                  >
                    <FilePlus className="w-4 h-4" />
                    <span>{isFa ? 'رسم ستون چینه‌شناسی جدید' : 'New Stratigraphic Column'}</span>
                  </button>

                  <button
                    onClick={() => imageInputRef.current?.click()}
                    className="w-full sm:w-auto min-h-[40px] px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4 text-sky-400" />
                    <span>{isFa ? 'بارگذاری تصویر روی بوم' : 'Upload Image to Canvas'}</span>
                  </button>

                  {canUndo && (
                    <button
                      onClick={undo}
                      className="w-full sm:w-auto min-h-[40px] px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{isFa ? 'بازگردانی نمودار قبلی' : 'Undo / Restore'}</span>
                    </button>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() =>
                      setReferenceImage({
                        url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_20261022_232158_411_b3caadf0.jpg`,
                        name: isFa ? 'تصویر مرجع ۱ (ستون دلیچای)' : 'Ref Image 1 (Dalichai Column)',
                        opacity: 1,
                        mode: 'side_by_side'
                      })
                    }
                    className="px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-lg text-[11px] text-slate-300 hover:text-white cursor-pointer"
                  >
                    {isFa ? 'نمایش عکس مرجع ۱ روی بوم' : 'Show Ref Image 1'}
                  </button>
                  <button
                    onClick={() =>
                      setReferenceImage({
                        url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_20261022_232202_549_f3dd9319.jpg`,
                        name: isFa ? 'تصویر مرجع ۲ (چارت فسیلی)' : 'Ref Image 2 (Biostrat Chart)',
                        opacity: 1,
                        mode: 'side_by_side'
                      })
                    }
                    className="px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-lg text-[11px] text-slate-300 hover:text-white cursor-pointer"
                  >
                    {isFa ? 'نمایش عکس مرجع ۲ روی بوم' : 'Show Ref Image 2'}
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Floating Geological Unit Converter Modal */}
      {showConverterModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in">
          <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto">
            <GeologicalUnitConverter
              isOpen={true}
              onClose={() => setShowConverterModal(false)}
              isFloating={true}
            />
          </div>
        </div>
      )}
    </div>
  );
};
