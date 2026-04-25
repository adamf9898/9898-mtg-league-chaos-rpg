export interface GameFormat {
  id: string;
  name: string;
  description: string;
  rules: string[];
  phases?: string[];
  specialMechanics?: string[];
}

export const GAME_FORMATS: Record<string, GameFormat> = {
  'chaos-commander': {
    id: 'chaos-commander',
    name: '9898-MTG-Chaos-RPG',
    description: 'Custom Commander format with Chaos Phase and AI-generated emblems',
    phases: [
      'beginStartGamePhase',
      'turnPhase',
      'uptapPhase',
      'chaosPhase',
      'upkeepPhase',
      'mtgObjectEmblemPhase',
      'drawPhase',
      'mainPhase',
      'combatPhase',
      'attackPhase',
      'blockPhase',
      'damagePhase',
      'secondMainPhase',
      'cleanupPhase',
      'endPhase',
    ],
    rules: [
      'All players start at the beginStartGamePhase',
      'Before deciding who will be the active player, each player chooses one from three beginStartGame emblems',
      'Each player starts with a mtgObjectEmblem that changes each turn',
      'At the beginning of each player\'s upkeep, exile all other 9898-MTG-Object-Emblems, then create a new one with AI-generated effects',
      'Before the upkeep phase, there is a chaos phase where the active player receives a chaos effect',
      'The active player begins the turnPhase and follows the structured order until the end phase',
      'Magic the Gathering is played free for all',
    ],
    specialMechanics: [
      'mtgObjectEmblem: AI-generated emblem with random MTG effect',
      'Chaos Phase: Active player receives random chaos effect',
      'BeginStartGame Emblems: Choose 1 of 3 starting emblems',
    ],
  },
  'chaos-draft': {
    id: 'chaos-draft',
    name: 'Chaos scryfallRegEx Draft',
    description: 'Draft format using Scryfall Regular Expressions for custom booster packs',
    rules: [
      'Each player writes three prompts using Scryfall Syntax to search for chaos-themed cards',
      'Each prompt returns 20 random results',
      'Players choose 3 prompts from all submitted inputs',
      'All players agree on either booster drafting or sealed drafting',
      'First four prompts are automatically included: random 15, legendary creatures 15, standard 15, historic 15',
      'After player submissions, ten AI-generated prompts are added',
      'All prompts are inserted into a special bag where copies are drawn (originals remain)',
      'Each player randomly receives 9 prompts total',
      'Players take turns revealing one prompt and generating their booster pack',
      'Construct singleton deck of exactly 60 or 100 cards including commander',
      'Players can only use cards matching their commander\'s color identity',
      'Basic lands are free and unlimited',
    ],
  },
  'booster-draft': {
    id: 'booster-draft',
    name: 'Booster Draft',
    description: 'Traditional booster draft with Chaos Commander packs',
    rules: [
      'Each player gets 6 booster packs',
      'Open one pack, draft two cards, pass remaining cards to next player',
      'Repeat until all cards are drafted from all packs',
      'Construct deck using exactly 60 or 100 cards',
      'Include a legendary creature as commander',
      'Add any amount of basic lands (freely distributed)',
      'Basic lands: Plains, Island, Swamp, Mountain, Forest, Waste',
    ],
  },
  'sealed-draft': {
    id: 'sealed-draft',
    name: 'Sealed Draft',
    description: 'Sealed format with all packs opened simultaneously',
    rules: [
      'Each player gets 6 booster packs',
      'Open all packs simultaneously',
      'Begin deck construction from pool',
      'Construct deck using exactly 60 or 100 cards',
      'Include a legendary creature as commander',
      'Add any amount of basic lands (freely distributed)',
      'Basic lands: Plains, Island, Swamp, Mountain, Forest, Waste',
    ],
  },
  'judges-tower': {
    id: 'judges-tower',
    name: 'Judge\'s Tower',
    description: 'Rules challenge format testing MTG knowledge',
    rules: [
      'Begin the game with 0 cards in hand',
      'You must play every card in your hand as soon as legally possible',
      'You must activate every activated ability of permanents once per turn per legal target as soon as legally possible',
      'Always activate abilities from the bottom of the card up',
      'If a spell or ability has X in its mana cost, X is always 3',
      'You must attack with all legal attackers and block with all blockers whenever possible',
      'All players have 20 life that resets after every turn',
      'You lose the round if you commit a game rules violation',
      'All players have infinite mana',
      'Play until there\'s a winner, winner gets a point, then exile all permanents/graveyard/hands',
      'When deck is empty, player with most points wins',
      'Graveyard, Deck, and Exile are shared zones',
      'You OWN every card you draw',
    ],
  },
  'two-headed-dragon': {
    id: 'two-headed-dragon',
    name: 'Two-Headed Dragon',
    description: 'Team format with shared resources',
    rules: [
      'Play in teams of two',
      'Teammates sit next to each other',
      'Teams share life total (typically 30 or 40)',
      'Players take turns simultaneously with teammate',
      'Can discuss strategy openly with teammate',
      'Share combat and resources',
      'First team to reduce opposing team to 0 life wins',
    ],
  },
};

