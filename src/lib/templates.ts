import { PackTemplate, SlotConfig } from './types';

export const DEFAULT_CHAOS_SLOTS: SlotConfig[] = [
  { id: '1', query: 'r=c c:w', count: 2, label: 'Common White' },
  { id: '2', query: 'r=c c:u', count: 2, label: 'Common Blue' },
  { id: '3', query: 'r=c c:b', count: 2, label: 'Common Black' },
  { id: '4', query: 'r=c c:r', count: 2, label: 'Common Red' },
  { id: '5', query: 'r=c c:g', count: 2, label: 'Common Green' },
  { id: '6', query: 'r=u', count: 2, label: 'Uncommon' },
  { id: '7', query: '(r=r OR r=m)', count: 1, label: 'Rare or Mythic' },
  { id: '8', query: 'f:commander', count: 1, label: 'Commander Format' },
  { id: '9', query: 't:legendary t:creature', count: 1, label: 'Legendary Creature' },
];

export const DEFAULT_TEMPLATES: PackTemplate[] = [
  {
    id: 'chaos-commander',
    name: 'Chaos Commander Pack',
    description: '15-card pack with balanced color distribution and legendary focus',
    slots: DEFAULT_CHAOS_SLOTS,
    createdAt: Date.now(),
  },
  {
    id: 'standard-booster',
    name: 'Standard Booster',
    description: 'Traditional draft booster format',
    slots: [
      { id: '1', query: 'r=c', count: 10, label: 'Commons' },
      { id: '2', query: 'r=u', count: 3, label: 'Uncommons' },
      { id: '3', query: '(r=r OR r=m)', count: 1, label: 'Rare/Mythic' },
      { id: '4', query: 't:basic t:land', count: 1, label: 'Basic Land' },
    ],
    createdAt: Date.now(),
  },
  {
    id: 'tribal-pack',
    name: 'Tribal Synergy Pack',
    description: 'Creature-focused pack for tribal decks',
    slots: [
      { id: '1', query: 'r=c t:creature', count: 8, label: 'Common Creatures' },
      { id: '2', query: 'r=u t:creature', count: 4, label: 'Uncommon Creatures' },
      { id: '3', query: 'r=r t:creature', count: 2, label: 'Rare Creatures' },
      { id: '4', query: 't:tribal', count: 1, label: 'Tribal Spell' },
    ],
    createdAt: Date.now(),
  },
  {
    id: 'spell-slinger',
    name: 'Spell Slinger Pack',
    description: 'Heavy on instants and sorceries',
    slots: [
      { id: '1', query: 'r=c (t:instant OR t:sorcery)', count: 7, label: 'Common Spells' },
      { id: '2', query: 'r=u (t:instant OR t:sorcery)', count: 4, label: 'Uncommon Spells' },
      { id: '3', query: 'r=r (t:instant OR t:sorcery)', count: 2, label: 'Rare Spells' },
      { id: '4', query: 't:creature', count: 2, label: 'Creatures' },
    ],
    createdAt: Date.now(),
  },
  {
    id: 'artifact-pack',
    name: 'Artifact Engineering Pack',
    description: 'Artifact-focused mechanical pack',
    slots: [
      { id: '1', query: 'r=c t:artifact', count: 6, label: 'Common Artifacts' },
      { id: '2', query: 'r=u t:artifact', count: 5, label: 'Uncommon Artifacts' },
      { id: '3', query: 'r=r t:artifact', count: 2, label: 'Rare Artifacts' },
      { id: '4', query: 'r=c t:creature t:artifact', count: 2, label: 'Artifact Creatures' },
    ],
    createdAt: Date.now(),
  },
];

export function generateRandomQuery(): string {
  const rarities = ['r=c', 'r=u', 'r=r', 'r=m'];
  const colors = ['c:w', 'c:u', 'c:b', 'c:r', 'c:g', 'c>=2'];
  const types = ['t:creature', 't:instant', 't:sorcery', 't:enchantment', 't:artifact', 't:planeswalker'];
  const formats = ['f:standard', 'f:modern', 'f:commander', 'f:legacy'];
  const keywords = ['o:flying', 'o:trample', 'o:haste', 'o:vigilance', 'o:deathtouch'];
  
  const parts: string[] = [];
  
  if (Math.random() > 0.3) {
    parts.push(rarities[Math.floor(Math.random() * rarities.length)]);
  }
  
  if (Math.random() > 0.4) {
    parts.push(colors[Math.floor(Math.random() * colors.length)]);
  }
  
  if (Math.random() > 0.5) {
    parts.push(types[Math.floor(Math.random() * types.length)]);
  }
  
  if (Math.random() > 0.7) {
    parts.push(formats[Math.floor(Math.random() * formats.length)]);
  }
  
  if (Math.random() > 0.8) {
    parts.push(keywords[Math.floor(Math.random() * keywords.length)]);
  }
  
  return parts.join(' ') || 'r=c';
}

export function generateRandomSlot(): SlotConfig {
  const count = Math.floor(Math.random() * 4) + 1;
  const query = generateRandomQuery();
  
  return {
    id: Date.now().toString(),
    query,
    count,
    label: `Random Slot (${count}x)`,
  };
}

export function getQueryHelp(): Record<string, string> {
  return {
    'Rarity': 'r:common, r:uncommon, r:rare, r:mythic (or r=c, r=u, r=r, r=m)',
    'Color': 'c:w (white), c:u (blue), c:b (black), c:r (red), c:g (green), c>=2 (multicolor)',
    'Type': 't:creature, t:instant, t:sorcery, t:enchantment, t:artifact, t:planeswalker, t:land',
    'Format': 'f:standard, f:modern, f:commander, f:legacy, f:vintage, f:pauper',
    'Set': 'set:znr, set:m21, set:war',
    'Keywords': 'o:flying, o:trample, o:haste (searches oracle text)',
    'CMC': 'cmc=3, cmc>=4, cmc<=2',
    'Power/Toughness': 'pow>=5, tou<=2',
    'Legendary': 't:legendary',
    'Operators': 'AND, OR, NOT, ( ) for grouping',
  };
}
