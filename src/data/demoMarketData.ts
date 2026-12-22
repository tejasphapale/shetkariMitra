// DEMO DATA — Sample market prices for demonstration only.
// In production, replace with verified sources such as AGMARKNET / eNAM APIs.
import type { MarketCrop } from '../types';

export const marketCrops: MarketCrop[] = [
  {
    id: 'tomato', nameEn: 'Tomato', nameMr: 'टोमॅटो', unit: 'kg',
    markets: [
      { name: 'Sangamner Mandi', min: 12, max: 28, modal: 18 },
      { name: 'Akole Mandi', min: 11, max: 26, modal: 17 },
      { name: 'Nashik Lasalgaon', min: 10, max: 24, modal: 16 },
    ],
    trend: [18, 19, 17, 20, 22, 21, 18],
  },
  {
    id: 'onion', nameEn: 'Onion', nameMr: 'कांदा', unit: 'kg',
    markets: [
      { name: 'Sangamner Mandi', min: 18, max: 32, modal: 24 },
      { name: 'Akole Mandi', min: 17, max: 30, modal: 23 },
      { name: 'Nashik Lasalgaon', min: 15, max: 28, modal: 21 },
    ],
    trend: [24, 25, 23, 26, 25, 24, 24],
  },
  {
    id: 'wheat', nameEn: 'Wheat', nameMr: 'गहू', unit: 'quintal',
    markets: [
      { name: 'Sangamner Mandi', min: 2150, max: 2350, modal: 2250 },
      { name: 'Akole Mandi', min: 2100, max: 2300, modal: 2200 },
      { name: 'Nashik Lasalgaon', min: 2200, max: 2400, modal: 2300 },
    ],
    trend: [2250, 2270, 2240, 2260, 2280, 2250, 2250],
  },
  {
    id: 'soybean', nameEn: 'Soybean', nameMr: 'सोयाबीन', unit: 'quintal',
    markets: [
      { name: 'Sangamner Mandi', min: 4200, max: 4600, modal: 4400 },
      { name: 'Akole Mandi', min: 4100, max: 4500, modal: 4350 },
      { name: 'Nashik Lasalgaon', min: 4300, max: 4700, modal: 4500 },
    ],
    trend: [4400, 4450, 4380, 4500, 4420, 4410, 4400],
  },
  {
    id: 'gram', nameEn: 'Gram (Chana)', nameMr: 'हरभरा', unit: 'quintal',
    markets: [
      { name: 'Sangamner Mandi', min: 5200, max: 5600, modal: 5400 },
      { name: 'Akole Mandi', min: 5100, max: 5500, modal: 5300 },
      { name: 'Nashik Lasalgaon', min: 5300, max: 5700, modal: 5500 },
    ],
    trend: [5400, 5450, 5380, 5500, 5420, 5410, 5400],
  },
  {
    id: 'bajra', nameEn: 'Bajra (Pearl Millet)', nameMr: 'बाजरी', unit: 'quintal',
    markets: [
      { name: 'Sangamner Mandi', min: 2400, max: 2700, modal: 2550 },
      { name: 'Akole Mandi', min: 2350, max: 2650, modal: 2500 },
      { name: 'Nashik Lasalgaon', min: 2450, max: 2750, modal: 2600 },
    ],
    trend: [2550, 2580, 2520, 2600, 2560, 2540, 2550],
  },
];
