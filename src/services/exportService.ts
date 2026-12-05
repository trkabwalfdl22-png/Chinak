/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Multi-Format Export Engine
 * Pure Vector SVG, Ultra Hi-Res PNG (up to 600 DPI), and Proportional/Multi-Page PDF
 */

import { jsPDF } from 'jspdf';
import { StratProject } from '../types/stratigraphy';
import { generateProjectSvgString, getPageDimensionsPx } from './svgRenderer';

function extractSvgDimensions(svgContent: string, fallback: { width: number; height: number }) {
  const wMatch = svgContent.match(/width="(\d+)"/);
  const hMatch = svgContent.match(/height="(\d+)"/);
  return {
    width: wMatch ? parseInt(wMatch[1], 10) : fallback.width,
    height: hMatch ? parseInt(hMatch[1], 10) : fallback.height
  };
}

export const exportService = {
  /**
   * Downloads pure editable vector SVG
   */
  downloadSvg(project: StratProject, filename?: string, language: 'fa' | 'en' = 'fa'): void {
    const svgContent = generateProjectSvgString(project, { isExport: true, language });
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `${sanitizeFileName(project.title || 'strati_chart')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Downloads high-resolution PNG using HTML5 Canvas rasterizer
   */
  async downloadPng(
    project: StratProject,
    options: { dpiScale?: number; transparent?: boolean; filename?: string; language?: 'fa' | 'en' } = {}
  ): Promise<void> {
    const scale = options.dpiScale || 3.125; // ~300 DPI default
    const svgContent = generateProjectSvgString(project, {
      isExport: true,
      language: options.language || 'fa'
    });
    const baseDims = getPageDimensionsPx(project.layout);
    const { width, height } = extractSvgDimensions(svgContent, baseDims);

    return new Promise((resolve, reject) => {
      const img = new Image();
      const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(width * scale);
          canvas.height = Math.round(height * scale);
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(url);
            reject(new Error('Canvas 2D context unavailable'));
            return;
          }

          if (!options.transparent) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }

          ctx.scale(scale, scale);
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob((pngBlob) => {
            if (!pngBlob) {
              URL.revokeObjectURL(url);
              reject(new Error('Failed to generate PNG blob'));
              return;
            }
            const pngUrl = URL.createObjectURL(pngBlob);
            const link = document.createElement('a');
            link.href = pngUrl;
            link.download =
              options.filename ||
              `${sanitizeFileName(project.title || 'strati_chart')}_${Math.round(scale * 96)}dpi.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(pngUrl);
            URL.revokeObjectURL(url);
            resolve();
          }, 'image/png');
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load SVG into image for PNG rendering'));
      };

      img.src = url;
    });
  },

  /**
   * Generates print-ready PDF using jsPDF (preserves exact aspect ratio & supports multi-page splitting)
   */
  async downloadPdf(
    project: StratProject,
    options: { filename?: string; language?: 'fa' | 'en'; multiPage?: boolean } = {}
  ): Promise<void> {
    const { layout } = project;
    const format = layout.paperSize === 'A3' ? 'a3' : 'a4';
    const orientation = layout.orientation === 'landscape' ? 'landscape' : 'portrait';

    const pdf = new jsPDF({
      orientation,
      unit: 'mm',
      format
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const svgContent = generateProjectSvgString(project, {
      isExport: true,
      language: options.language || 'fa'
    });
    const baseDims = getPageDimensionsPx(project.layout);
    const { width, height } = extractSvgDimensions(svgContent, baseDims);

    return new Promise((resolve, reject) => {
      const img = new Image();
      const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const scale = 3.0; // ~300 DPI print rasterization
          canvas.width = Math.round(width * scale);
          canvas.height = Math.round(height * scale);
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(url);
            reject(new Error('Canvas context not available'));
            return;
          }

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.scale(scale, scale);
          ctx.drawImage(img, 0, 0, width, height);

          const imgData = canvas.toDataURL('image/jpeg', 0.96);

          if (options.multiPage) {
            // Fit width to PDF page width, split vertically across multiple pages if taller
            const imgAspect = height / width;
            const renderedHeightMm = pdfWidth * imgAspect;
            let heightLeft = renderedHeightMm;
            let position = 0;

            pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, renderedHeightMm);
            heightLeft -= pdfHeight;

            while (heightLeft > 5) {
              position -= pdfHeight;
              pdf.addPage();
              pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, renderedHeightMm);
              heightLeft -= pdfHeight;
            }
          } else {
            // Proportional fit inside page without clipping or distortion
            const ratio = Math.min(pdfWidth / width, pdfHeight / height);
            const drawW = width * ratio;
            const drawH = height * ratio;
            const offsetX = (pdfWidth - drawW) / 2;
            const offsetY = (pdfHeight - drawH) / 2;
            pdf.addImage(imgData, 'JPEG', offsetX, offsetY, drawW, drawH);
          }

          pdf.save(options.filename || `${sanitizeFileName(project.title || 'strati_document')}.pdf`);
          URL.revokeObjectURL(url);
          resolve();
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Error creating image for PDF'));
      };

      img.src = url;
    });
  },

  /**
   * Downloads project as JSON backup file
   */
  downloadJson(project: StratProject, filename?: string): void {
    const content = JSON.stringify(project, null, 2);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `${sanitizeFileName(project.title || 'strati_project')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9_\-\u0600-\u06FF]/g, '_').toLowerCase();
}
