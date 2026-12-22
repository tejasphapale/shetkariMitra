import { fallbackMessage, knowledgeBase, welcomeMessage, type KnowledgeEntry } from '../data/farmingKnowledge';
import { crops } from '../data/crops';
import { schemes } from '../data/schemes';
import type { Lang } from '../i18n/translations';

export interface ChatResponse {
  text: string;
  followUps: string[];
  source: 'local' | 'remote' | 'fallback';
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[?.!,;:()"']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function scoreEntry(entry: KnowledgeEntry, q: string): number {
  let score = 0;
  for (const kw of entry.keywords) {
    if (q.includes(kw.toLowerCase())) score += kw.length > 4 ? 3 : 2;
  }
  return score;
}

function localAnswer(question: string, lang: Lang): ChatResponse {
  const q = norm(question);

  // Direct crop lookup
  const matchedCrop = crops.find((c) => {
    const names = [c.nameEn, c.nameMr];
    return names.some((n) => n && q.includes(norm(n)));
  });
  if (matchedCrop) {
    const c = matchedCrop;
    const text =
      lang === 'mr'
        ? `${c.nameMr} (${c.nameEn}) — ${c.season.map((s) => (s === 'kharif' ? 'खरीप' : s === 'rabi' ? 'रब्बी' : 'उन्हाळा')).join(', ')} पिक.\n\n*माती:* ${c.soilMr}\n*हवामान:* ${c.climateMr}\n*पेरणी:* ${c.sowingMr}\n*कापणी:* ${c.harvestMr}\n*सिंचाई:* ${c.irrigationMr}\n*बियाणे प्रमाण:* ${c.seedRatePerAcre ?? '—'} किग्रॅ/एकर\n*हंगामातील पाणी:* ${c.waterMmPerSeason ?? '—'} मिमी\n\n*टप्पे:* ${c.stages.map((x) => x.mr).join(' → ')}\n*आव्हाने:* ${c.challenges.map((x) => x.mr).join(', ')}\n\nअधिक सविस्तर माहितीसाठी Smart Crop Guide मधील ${c.nameMr} पान पहा.`
        : `${c.nameEn} (${c.nameMr}) — a ${c.season.join('/')} crop.\n\n*Soil:* ${c.soil}\n*Climate:* ${c.climate}\n*Sowing:* ${c.sowing}\n*Harvest:* ${c.harvest}\n*Irrigation:* ${c.irrigation}\n*Seed rate:* ${c.seedRatePerAcre ?? '—'} kg/acre\n*Season water:* ${c.waterMmPerSeason ?? '—'} mm\n\n*Stages:* ${c.stages.map((x) => x.en).join(' → ')}\n*Challenges:* ${c.challenges.map((x) => x.en).join(', ')}\n\nSee the full ${c.nameEn} page in the Smart Crop Guide for stage-wise care tips.`;
    return {
      text,
      followUps: ['How can I improve soil health?', 'What are the benefits of drip irrigation?', 'Tell me about government schemes for farmers.'],
      source: 'local',
    };
  }

  // Scheme lookup
  const schemeKeywords: Record<string, string[]> = {
    income: ['pm-kisan', 'kisan', 'income', 'रुपया', 'किस्त'],
    insurance: ['bima', 'pmfby', 'insurance', 'विमा'],
    credit: ['kcc', 'credit', 'loan', 'कर्ज'],
    soil: ['soil', 'माती', 'shc'],
    infrastructure: ['sinchayee', 'irrigation', 'पाणी', 'micro'],
  };
  const matchedScheme = schemes.find((s) => {
    const ql = q;
    const nameHit = ql.includes(norm(s.name)) || ql.includes(norm(s.name.toLowerCase().split(' ')[0]));
    const catHit = (schemeKeywords[s.category] ?? []).some((k) => ql.includes(k));
    return nameHit || catHit;
  });
  if (matchedScheme) {
    const s = matchedScheme;
    const text =
      lang === 'mr'
        ? `${s.name}\n\n*सर्व:* ${s.descriptionMr}\n*विभाग:* ${s.ministry}\n*सुविधा:* ${s.benefits.join('; ')}\n*पात्रता:* ${s.eligibility.join('; ')}\n*दस्तऐवज:* ${s.documents.join(', ')}\n\nOfficial: ${s.website}\n\nटीप: ही सामान्य माहिती आहे — अर्जापूर्वी official website वर तपशील तपासा.`
        : `${s.name}\n\n*Summary:* ${s.description}\n*Ministry:* ${s.ministry}\n*Benefits:* ${s.benefits.join('; ')}\n*Eligibility:* ${s.eligibility.join('; ')}\n*Documents:* ${s.documents.join(', ')}\n\nOfficial: ${s.website}\n\nNote: this is general information — always verify on the official website before applying.`;
    return {
      text,
      followUps: ['Which crops are suitable for the current season?', 'How should I prepare for the Rabi season?', 'How can I calculate seed requirements?'],
      source: 'local',
    };
  }

  // Knowledge base keyword matching
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;
  for (const entry of knowledgeBase) {
    const sc = scoreEntry(entry, q);
    if (sc > bestScore) {
      bestScore = sc;
      best = entry;
    }
  }
  if (best && bestScore >= 2) {
    return {
      text: lang === 'mr' ? best.answerMr : best.answerEn,
      followUps: (lang === 'mr'
        ? best.followUps?.map((f) => suggestedMr(f))
        : best.followUps) ?? [],
      source: 'local',
    };
  }

  return { text: fallbackMessage[lang], followUps: [], source: 'fallback' };
}

// Map English follow-up questions to Marathi equivalents when possible
function suggestedMr(en: string): string {
  const map: Record<string, string> = {
    'Tell me about tomato cultivation.': 'टोमॅटो शेतीबद्दल सांगा.',
    'What are the benefits of drip irrigation?': 'ड्रिप सिंचाईचे फायदे काय आहेत?',
    'How should I prepare for the Rabi season?': 'रब्बी हंगामासाठी तयारी कशी करावी?',
    'Which crops are suitable for the current season?': 'सध्याच्या हंगामासाठी कोणती पिके योग्य आहेत?',
    'How can I improve soil health?': 'मातीचा आरोग्य कसा सुधारावा?',
    'Tell me about government schemes for farmers.': 'शेतकऱ्यांसाठी सरकारी योजना सांगा.',
    'How can I calculate seed requirements?': 'बियाण्याची गरज कशी मोजावी?',
    'What are common crop diseases?': 'सामान्य पिकांचे रोग कोणते?',
  };
  return map[en] ?? en;
}

// Optional live AI integration. Configure via env vars on a backend you
// control; never put API keys in this frontend bundle.
//   VITE_AI_ENDPOINT  – URL of your backend chat endpoint (POST {message, lang})
//   The backend holds the real API key and proxies to the model provider.
async function remoteAnswer(question: string, lang: Lang): Promise<ChatResponse | null> {
  const endpoint = import.meta.env.VITE_AI_ENDPOINT as string | undefined;
  if (!endpoint) return null;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question, lang }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.reply ?? data?.message ?? data?.text;
    if (typeof text !== 'string' || !text.trim()) return null;
    return { text, followUps: [], source: 'remote' };
  } catch {
    return null;
  }
}

export async function getChatResponse(question: string, lang: Lang): Promise<ChatResponse> {
  const remote = await remoteAnswer(question, lang);
  if (remote) return remote;
  // Small artificial delay so the typing indicator feels natural
  await new Promise((r) => setTimeout(r, 500 + Math.random() * 500));
  return localAnswer(question, lang);
}

export function getWelcome(lang: Lang): string {
  return welcomeMessage[lang];
}

export function isRemoteConfigured(): boolean {
  return Boolean(import.meta.env.VITE_AI_ENDPOINT);
}
