/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Scientific Data Import Service
 * Handles CSV, XLSX, and JSON parsing with field mapping & validation
 */

import * as XLSX from 'xlsx';
import { StratigraphicLayer, ContactType, GrainSizeClass } from '../types/stratigraphy';

export interface ColumnMapping {
  name: string;
  thickness: string;
  lithologyId?: string;
  grainSize?: string;
  bottomContact?: string;
  topContact?: string;
  color?: string;
  description?: string;
  sedStructures?: string;
}

export interface ParseResult {
  headers: string[];
  rows: Record<string, any>[];
  totalRows: number;
}

export interface ValidationIssue {
  row: number;
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export const importService = {
  /**
   * Parses CSV or TXT file into rows and headers
   */
  async parseCsvText(text: string): Promise<ParseResult> {
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length === 0) {
      return { headers: [], rows: [], totalRows: 0 };
    }

    // Detect delimiter: comma, semicolon, tab
    const firstLine = lines[0];
    const commaCount = (firstLine.match(/,/g) || []).length;
    const semiCount = (firstLine.match(/;/g) || []).length;
    const tabCount = (firstLine.match(/\t/g) || []).length;

    let delimiter = ',';
    if (semiCount > commaCount && semiCount > tabCount) delimiter = ';';
    else if (tabCount > commaCount && tabCount > semiCount) delimiter = '\t';

    const headers = splitLine(lines[0], delimiter);
    const rows: Record<string, any>[] = [];

    for (let i = 1; i < lines.length; i++) {
      const parts = splitLine(lines[i], delimiter);
      const row: Record<string, any> = {};
      headers.forEach((h, hIdx) => {
        row[h] = parts[hIdx] !== undefined ? parts[hIdx] : '';
      });
      rows.push(row);
    }

    return { headers, rows, totalRows: rows.length };
  },

  /**
   * Parses Excel (XLSX, XLS) file buffer
   */
  async parseExcelBuffer(buffer: ArrayBuffer): Promise<ParseResult> {
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    const jsonData = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet, { defval: '' });

    if (jsonData.length === 0) {
      return { headers: [], rows: [], totalRows: 0 };
    }

    const headers = Object.keys(jsonData[0]);
    return { headers, rows: jsonData, totalRows: jsonData.length };
  },

  /**
   * Validates mapped rows before importing
   */
  validateMappedData(
    rows: Record<string, any>[],
    mapping: ColumnMapping
  ): { valid: boolean; issues: ValidationIssue[]; validCount: number } {
    const issues: ValidationIssue[] = [];
    let validCount = 0;

    rows.forEach((row, idx) => {
      const rowNum = idx + 1;
      const thickRaw = row[mapping.thickness];
      const thickVal = parseFloat(thickRaw);

      if (thickRaw === undefined || thickRaw === '' || isNaN(thickVal)) {
        issues.push({
          row: rowNum,
          field: 'thickness',
          message: `Row ${rowNum}: Invalid or missing thickness value "${thickRaw}"`,
          severity: 'error'
        });
      } else if (thickVal <= 0) {
        issues.push({
          row: rowNum,
          field: 'thickness',
          message: `Row ${rowNum}: Geological bed thickness must be greater than 0 (got ${thickVal})`,
          severity: 'error'
        });
      } else {
        validCount++;
      }

      if (!row[mapping.name]) {
        issues.push({
          row: rowNum,
          field: 'name',
          message: `Row ${rowNum}: Layer name is empty, auto-assigning Bed ${rowNum}`,
          severity: 'warning'
        });
      }
    });

    const hasErrors = issues.some((i) => i.severity === 'error');
    return { valid: !hasErrors, issues, validCount };
  },

  /**
   * Transforms validated raw rows into StratigraphicLayer models
   */
  buildLayersFromRows(
    rows: Record<string, any>[],
    mapping: ColumnMapping
  ): StratigraphicLayer[] {
    let currentElev = 0;

    return rows.map((row, index) => {
      const thickKey = mapping.thickness;
      const thickRaw = thickKey ? row[thickKey] : '';
      const thickVal = Math.max(0.1, parseFloat(thickRaw) || 1.0);

      const nameKey = mapping.name;
      const nameVal = nameKey && row[nameKey] ? String(row[nameKey]).trim() : `Bed ${index + 1}`;

      const lithoKey = mapping.lithologyId;
      const lithoVal = lithoKey && row[lithoKey] ? String(row[lithoKey]).toLowerCase().trim() : 'limestone';
      const normalizedLitho = normalizeLithology(lithoVal);

      const bottom = currentElev;
      const top = currentElev + thickVal;
      currentElev = top;

      const botKey = mapping.bottomContact;
      const bottomContact: ContactType = (botKey && row[botKey] ? (row[botKey] as ContactType) : 'sharp');

      const topKey = mapping.topContact;
      const topContact: ContactType = (topKey && row[topKey] ? (row[topKey] as ContactType) : 'sharp');

      const grainKey = mapping.grainSize;
      const grainSizeVal = grainKey && row[grainKey] ? (row[grainKey] as GrainSizeClass) : undefined;

      const colorKey = mapping.color;
      const colorVal = colorKey && row[colorKey] ? String(row[colorKey]) : '#ffffff';

      const descKey = mapping.description;
      const descVal = descKey && row[descKey] ? String(row[descKey]).trim() : '';

      return {
        id: `layer_${Date.now()}_${index}`,
        order: index,
        name: nameVal,
        lithologyId: normalizedLitho,
        thickness: Number(thickVal.toFixed(2)),
        bottomElevation: Number(bottom.toFixed(2)),
        topElevation: Number(top.toFixed(2)),
        grainSize: grainSizeVal,
        weatheringProfile: 0.8,
        color: colorVal,
        bottomContact,
        topContact,
        description: descVal,
        sedStructures: []
      };
    });
  }
};

function splitLine(line: string, delimiter: string): string[] {
  // Simple CSV splitting supporting quoted strings
  const regex = new RegExp(`(?:^|${delimiter})(?:"([^"]*(?:""[^"]*)*)"|([^"${delimiter}]*))`, 'g');
  const result: string[] = [];
  let match;
  while ((match = regex.exec(line)) !== null) {
    let val = match[1] !== undefined ? match[1].replace(/""/g, '"') : match[2];
    result.push(val ? val.trim() : '');
  }
  return result;
}

function normalizeLithology(input: string): string {
  const s = input.toLowerCase();
  if (s.includes('lime') || s.includes('آهک')) return 'limestone';
  if (s.includes('marl') || s.includes('مارن')) return 'marl';
  if (s.includes('shale') || s.includes('شیل')) return 'shale';
  if (s.includes('sand') || s.includes('ماسه')) return 'sandstone';
  if (s.includes('silt') || s.includes('سیلت')) return 'siltstone';
  if (s.includes('dolo') || s.includes('دولو')) return 'dolostone';
  if (s.includes('conglo') || s.includes('کنگلو')) return 'conglomerate';
  if (s.includes('brecc') || s.includes('برش')) return 'breccia';
  if (s.includes('mud') || s.includes('گل')) return 'mudstone';
  if (s.includes('clay') || s.includes('رس')) return 'claystone';
  if (s.includes('gyp') || s.includes('halite') || s.includes('گچ') || s.includes('نمک')) return 'evaporites';
  if (s.includes('igne') || s.includes('آذرین')) return 'igneous';
  if (s.includes('meta') || s.includes('دگرگونی')) return 'metamorphic';
  return 'limestone';
}
