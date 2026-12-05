/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * BACKUP OF ORIGINAL 10 SEDIMENTARY STRUCTURES BEFORE EXPANSION
 */

import { SedimentaryStructure } from '../types/stratigraphy';

export const ORIGINAL_SEDIMENTARY_STRUCTURES_BACKUP: SedimentaryStructure[] = [
  {
    id: 'planar_cross_bedding',
    name: 'Planar Cross-Bedding',
    nameFa: 'تطابق متقاطع مسطح',
    category: 'physical',
    svgPath: 'M 2,12 L 14,2 M 6,14 L 18,4 M 10,16 L 22,6'
  },
  {
    id: 'trough_cross_bedding',
    name: 'Trough Cross-Bedding',
    nameFa: 'تطابق متقاطع ناودانی',
    category: 'physical',
    svgPath: 'M 2,6 Q 10,14 18,6 M 6,10 Q 14,18 22,10'
  },
  {
    id: 'hummocky_cross_strat',
    name: 'Hummocky Cross-Stratification (HCS)',
    nameFa: 'لایه‌بندی متقاطع هاموکی',
    category: 'physical',
    svgPath: 'M 2,12 Q 8,4 14,12 Q 20,20 26,12'
  },
  {
    id: 'ripple_marks',
    name: 'Ripple Marks',
    nameFa: 'ریپل‌مارک (آثار امواج)',
    category: 'physical',
    svgPath: 'M 2,8 Q 5,4 8,8 Q 11,12 14,8 Q 17,4 20,8'
  },
  {
    id: 'graded_bedding',
    name: 'Graded Bedding',
    nameFa: 'لایه‌بندی تدریجی',
    category: 'physical',
    svgPath: 'M 4,4 A 3,3 0 1,1 4,4.1 M 12,4 A 3,3 0 1,1 12,4.1 M 4,12 A 1.5,1.5 0 1,1 4,12.1 M 12,12 A 1.5,1.5 0 1,1 12,12.1'
  },
  {
    id: 'mudcracks',
    name: 'Desiccation Mudcracks',
    nameFa: 'ترک‌های گلی',
    category: 'physical',
    svgPath: 'M 8,2 L 8,14 L 3,18 M 8,14 L 13,18 M 8,8 L 14,6'
  },
  {
    id: 'bioturbation_burrows',
    name: 'Bioturbation / Burrows',
    nameFa: 'زیست‌آشفتگی / لوله‌های زیستی',
    category: 'biogenic',
    svgPath: 'M 6,3 C 3,7 9,11 6,15 M 14,5 C 17,9 11,13 14,17 M 10,9 L 10,13'
  },
  {
    id: 'nodules_concretions',
    name: 'Chert / Pyrite Nodules',
    nameFa: 'ندول‌ها و کنکرسیون‌ها',
    category: 'chemical',
    svgPath: 'M 5,9 A 5,3 0 1,0 15,9 A 5,3 0 1,0 5,9'
  },
  {
    id: 'stylolites',
    name: 'Stylolites',
    nameFa: 'استیلولیت (انحلال فشاری)',
    category: 'chemical',
    svgPath: 'M 2,10 L 5,6 L 8,12 L 11,7 L 14,13 L 17,8 L 20,10'
  },
  {
    id: 'fossil_shells',
    name: 'Fossil Shells / Bioclasts',
    nameFa: 'صدف‌ها و خرده‌های فسیلی',
    category: 'biogenic',
    svgPath: 'M 4,12 Q 10,4 16,12 Q 10,8 4,12'
  }
];
