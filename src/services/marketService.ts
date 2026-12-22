import { marketCrops } from '../data/demoMarketData';
import type { MarketCrop } from '../types';

// Market service layer.
//
// The app ships with clearly-labelled DEMO data so it works offline.
// To integrate real prices later, implement fetchLivePrices() against an
// official source such as AGMARKNET (https://agmarknet.gov.in) or the eNAM
// marketplace APIs, returning the same MarketCrop[] shape. The UI already
// marks non-live data with a DEMO badge.

export function getMarketCrops(): MarketCrop[] {
  return marketCrops;
}

export function getMarkets(): string[] {
  const names = new Set<string>();
  marketCrops.forEach((c) => c.markets.forEach((m) => names.add(m.name)));
  return [...names];
}

export function getCropById(id: string): MarketCrop | undefined {
  return marketCrops.find((c) => c.id === id);
}

export function getTrend(cropId: string, marketName?: string): number[] {
  const crop = getCropById(cropId);
  if (!crop) return [];
  return crop.trend;
}
