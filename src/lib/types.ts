export interface SlotConfig {
}
  query: string;
  count: number;
  label?: string;
}

export interface PackTemplate {
  id: string;
  type_line: st
  mana_cost?: string;
  rarity: string;
  set?: string;
 

  };
    name: str
    oracle_text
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
  name: string;
      small?: string;
  slots: SlotConfig[];
      large?: string;
  winCondition: str
    };

}

export interface GeneratedPack {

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


export interface AIGenerationRequest {
  type: 'story' | 'minigame' | 'image' | 'improvement';

  additionalParams?: Record<string, unknown>;

