# 9898-MTG-League: Chaos Commander Pack Generator

A professional Magic the Gathering custom booster pack content generator featuring AI-powered text and image generation, Scryfall API integration, and advanced customization workflows for creating unique, themed booster packs and minigames.

**Experience Qualities**:
1. **Epic & Cinematic** - Every interaction feels like exploring the MTG multiverse with dramatic visuals, immersive narratives, and powerful AI-generated content
2. **Deeply Customizable** - Advanced slot configuration, query building, and template systems give users complete control over pack generation logic
3. **Intelligently Automated** - AI agents handle content generation, iterative improvements, and dynamic storytelling while maintaining professional MTG theming

**Complexity Level**: Complex Application (advanced functionality with multiple views, AI integration, API orchestration, state management, and dynamic content generation systems)
- This application orchestrates multiple advanced systems: AI text/image generation, Scryfall API queries with rate limiting, slot-based pack generation, template management, and automated workflow improvements

## Essential Features

### AI-Powered Content Generation
- **Functionality**: Generate MTG-themed narratives, card descriptions, minigame rules, and cinematic image prompts using the Spark LLM API
- **Purpose**: Create immersive storylines, custom minigames, and thematic content that brings the MTG multiverse to life
- **Trigger**: User clicks "Generate Story", "Generate Minigame", or "Generate Image"
- **Progression**: User selects content type → AI processes theme/context → Generated content displays with cinematic styling → User can regenerate or save
- **Success criteria**: Rich, MTG-themed content generated in <3 seconds with proper formatting and immersive detail

### Scryfall Pack Generation System
- **Functionality**: Create custom booster packs using configurable slot templates with Scryfall search syntax
- **Purpose**: Allow precise control over pack composition (rarities, colors, types) matching the Chaos Commander format
- **Trigger**: User configures slots and clicks "Generate Pack"
- **Progression**: User defines slots (query + count) → System fetches random cards per slot with rate limiting → Cards display with images and metadata → Results saved to history
- **Success criteria**: 15-card packs generated successfully with proper API throttling, error handling, and complete card data display

### Advanced Slot Configuration
- **Functionality**: Visual editor for defining pack slots with Scryfall query syntax, card counts, and validation
- **Purpose**: Enable users to create custom pack formats beyond standard booster structures
- **Trigger**: User accesses "Configure Slots" panel
- **Progression**: User views default Chaos Commander slots → Edits queries using Scryfall syntax → Adds/removes slots → Validates syntax → Saves template
- **Success criteria**: Intuitive slot editor with syntax highlighting, query validation, and preset templates

### Template & Preset Management
- **Functionality**: Save, load, and share custom slot configurations as reusable templates
- **Purpose**: Build a library of pack formats for different themes, formats, and minigames
- **Trigger**: User saves current configuration or loads a preset
- **Progression**: User names template → System stores configuration → Templates appear in preset list → User can load/delete/export templates
- **Success criteria**: Persistent template storage using useKV with import/export functionality

### Minigame Card Generator
- **Functionality**: AI generates complete MTG-themed minigame rules structured as double-faced cards
- **Purpose**: Create unique gameplay experiences with custom rules, objectives, and booster pack specifications
- **Trigger**: User clicks "Generate Minigame"
- **Progression**: AI generates minigame concept → Formats as double-faced card with front (setup/players) and back (rules/objectives) → Includes custom Scryfall pack definition → Displays with card styling
- **Success criteria**: Complete, playable minigame with thematic coherence, clear rules, and proper pack specifications

### Automated Iteration System
- **Functionality**: AI-powered improvement suggestions and automated refinements for queries, templates, and generated content
- **Trigger**: User clicks "Analyze & Improve" on any configuration
- **Progression**: System analyzes current setup → AI suggests optimizations → User reviews suggestions → Applies improvements → System re-validates
- **Success criteria**: Meaningful improvements to query syntax, slot balance, and thematic coherence

