# 9898-MTG-League: Chaos Commander System

A comprehensive Magic: The Gathering league management platform featuring AI bot training (mtgBot), custom Chaos Commander format generation, narrative RPG elements, and advanced game format documentation.

**Experience Qualities**:
1. **Epic** - Delivers a cinematic, immersive MTG multiverse experience with narrative depth and dramatic presentation
2. **Strategic** - Provides complex deck building, custom format creation, and tactical gameplay with Scryfall API integration
3. **Interactive** - Maintains constant engagement through AI-powered content generation, pack creation, and league management

**Complexity Level**: Complex Application (advanced functionality with multiple views)
This application requires sophisticated state management, external API integration (Scryfall), AI-powered content generation using the Spark LLM API, custom game format documentation, narrative storytelling, and comprehensive league management features.

## Essential Features

### Chaos Commander Pack Generator
- **Functionality**: Generates custom MTG booster packs using Scryfall API with configurable slot patterns (commons by color, uncommons, rares, legendaries)
- **Purpose**: Creates balanced, themed booster packs for custom draft formats
- **Trigger**: User clicks "Generate Pack" button after configuring slots
- **Progression**: Configure slots → Generate pack → API fetches random cards → Display results → Save to history
- **Success criteria**: 15 cards generated matching slot configuration, displayed with images and details, saved to persistent history

### Slot Editor & Template System
- **Functionality**: Allows users to customize booster pack composition by defining query slots with Scryfall syntax
- **Purpose**: Provides flexibility for creating custom pack formats and reusable templates
- **Trigger**: User modifies slot configurations or loads/saves templates
- **Progression**: Edit slot queries → Adjust card counts → Save as template → Load template later
- **Success criteria**: Slots persist across sessions, templates save/load correctly, Scryfall queries validate

### AI-Powered Story & Content Generation
- **Functionality**: Generates epic MTG-themed narrative content, minigame formats, and RPG scenarios using Spark LLM
- **Purpose**: Creates immersive storytelling and custom game formats for league events
- **Trigger**: User clicks AI generation buttons (Story, Minigame, NPC, Encounter)
- **Progression**: Select content type → AI generates themed content → Display results → Store for reference
- **Success criteria**: AI produces coherent MTG-themed content matching narrative style, stored persistently