export const SCRYFALL_COMMANDER_DRAFT_TEMPLATE = {
  name: 'scryfallRegEx Commander Draft',
  description: 'Template for creating commander draft prompts',
  fixedPrompts: [
    { query: '', count: 15, label: 'Random Cards (Fixed)', fixed: true },
    { query: 't:legendary t:creature', count: 15, label: 'Legendary Creatures (Fixed)', fixed: true },
    { query: 'format:standard', count: 15, label: 'Standard Format (Fixed)', fixed: true },
    { query: 'format:historic', count: 15, label: 'Historic Format (Fixed)', fixed: true },
  ],
  customPrompts: [
    { query: 't:legendary t:creature ${query}', count: 15, label: 'Custom Legendary', placeholder: 'Add your query' },
    { query: '${query}', count: 15, label: 'Custom Slot 1', placeholder: 'Add your query' },
    { query: '${query}', count: 15, label: 'Custom Slot 2', placeholder: 'Add your query' },
    { query: '${query}', count: 15, label: 'Custom Slot 3', placeholder: 'Add your query' },
    { query: '${query}', count: 15, label: 'Custom Slot 4', placeholder: 'Add your query' },
    { query: '${query}', count: 15, label: 'Custom Slot 5', placeholder: 'Add your query' },
  ],
  rules: [
    'Do not change the first four prompts (automatically submitted)',
    'Replace ALL ${query} placeholders using Scryfall syntax',
    'Use the + sign instead of spaces',
    'Using card names is forbidden',
    'Exact duplicate prompts are forbidden',
    'Refer to https://scryfall.com/docs/syntax for syntax reference',
  ],
  aiPrompts: 10,
  promptsPerPlayer: 9,
};

export function generateChaosEffect(): string {
  const effects = [
    'Draw a card, then discard a card at random',
    'Each opponent creates a 1/1 colorless Servo artifact creature token',
    'Exile the top card of your library. You may play it this turn',
    'Put a +1/+1 counter on target creature you control',
    'Create a Treasure token',
    'Each player mills three cards',
    'Destroy target artifact or enchantment',
    'Deal 2 damage to any target',
    'Gain 3 life',
    'Scry 2',
    'Return target card from your graveyard to your hand',
    'Each opponent loses 1 life and you gain 1 life',
    'Create a 2/2 black Zombie creature token',
    'Double target creature\'s power until end of turn',
    'Target creature gains flying until end of turn',
  ];
  return effects[Math.floor(Math.random() * effects.length)];
}

export function generateBeginStartGameEmblem(): string {
  const emblems = [
    'At the beginning of your upkeep, draw an additional card',
    'Creatures you control get +1/+1',
    'You have no maximum hand size',
    'At the beginning of your end step, create a 1/1 creature token',
    'Spells you cast cost {1} less to cast',
    'You may look at the top card of your library at any time',
    'Whenever you gain life, draw a card',
    'At the beginning of your upkeep, add {C}{C}',
    'Creatures you control have vigilance',
    'Instant and sorcery spells you cast have rebound',
  ];
  return emblems[Math.floor(Math.random() * emblems.length)];
}