### Pack History & Analytics
- **Functionality**: View generated packs, analyze card distributions, and track generation history
- **Purpose**: Review past generations, identify patterns, and refine templates based on actual results
- **Trigger**: User navigates to "History" tab
- **Progression**: User views pack history → Selects pack for details → Views card breakdown by rarity/color/type → Can regenerate from saved config
- **Success criteria**: Persistent history with detailed analytics and regeneration capability

## Edge Case Handling

- **API Rate Limiting** - Implement queue system with MIN_DELAY between requests, exponential backoff on 429 errors, and user feedback during throttling
- **Invalid Scryfall Queries** - Validate syntax before submission, show helpful error messages, and provide query builder assistance
- **Empty Search Results** - Detect when queries return no cards, suggest broader searches, and prevent broken pack generation
- **Network Failures** - Retry failed requests with backoff, cache successful responses, and allow offline template editing
- **Malformed AI Responses** - Parse AI output with fallbacks, validate JSON structures, and provide manual override options
- **Excessive Pack Sizes** - Enforce MAX_PACK_SIZE safety cap with clear warnings and recommended limits
- **Concurrent Generations** - Lock generation state to prevent overlapping API calls and resource conflicts
- **Missing Card Images** - Fallback to Scryfall placeholder, use alternate image URLs (normal→small), and display card data without images

## Design Direction

The design should evoke the mystical, powerful, and chaotic essence of the MTG multiverse - combining dark metallics with vibrant magical energy, dramatic typography with arcane symbolism, and cinematic depth with responsive interactivity. Users should feel like planeswalkers wielding powerful creation tools.

## Color Selection

A dark, mystical MTG-themed palette with metallic sheens and vibrant magical accents:

- **Primary Color**: Deep Crimson `oklch(0.35 0.18 25)` - Represents the chaotic energy and passion of the MTG multiverse, used for primary actions and focal points
- **Secondary Colors**: 
  - Dark Gunmetal `oklch(0.25 0.01 265)` - Supporting background for cards and panels
  - Obsidian Black `oklch(0.15 0.005 280)` - Deep backgrounds creating cinematic depth
- **Accent Color**: Bright Arcane Purple `oklch(0.65 0.25 305)` - Magical energy for highlights, focus states, and active elements
- **Foreground/Background Pairings**:
  - Background (Obsidian Black `oklch(0.15 0.005 280)`): Light Silver text `oklch(0.95 0.005 280)` - Ratio 14.2:1 ✓
  - Primary (Deep Crimson `oklch(0.35 0.18 25)`): White text `oklch(0.98 0 0)` - Ratio 5.8:1 ✓
  - Secondary (Dark Gunmetal `oklch(0.25 0.01 265)`): Light Silver text `oklch(0.95 0.005 280)` - Ratio 9.4:1 ✓
  - Accent (Bright Arcane Purple `oklch(0.65 0.25 305)`): Obsidian Black text `oklch(0.15 0.005 280)` - Ratio 7.1:1 ✓

## Font Selection

Typography should convey arcane power, mystical knowledge, and technical precision - combining the fantasy aesthetic of MTG with the clarity needed for complex configurations:

- **Primary Font**: Cinzel Decorative (Google Fonts) - Dramatic, fantasy-inspired serif for headings and magical content
- **Secondary Font**: Space Grotesk (Google Fonts) - Technical, modern sans-serif for UI elements, queries, and data display
- **Code Font**: JetBrains Mono (Google Fonts) - Monospace for Scryfall syntax and JSON configurations

**Typographic Hierarchy**:
- H1 (Page Title): Cinzel Decorative Bold/42px/tight tracking - Commands attention with arcane authority
- H2 (Section Headers): Cinzel Decorative SemiBold/32px/normal tracking - Divides major features
- H3 (Card Titles): Space Grotesk Bold/24px/wide tracking - Clear, readable card information
- Body (Instructions): Space Grotesk Regular/16px/1.6 line-height - Comfortable reading for rules and descriptions
- Code (Queries): JetBrains Mono Regular/14px/1.5 line-height - Technical precision for Scryfall syntax
- Labels (Form Fields): Space Grotesk Medium/14px/normal tracking - Clear form guidance

