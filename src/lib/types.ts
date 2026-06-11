export interface SlotConfig {
  id: string;
  query: string;
  count: number;
  label?: string;
}

export interface PackTemplate {
  id: string;
  name: string;
  description: string;
  slots: SlotConfig[];
  createdAt: number;
}

export interface ScryfallCard {
  id: string;
  name: string;
  type_line: string;
  oracle_text?: string;
  mana_cost?: string;
  cmc?: number;
  rarity: string;
  set_name: string;
  set?: string;
  image_uris?: {
    small?: string;
    normal?: string;
    large?: string;
    png?: string;
  };
  card_faces?: Array<{
    name: string;
    type_line: string;
    oracle_text?: string;
    mana_cost?: string;
    image_uris?: {
      small?: string;
      normal?: string;
      large?: string;
    };
  }>;
}

export interface GeneratedPack {
  id: string;
  templateName: string;
  cards: ScryfallCard[];
  queries: string[];
  generatedAt: number;
}

export interface MinigameCard {
  players: string;
  slots: SlotConfig[];
  gameplay: string;
  winCondition: string;
  theme: string;
}

export interface AIGenerationRequest {
  type: 'story' | 'minigame' | 'image' | 'improvement';
  additionalParams?: Record<string, unknown>;
}
