# 9898-MTG-League: Chaos Commander Pack Generator

An epic, AI-powered Magic the Gathering custom booster pack generator featuring:

- **Scryfall API Integration** - Generate custom booster packs using advanced Scryfall search syntax
- **AI Story Generation** - Create cinematic MTG-themed narratives for the 9898-MTG-Chaos-RPG
- **AI Minigame Creator** - Generate unique MTG minigame formats with custom rules
- **Template System** - Save and load custom pack configurations
- **Pack History** - Track all generated packs with persistent storage
- **Advanced Slot Configuration** - Fine-tune pack composition with flexible query builders

## Features

### 🎴 Pack Generator
- Configure custom slots with Scryfall search queries
- Support for rarity, color, type, format, and keyword filters
- Real-time validation of Scryfall syntax
- Progress tracking during generation
- Animated card reveals

### 📋 Template Management
- Pre-loaded templates: Chaos Commander, Standard Booster, Tribal Synergy
- Save custom configurations
- Quick-load saved templates
- Export/import capability (via persistent storage)

### 📚 Pack History
- Automatic tracking of generated packs
- View past generations with timestamps
- Browse cards from previous packs
- Limit of 50 most recent packs

### 🤖 AI-Powered Tools
- **Epic Story Generator**: Creates cinematic opening scenes for MTG-RPG adventures
- **Minigame Creator**: Generates complete custom MTG formats with rules, win conditions, and booster specs
- Console logging for detailed AI outputs

## Scryfall Query Syntax

### Basic Filters
- **Rarity**: `r:common`, `r:uncommon`, `r:rare`, `r:mythic` (or shorthand: `r=c`, `r=u`, `r=r`, `r=m`)
- **Color**: `c:w` (white), `c:u` (blue), `c:b` (black), `c:r` (red), `c:g` (green), `c>=2` (multicolor)
- **Type**: `t:creature`, `t:instant`, `t:sorcery`, `t:enchantment`, `t:artifact`, `t:planeswalker`, `t:land`
- **Format**: `f:standard`, `f:modern`, `f:commander`, `f:legacy`, `f:vintage`, `f:pauper`

### Advanced Filters
- **Set**: `set:znr`, `set:m21`, `set:war`
- **Keywords**: `o:flying`, `o:trample`, `o:haste` (searches oracle text)
- **CMC**: `cmc=3`, `cmc>=4`, `cmc<=2`
- **Power/Toughness**: `pow>=5`, `tou<=2`
- **Legendary**: `t:legendary`

### Operators
- **AND**: Space-separated (default): `r=r c:b`
- **OR**: `(r=r OR r=m)`
- **NOT**: `-t:creature`
- **Grouping**: Use parentheses for complex queries

## Example Pack Configurations

### Chaos Commander Pack (Default)
```
- 2x Common White (r=c c:w)
- 2x Common Blue (r=c c:u)
- 2x Common Black (r=c c:b)
- 2x Common Red (r=c c:r)
- 2x Common Green (r=c c:g)
- 2x Uncommon (r=u)
- 1x Rare/Mythic ((r=r OR r=m))
- 1x Commander Card (f:commander)
- 1x Legendary Creature (t:legendary t:creature)
```

### Artifact Engineering Pack
```
- 6x Common Artifacts (r=c t:artifact)
- 5x Uncommon Artifacts (r=u t:artifact)
- 2x Rare Artifacts (r=r t:artifact)
- 2x Artifact Creatures (r=c t:creature t:artifact)
```

### Spell Slinger Pack
```
- 7x Common Spells (r=c (t:instant OR t:sorcery))
- 4x Uncommon Spells (r=u (t:instant OR t:sorcery))
- 2x Rare Spells (r=r (t:instant OR t:sorcery))
- 2x Creatures (t:creature)
```

## 9898-MTG-Chaos-RPG Lore

**9898-MTG-Chaos-RPG** is an epic adventure across the Magic the Gathering Multiverse where players:

- Awaken from a 1,000-year coma in a mysterious metallic red and black realm
- Encounter **mtgBot** (Selena/Serena/Sineela) - a legendary AI warrior assistant
- Battle through countless planes and locations
- Face Master Bosses across the Multiverse
- Build decks from custom Chaos Commander booster packs
- Experience AI-generated encounters, quests, and storylines

## Technical Details

### Technology Stack
- **React 19** + **TypeScript**
- **Tailwind CSS 4** with custom MTG-themed design system
- **Shadcn v4 UI Components**
- **Framer Motion** for animations
- **Scryfall API** for card data
- **Spark LLM API** for AI generation
- **Phosphor Icons** for UI iconography

### Design System
- **Color Palette**: Dark mystical theme with crimson accents and arcane purple highlights
- **Typography**: Cinzel Decorative (headings), Space Grotesk (body), JetBrains Mono (code)
- **Animations**: Card reveals, mystical glows, pulsing effects
- **Layout**: Responsive mobile-first design with progressive enhancement

### Data Persistence
- Template storage using `useKV` hook
- Pack history with automatic cleanup (50-pack limit)
- Client-side persistence survives page refreshes

## Usage Tips

1. **Start Simple**: Use the pre-loaded Chaos Commander template to generate your first pack
2. **Experiment with Queries**: Try different Scryfall syntax combinations in the slot editor
3. **Save Your Favorites**: Create and save templates for specific deck themes or formats
4. **Generate Stories**: Use AI Tools to create thematic narratives for your MTG sessions
5. **Custom Minigames**: Let AI generate unique gameplay formats for variety

## Local Network Access (iPhone and Other Devices)

1. Install dependencies:
   - `npm install`
2. Start the dev server for LAN access:
   - `npm run dev:lan`
   - (iPhone shortcut also available: `npm run dev:iphone`)
3. Find your computer's local IP:
   - macOS: `ifconfig`
   - Linux: `ip addr`
   - Windows: `ipconfig`
4. On the same Wi-Fi network, open Safari on iPhone and visit:
   - `http://<your-computer-local-ip>:5000` (example: `http://192.168.1.100:5000`)
5. If it does not load, allow incoming connections in your OS firewall.

## Roadmap & Iteration Points

Potential improvements for automated iteration:
- Image generation for custom cards
- Deck builder integration
- Multi-player pack opening sessions
- Advanced analytics on card distributions
- Set-specific pack generators
- Custom card creation tools
- Planeswalker-focused packs
- Format legality checkers

## Automated Iteration Workflow

This repository includes a scheduled GitHub Actions workflow at:
`.github/workflows/iteration-improvements.yml`

- Runs every 6 hours (`0 */6 * * *`) and supports manual `workflow_dispatch`
- Executes `npm run lint`, `npm run build`, and `npm outdated`
- Creates or updates a single issue titled **Automated Iteration Report** with:
  - Current lint/build/dependency-check status
  - A dependency outdated summary
  - Suggested next iteration steps
- Uploads a run artifact (`iteration-summary-<run_id>`) with a compact text summary

## CI Workflow

This repository also includes a CI workflow at:
`.github/workflows/ci.yml`

- Runs on every push, pull request, and manual dispatch
- Installs dependencies and runs:
  - `npm run lint` (non-blocking status signal)
  - `npm run build` (required)
- Publishes a short workflow summary in the run UI

## Credits

- **Scryfall API**: https://scryfall.com/docs/api
- **Magic: The Gathering**: © Wizards of the Coast
- **Design Inspiration**: MTG Multiverse aesthetics and chaos-themed gameplay

---

**Note**: This generator is for entertainment and custom gameplay purposes. All Magic: The Gathering content is property of Wizards of the Coast.