### Game Formats Documentation
- **Functionality**: Comprehensive reference for custom MTG formats (Chaos Commander, Judge's Tower, scryfallRegEx Draft, Two-Headed Dragon)
- **Purpose**: Educates players on unique league formats and gameplay rules
- **Trigger**: User navigates to "Formats" or "Rules" tab
- **Progression**: Select format → View rules → Reference during gameplay
- **Success criteria**: All custom formats documented clearly with examples and phase structures

### Pack History & Management
- **Functionality**: Tracks all generated packs with timestamps, queries used, and card results
- **Purpose**: Allows users to review, reference, and regenerate previous pack configurations
- **Trigger**: Automatically saves after pack generation; user views history tab
- **Progression**: Generate pack → Auto-save to history → Browse history → View past packs
- **Success criteria**: History persists across sessions, displays pack details, limits to 50 most recent

### mtgBot Character System
- **Functionality**: AI assistant character (Selena/Serena/Sineela) that guides users through league features
- **Purpose**: Provides narrative cohesion and interactive guidance for league management
- **Trigger**: User interacts with AI tools or requests mtgBot assistance
- **Progression**: Request guidance → mtgBot responds in character → Provides league context
- **Success criteria**: Character maintains consistent voice, provides relevant MTG guidance

## Edge Case Handling

- **API Rate Limiting**: Throttle Scryfall requests with delays between calls, show progress indicators
- **Invalid Scryfall Queries**: Validate query syntax, show helpful error messages with syntax examples
- **Empty Results**: Handle cases where Scryfall returns no matches, suggest alternative queries
- **Network Failures**: Retry failed requests, show clear error states with retry options
- **Large Pack Sizes**: Cap maximum cards per pack at 30, warn users of generation time
- **Missing Card Images**: Fallback to text-only display if image URLs unavailable
- **Long AI Generation**: Show loading states, timeout after 30 seconds with error handling

## Design Direction

The design should evoke an **epic, mystical, chaotic MTG multiverse** atmosphere with a dark metallic aesthetic. It should feel powerful, strategic, and slightly ominous - like awakening in a legendary commander's war room. The interface should balance dramatic flair with functional clarity, using bold colors and confident typography to convey mastery over chaos.

## Color Selection

A dark, high-contrast palette with vibrant MTG mana colors as accents against deep backgrounds:

- **Primary Color**: oklch(0.45 0.20 30) - Deep Crimson Red - Represents power, chaos, and MTG red mana
- **Secondary Colors**: 
  - oklch(0.25 0.05 280) - Dark Metallic Purple - For secondary actions and mtgBot AI elements
  - oklch(0.15 0.02 0) - Deep Charcoal Black - For backgrounds and depth
- **Accent Color**: oklch(0.75 0.25 340) - Electric Magenta - For CTAs and legendary card highlights
- **Background**: oklch(0.12 0.02 0) - Near Black with slight warmth
- **Mana Color Accents**: White (W), Blue (U), Black (B), Red (R), Green (G) for card type visualization

**Foreground/Background Pairings**:
- Primary (Deep Crimson #C73030): White text (oklch(0.98 0 0)) - Ratio 8.2:1 ✓
- Secondary (Dark Purple #3A2D4A): White text (oklch(0.98 0 0)) - Ratio 12.5:1 ✓
- Accent (Electric Magenta #E868D0): Black text (oklch(0.12 0.02 0)) - Ratio 6.8:1 ✓
- Background (Near Black #1A1818): Light Gray text (oklch(0.85 0.01 0)) - Ratio 11.3:1 ✓

## Font Selection

Typography should feel powerful, strategic, and slightly arcane - commanding attention while maintaining excellent readability for complex game text:

- **Primary Font**: "Cinzel" (Google Fonts) - A sharp, geometric serif that evokes legendary inscriptions and commander authority
- **Secondary Font**: "Inter" (Google Fonts) - Clean, highly legible sans-serif for body text and card descriptions
- **Monospace Font**: "JetBrains Mono" (Google Fonts) - For Scryfall query syntax and technical displays

**Typographic Hierarchy**:
- H1 (App Title): Cinzel Bold/56px/tight tracking (-0.02em) - Epic presence
- H2 (Section Headers): Cinzel SemiBold/32px/normal tracking
- H3 (Card Headers): Inter Bold/20px/tight leading (1.3)
- Body (Card Text): Inter Regular/15px/relaxed leading (1.6)
- Caption (Metadata): Inter Medium/13px/normal leading (1.4)
- Code (Queries): JetBrains Mono Regular/14px/monospace

## Animations

Animations should feel **epic and purposeful** - like legendary spells being cast or ancient artifacts awakening. Use subtle motion to guide attention and celebrate moments of pack generation, while avoiding distraction during strategic planning:

- **Pack Generation**: Cards fade in with staggered timing (0.1s delays) and slight scale + rotate effects (scale 0.9 → 1.0, rotate -3deg → 0deg) over 0.4s
- **Tab Transitions**: Smooth opacity + slight vertical slide (10px) over 0.3s with ease-out
- **Button Hovers**: Subtle glow pulse and 2px lift with 0.2s transition
- **AI Generation**: Pulsing glow effect on loading states to show "magical thinking"
- **Card Reveals**: Staggered entrance with card-flip aesthetic (rotateY) for dramatic reveals
- **Success Toasts**: Slide in from top-right with slight bounce (spring physics)

## Component Selection

**Components**:
- **Tabs** (Shadcn): Primary navigation between Generator, Templates, History, AI Tools, Formats, Rules
- **Card** (Shadcn): Container for pack displays, slot editors, format documentation, heavily customized with mystical borders
- **Button** (Shadcn): Primary actions (Generate, Save Template) with variants (outline for secondary, destructive for clear)
- **Input** (Shadcn): Scryfall query entry, card counts, template names
- **ScrollArea** (Shadcn): For long lists (history, card galleries, format rules)
- **Progress** (Shadcn): Pack generation progress indicator with pulsing glow
- **Dialog** (Shadcn): AI content display, detailed card views, confirmation modals
- **Badge** (Shadcn): Rarity indicators, mana color tags, format labels
- **Separator** (Shadcn): Visual breaks between sections
- **Textarea** (Shadcn): AI-generated story display, minigame rules

**Customizations**:
- Custom MTGCardDisplay component for card image/text with hover zoom
- Custom SlotEditor component with draggable reordering and query validation
- Custom FormatRulesDisplay component with collapsible sections for each format
- Custom mtgBotAvatar component with animated glow effects
- Mystical border effect using `border-primary/50` with subtle inner glow

**States**:
- Buttons: Default with subtle shadow, hover with glow + lift, active with pressed effect, disabled with 50% opacity
- Inputs: Focus with ring-2 ring-primary and subtle glow, error state with ring-destructive
- Cards: Hover with slight lift and border glow intensification
- Tabs: Active with border-b-2 border-primary and bright text

**Icon Selection**:
- Sparkle (Phosphor): Pack generation, AI magic
- Package (Phosphor): Templates
- ClockCounterClockwise (Phosphor): History
- Robot (Phosphor): AI Tools, mtgBot
- Books (Phosphor): Game Formats
- Lightning (Phosphor): Quick actions, chaos theme
- Scroll (Phosphor): Rules, documentation
- Sword (Phosphor): Combat, battles
- User (Phosphor): Player profiles

**Spacing**:
- Container padding: p-6 (mobile), p-8 (desktop)
- Card internal spacing: p-6
- Section gaps: gap-8 (major sections), gap-4 (related elements)
- Button spacing: px-6 py-3 (large), px-4 py-2 (default)
- Grid gaps: gap-6 (card grids), gap-3 (form elements)

**Mobile**:
- Tabs switch to scrollable horizontal layout on mobile
- Card grids collapse from 3 columns → 2 → 1
- Slot editor stacks vertically with full-width inputs
- Pack display switches from side-by-side to stacked layout
- Sticky header with compact title on scroll
- Bottom sheet for AI content on mobile instead of side panel
