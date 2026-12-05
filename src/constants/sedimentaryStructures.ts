/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Sedimentary Structures & Bedding Symbols
 */

import { SedimentaryStructure } from '../types/stratigraphy';

export const SEDIMENTARY_STRUCTURES: SedimentaryStructure[] = [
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
  },
  // ============================================================================
  // بخش دهم: بافت‌ها، اندازه‌دانه‌ها و ساختارهای تکمیلی ستون چینه‌شناسی (۱۵ مورد جدید)
  // ============================================================================
  {
    id: 'poorly_sorted',
    name: 'Poorly Sorted',
    nameFa: 'جورشدگی ضعیف',
    category: 'textural',
    description: 'Wide range of mixed grain sizes (poor sorting)',
    descriptionFa: 'مخلوطی از اندازه‌دانه‌های بسیار متفاوت در متن لایه',
    svgPath: 'M 2,10 A 4,4 0 1,0 10,10 A 4,4 0 1,0 2,10 M 14,6 A 1.2,1.2 0 1,0 16.4,6 M 15,14 A 2.2,2.2 0 1,0 19.4,14'
  },
  {
    id: 'well_sorted',
    name: 'Well Sorted',
    nameFa: 'جورشدگی خوب',
    category: 'textural',
    description: 'Uniform equal-sized grains (high textural maturity)',
    descriptionFa: 'دانه‌های هم‌اندازه و یکنواخت با بلوغ بافتی بالا',
    svgPath: 'M 3,6 A 2,2 0 1,0 7,6 A 2,2 0 1,0 3,6 M 11,6 A 2,2 0 1,0 15,6 A 2,2 0 1,0 11,6 M 7,13 A 2,2 0 1,0 11,13 A 2,2 0 1,0 7,13 M 15,13 A 2,2 0 1,0 19,13 A 2,2 0 1,0 15,13'
  },
  {
    id: 'rounded_clasts',
    name: 'Rounded Clasts',
    nameFa: 'قطعات گردشده',
    category: 'textural',
    description: 'Smooth rounded pebble/clast outlines',
    descriptionFa: 'قطعات آواری با گوشه‌های کاملاً ساییده‌شده و گرد',
    svgPath: 'M 3,10 A 4,3 0 1,0 11,10 A 4,3 0 1,0 3,10 M 13,10 A 3.5,2.8 0 1,0 20,10 A 3.5,2.8 0 1,0 13,10'
  },
  {
    id: 'angular_clasts',
    name: 'Angular Clasts',
    nameFa: 'قطعات زاویه‌دار',
    category: 'textural',
    description: 'Sharp-cornered breccia/angular clast outlines',
    descriptionFa: 'قطعات آواری با لبه‌ها و گوشه‌های تیز و فرسایش‌نیافته',
    svgPath: 'M 2,14 L 6,4 L 11,12 Z M 13,15 L 16,5 L 22,9 L 19,16 Z'
  },
  {
    id: 'normal_grading',
    name: 'Normal Grading',
    nameFa: 'دانه‌بندی عادی',
    category: 'physical',
    description: 'Fining-upward grain size progression within a bed',
    descriptionFa: 'کاهش تدریجی اندازه دانه‌ها از قاعده به سمت بالای لایه',
    svgPath: 'M 3,15 A 2.8,2.8 0 1,0 8.6,15 M 12,15 A 2.8,2.8 0 1,0 17.6,15 M 5,9 A 1.8,1.8 0 1,0 8.6,9 M 13,9 A 1.8,1.8 0 1,0 16.6,9 M 6,4 A 0.9,0.9 0 1,0 7.8,4 M 14,4 A 0.9,0.9 0 1,0 15.8,4'
  },
  {
    id: 'reverse_grading',
    name: 'Reverse Grading',
    nameFa: 'دانه‌بندی معکوس',
    category: 'physical',
    description: 'Coarsening-upward grain size progression within a bed',
    descriptionFa: 'افزایش تدریجی اندازه دانه‌ها از قاعده به سمت بالای لایه',
    svgPath: 'M 3,5 A 2.8,2.8 0 1,0 8.6,5 M 12,5 A 2.8,2.8 0 1,0 17.6,5 M 5,11 A 1.8,1.8 0 1,0 8.6,11 M 13,11 A 1.8,1.8 0 1,0 16.6,11 M 6,16 A 0.9,0.9 0 1,0 7.8,16 M 14,16 A 0.9,0.9 0 1,0 15.8,16'
  },
  {
    id: 'parallel_lamination',
    name: 'Parallel Lamination',
    nameFa: 'لامیناسیون موازی',
    category: 'physical',
    description: 'Even horizontal planar laminae (<1 cm)',
    descriptionFa: 'لایه‌های بسیار نازک و کاملاً موازی افقی',
    svgPath: 'M 2,4 L 20,4 M 2,8 L 20,8 M 2,12 L 20,12 M 2,16 L 20,16'
  },
  {
    id: 'cross_lamination',
    name: 'Cross-Lamination',
    nameFa: 'لامیناسیون مورب',
    category: 'physical',
    description: 'Small-scale ripple cross-lamination (<5 cm sets)',
    descriptionFa: 'لامیناسیون مورب مقیاس‌کوچک (مربوط به مهاجرت ریپل‌ها)',
    svgPath: 'M 2,9 L 20,9 M 4,9 Q 8,7 11,4 M 10,9 Q 14,7 17,4 M 2,16 L 20,16 M 5,16 Q 9,14 12,11 M 12,16 Q 16,14 19,11'
  },
  {
    id: 'cross_bedding',
    name: 'Cross-Bedding',
    nameFa: 'طبقه‌بندی مورب',
    category: 'physical',
    description: 'Medium to large-scale inclined foreset bedding',
    descriptionFa: 'طبقه‌بندی مورب در مقیاس لایه',
    svgPath: 'M 2,3 L 20,3 M 2,17 L 20,17 M 4,17 Q 10,12 14,3 M 9,17 Q 15,12 19,3'
  },
  {
    id: 'massive_bedding',
    name: 'Massive Bedding',
    nameFa: 'لایه‌بندی توده‌ای',
    category: 'physical',
    description: 'Structureless homogeneous massive bed (M)',
    descriptionFa: 'لایه توده‌ای، همگن و فاقد ساختار لایه‌بندی داخلی',
    svgPath: 'M 3,4 L 19,4 L 19,16 L 3,16 Z M 8,13 L 8,7 L 11,11 L 14,7 L 14,13'
  },
  {
    id: 'thin_bedding',
    name: 'Thin Bedding',
    nameFa: 'لایه‌بندی نازک',
    category: 'physical',
    description: 'Closely spaced thin bedding planes (1–10 cm)',
    descriptionFa: 'لایه‌بندی نازک با سطوح طبقه‌بندی نزدیک به هم',
    svgPath: 'M 2,5 L 20,5 M 2,10 L 20,10 M 2,15 L 20,15'
  },
  {
    id: 'thick_bedding',
    name: 'Thick Bedding',
    nameFa: 'لایه‌بندی ضخیم',
    category: 'physical',
    description: 'Widely spaced thick bedding planes (>30–100 cm)',
    descriptionFa: 'لایه‌بندی ضخیم با سطوح طبقه‌بندی با فاصله زیاد',
    svgPath: 'M 2,3 L 20,3 M 2,17 L 20,17 M 11,4 L 11,16 M 8,6 L 11,3 L 14,6 M 8,14 L 11,17 L 14,14'
  },
  {
    id: 'fractured',
    name: 'Fractured',
    nameFa: 'شکسته‌دار',
    category: 'physical',
    description: 'Open tectonic fractures and joints cross-cutting the bed',
    descriptionFa: 'دارای درزه‌ها و شکستگی‌های تکتونیکی متقاطع',
    svgPath: 'M 4,2 L 10,18 M 14,2 L 8,16 M 18,4 L 13,18'
  },
  {
    id: 'veined',
    name: 'Veined',
    nameFa: 'رگه‌دار',
    category: 'chemical',
    description: 'Mineral-filled (calcite/quartz) veins and veinlets',
    descriptionFa: 'دارای رگه‌ها و رگچه‌های پرشده از کلسیت یا کوارتز',
    svgPath: 'M 3,16 L 9,10 L 7,6 L 14,2 M 5,17 L 11,11 L 9,7 L 16,3 M 13,17 L 19,8'
  },
  {
    id: 'bedded_chert_texture',
    name: 'Bedded Chert Texture',
    nameFa: 'بافت چرت لایه‌ای',
    category: 'chemical',
    description: 'Ribbon-like continuous bedded chert bands',
    descriptionFa: 'بافت لایه‌ای و نواری چرت در درون واحد سنگی',
    svgPath: 'M 2,6 L 20,6 M 5,6 L 8,2 L 11,6 M 13,6 L 16,2 L 19,6 M 2,15 L 20,15 M 6,15 L 9,11 L 12,15'
  }
];

