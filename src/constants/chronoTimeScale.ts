/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Chronostratigraphic reference units with standard IUGS color palette
 */

export interface StandardTimeScaleEntry {
  eon: string;
  era: string;
  period: string;
  epoch: string;
  stage: string;
  baseMa: number;
  topMa: number;
  color: string;
}

export const STANDARD_CHRONO_PRESETS = [
  // Cenozoic
  { name: 'Quaternary', level: 'Period', color: '#f9f97f', nameFa: 'کواترنری' },
  { name: 'Neogene', level: 'Period', color: '#ffe619', nameFa: 'نئوژن' },
  { name: 'Paleogene', level: 'Period', color: '#fd9a52', nameFa: 'پالئوژن' },
  { name: 'Holocene', level: 'Epoch', color: '#fef2e0', nameFa: 'هولوسن' },
  { name: 'Pleistocene', level: 'Epoch', color: '#fff2ae', nameFa: 'پلیستوسن' },
  { name: 'Pliocene', level: 'Epoch', color: '#ffff99', nameFa: 'پلیوسن' },
  { name: 'Miocene', level: 'Epoch', color: '#ffff00', nameFa: 'میوسن' },
  { name: 'Oligocene', level: 'Epoch', color: '#fdbe85', nameFa: 'الیگوسن' },
  { name: 'Eocene', level: 'Epoch', color: '#fca05d', nameFa: 'ائوسن' },
  { name: 'Paleocene', level: 'Epoch', color: '#fda76a', nameFa: 'پالئوسن' },

  // Mesozoic
  { name: 'Cretaceous', level: 'Period', color: '#7fc64e', nameFa: 'کرتاسه' },
  { name: 'Upper Cretaceous', level: 'Epoch', color: '#a6d84f', nameFa: 'کرتاسه پسین' },
  { name: 'Lower Cretaceous', level: 'Epoch', color: '#8cc24a', nameFa: 'کرتاسه پیشین' },
  { name: 'Maastrichtian', level: 'Stage', color: '#bce179', nameFa: 'ماستریختین' },
  { name: 'Campanian', level: 'Stage', color: '#c4e48b', nameFa: 'کامپانین' },
  { name: 'Santonian', level: 'Stage', color: '#cbe79c', nameFa: 'سانتونین' },
  { name: 'Coniacian', level: 'Stage', color: '#d3eaae', nameFa: 'کنیاسین' },
  { name: 'Turonian', level: 'Stage', color: '#daedbf', nameFa: 'تورونین' },
  { name: 'Cenomanian', level: 'Stage', color: '#e2f0d0', nameFa: 'سنومانین' },
  { name: 'Albian', level: 'Stage', color: '#a6d875', nameFa: 'آلبین' },
  { name: 'Aptian', level: 'Stage', color: '#b3de89', nameFa: 'آپتین' },
  { name: 'Barremian', level: 'Stage', color: '#bfe39c', nameFa: 'بارمین' },
  { name: 'Hauterivian', level: 'Stage', color: '#cbe9b0', nameFa: 'هاتریوین' },
  { name: 'Valanginian', level: 'Stage', color: '#d7eec3', nameFa: 'والانجینین' },
  { name: 'Berriasian', level: 'Stage', color: '#e4f4d7', nameFa: 'بریاسین' },

  { name: 'Jurassic', level: 'Period', color: '#34b2c9', nameFa: 'ژوراسیک' },
  { name: 'Upper Jurassic', level: 'Epoch', color: '#b8d9eb', nameFa: 'ژوراسیک پسین' },
  { name: 'Middle Jurassic', level: 'Epoch', color: '#80cfd8', nameFa: 'ژوراسیک میانی' },
  { name: 'Lower Jurassic', level: 'Epoch', color: '#42bdd6', nameFa: 'ژوراسیک پیشین' },
  { name: 'Tithonian', level: 'Stage', color: '#d0e5f2', nameFa: 'تیتونین' },
  { name: 'Kimmeridgian', level: 'Stage', color: '#c5def0', nameFa: 'کیمریجین' },
  { name: 'Oxfordian', level: 'Stage', color: '#b5d7ee', nameFa: 'آکسفوردین' },

  { name: 'Triassic', level: 'Period', color: '#812b92', nameFa: 'تریاس' },
  { name: 'Upper Triassic', level: 'Epoch', color: '#bd8cc3', nameFa: 'تریاس پسین' },
  { name: 'Middle Triassic', level: 'Epoch', color: '#a15ba3', nameFa: 'تریاس میانی' },
  { name: 'Lower Triassic', level: 'Epoch', color: '#88378d', nameFa: 'تریاس پیشین' },

  // Paleozoic
  { name: 'Permian', level: 'Period', color: '#f04028', nameFa: 'پرمین' },
  { name: 'Carboniferous', level: 'Period', color: '#67a599', nameFa: 'کربونیفر' },
  { name: 'Devonian', level: 'Period', color: '#cb8c37', nameFa: 'دونین' },
  { name: 'Silurian', level: 'Period', color: '#b3e1b6', nameFa: 'سیلورین' },
  { name: 'Ordovician', level: 'Period', color: '#009270', nameFa: 'اردویسین' },
  { name: 'Cambrian', level: 'Period', color: '#7fa056', nameFa: 'کامبرین' },
];