## Animations

Animations should create a sense of magical manifestation and planeswalker power - cards materialize with dimensional shifts, AI generation pulses with arcane energy, and interactions respond with mystical feedback:

- **Card Reveals**: Fade + scale entrance with subtle 3D rotation simulating cards being drawn from a deck
- **AI Generation**: Pulsing glow effects on generation buttons with particle-like shimmer overlays
- **Slot Configuration**: Smooth expand/collapse with staggered children for dramatic reveals
- **Pack Opening**: Sequential card reveals with slight delays creating anticipation
- **State Changes**: Color transitions using arcane purple→crimson flows for active states
- **Hover Effects**: Subtle lift with glow intensification making elements feel responsive and magical
- **Error States**: Shake animation with red glow fade for validation failures
- **Success Feedback**: Brief flash with expanding ring effect celebrating successful generations

## Component Selection

**Components**:
- **Tabs** - Primary navigation between Generator, Templates, History, and Minigames sections
- **Card** - Container for generated cards, slot configurations, and minigame displays with MTG-themed borders
- **Dialog** - Modal for detailed card views, template management, and AI generation settings
- **Textarea** - Scryfall query input with syntax highlighting overlay and validation feedback
- **Input** - Slot counts, template names, and search filters with arcane-styled borders
- **Button** - Primary (crimson gradient), Secondary (gunmetal outline), Ghost (transparent hover) with magical glow effects
- **Badge** - Rarity indicators (Common/Uncommon/Rare/Mythic) with appropriate MTG coloring
- **ScrollArea** - Card lists and history logs with custom scrollbar styling
- **Accordion** - Collapsible slot configuration sections with smooth expansion
- **Select** - Dropdown for preset templates and filter options
- **Switch** - Toggle features like auto-improve, advanced mode, and animation settings
- **Progress** - Loading indicator for AI generation and API fetching with pulsing fill
- **Separator** - Dividers between sections using subtle gradient lines
- **Tooltip** - Helpful hints for Scryfall syntax, slot strategies, and feature explanations
- **Sonner** - Toast notifications for success/error feedback with dramatic slide-in animations

**Customizations**:
- Custom MTG card frame overlay using CSS borders with metallic gradients
- Particle effect background using CSS radial gradients with animation
- Glowing button states using box-shadow with color-matched halos
- Scryfall syntax highlighter using regex-based span wrapping
- 3D card flip component for double-faced minigame display

**States**:
- Buttons: Default (gradient), Hover (glow intensify + lift), Active (pressed inset), Disabled (desaturated + no interaction), Loading (pulsing with spinner)
- Inputs: Default (border), Focus (accent glow ring), Error (red border + shake), Success (green border pulse), Disabled (muted appearance)
- Cards: Default (flat), Hover (lift + shadow), Selected (accent border glow), Loading (skeleton shimmer)

**Icon Selection**:
- Sparkles (generation magic), Lightning (chaos effects), Package (booster packs), Cards (deck/collection), Gear (settings/configuration), Flask (experimental features), Robot (AI agents), Download/Upload (import/export), Eye (view details), Shuffle (randomize), Check/X (validation), ArrowsClockwise (iterate/improve)

**Spacing**:
- Container padding: `p-6` for main sections, `p-4` for cards, `p-3` for compact panels
- Section gaps: `gap-8` for major divisions, `gap-4` for related groups, `gap-2` for tight lists
- Grid layouts: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for responsive card displays
- Form spacing: `space-y-4` for form groups, `space-y-2` for label+input pairs

**Mobile**:
- Stack tabs vertically on mobile with full-width buttons
- Single-column card display with increased touch targets (min 44px)
- Bottom sheet for slot configuration instead of side panel
- Simplified query editor with helper buttons for common syntax
- Collapsible sections default to closed on small screens
- Sticky header with hamburger menu for navigation
- Larger font sizes for readability (18px body on mobile)
- Swipeable card galleries for generated packs
