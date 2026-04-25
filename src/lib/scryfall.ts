import { ScryfallCard } from './types';

const SCRYFALL_BASE = 'https://api.scryfall.com';
const MIN_DELAY = 100;
const MAX_RETRY = 3;

let nextRequestTime = 0;

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function throttledRequest<T>(url: string, attempt = 1): Promise<T> {
  const now = Date.now();
  const delay = Math.max(0, nextRequestTime - now);
  
  if (delay > 0) {
    await sleep(delay);
  }
  
  nextRequestTime = Date.now() + MIN_DELAY;
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'MTG-Chaos-Generator/1.0',
        'Accept': 'application/json',
      },
    });
    
    if (response.status === 429 && attempt < MAX_RETRY) {
      const backoff = 1500 * attempt;
      await sleep(backoff);
      return throttledRequest<T>(url, attempt + 1);
    }
    
    if (response.status >= 500 && response.status <= 599 && attempt < MAX_RETRY) {
      const backoff = 750 * attempt;
      await sleep(backoff);
      return throttledRequest<T>(url, attempt + 1);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    if (attempt < MAX_RETRY) {
      await sleep(600);
      return throttledRequest<T>(url, attempt + 1);
    }
    throw error;
  }
}

export async function fetchRandomCard(query: string): Promise<ScryfallCard> {
  const encodedQuery = encodeURIComponent(query);
  const url = `${SCRYFALL_BASE}/cards/random?q=${encodedQuery}`;
  return throttledRequest<ScryfallCard>(url);
}

export async function fetchCardsByQuery(query: string, limit = 10): Promise<ScryfallCard[]> {
  const encodedQuery = encodeURIComponent(query);
  const url = `${SCRYFALL_BASE}/cards/search?q=${encodedQuery}&limit=${limit}`;
  
  interface SearchResult {
    data: ScryfallCard[];
  }
  
  const result = await throttledRequest<SearchResult>(url);
  return result.data || [];
}

export function getCardImageUrl(card: ScryfallCard): string | null {
  if (card.image_uris) {
    return card.image_uris.normal || card.image_uris.small || card.image_uris.large || null;
  }
  
  if (card.card_faces && card.card_faces[0]?.image_uris) {
    const face = card.card_faces[0].image_uris;
    return face.normal || face.small || face.large || null;
  }
  
  return null;
}

export function getCardName(card: ScryfallCard): string {
  if (card.card_faces && card.card_faces[0]) {
    return card.card_faces[0].name || card.name;
  }
  return card.name;
}

export function getCardText(card: ScryfallCard): string {
  if (card.card_faces && !card.oracle_text) {
    return card.card_faces
      .map(face => `${face.name}\n${face.oracle_text || ''}`)
      .join('\n\n---\n\n');
  }
  return card.oracle_text || '';
}

export function getRarityColor(rarity: string): string {
  const rarityMap: Record<string, string> = {
    common: 'text-gray-400',
    uncommon: 'text-gray-300',
    rare: 'text-yellow-400',
    mythic: 'text-orange-500',
  };
  return rarityMap[rarity.toLowerCase()] || 'text-gray-400';
}

export function validateScryfallQuery(query: string): { valid: boolean; message?: string } {
  if (!query || query.trim().length === 0) {
    return { valid: false, message: 'Query cannot be empty' };
  }
  
  if (query.length > 500) {
    return { valid: false, message: 'Query too long (max 500 characters)' };
  }
  
  const balancedParens = (query.match(/\(/g) || []).length === (query.match(/\)/g) || []).length;
  if (!balancedParens) {
    return { valid: false, message: 'Unbalanced parentheses' };
  }
  
  return { valid: true };
}
