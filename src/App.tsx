import { useState, useEffect } from 'react';
import { useKV } from '@github/spark/hooks';
import { SlotConfig, PackTemplate, ScryfallCard, GeneratedPack } from '@/lib/types';
import { fetchRandomCard } from '@/lib/scryfall';
import { DEFAULT_CHAOS_SLOTS, DEFAULT_TEMPLATES } from '@/lib/templates';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { SlotEditor } from '@/components/SlotEditor';
import { MTGCardDisplay } from '@/components/MTGCardDisplay';
import { GameFormatsGuide } from '@/components/GameFormatsGuide';
import { MtgBotWelcome } from '@/components/MtgBotWelcome';
import { LeagueInfo } from '@/components/LeagueInfo';
import { FullCardViewer } from '@/components/FullCardViewer';
import { Sparkle, Package, ClockCounterClockwise, Robot, Lightning, Books, Scroll, Info, Eye } from '@phosphor-icons/react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

function App() {
  const [currentSlots, setCurrentSlots] = useState<SlotConfig[]>(DEFAULT_CHAOS_SLOTS);
  const [templates, setTemplates] = useKV<PackTemplate[]>('mtg-templates', DEFAULT_TEMPLATES);
  const [packHistory, setPackHistory] = useKV<GeneratedPack[]>('pack-history', []);
  const [hasSeenWelcome, setHasSeenWelcome] = useKV<boolean>('has-seen-welcome', false);
  const [generatedCards, setGeneratedCards] = useState<ScryfallCard[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [aiStory, setAiStory] = useState<string>('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showFullCardViewer, setShowFullCardViewer] = useState(false);

  useEffect(() => {
    if (!hasSeenWelcome) {
      setTimeout(() => setShowWelcome(true), 800);
    }
  }, [hasSeenWelcome]);

  const handleWelcomeClose = () => {
    setShowWelcome(false);
    setHasSeenWelcome(true);
  };

  const generatePack = async () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedCards([]);

    const queries: string[] = [];
    currentSlots.forEach(slot => {
      for (let i = 0; i < slot.count; i++) {
        queries.push(slot.query);
      }
    });

    const totalCards = queries.length;
    const cards: ScryfallCard[] = [];

    try {
      for (let i = 0; i < queries.length; i++) {
        const card = await fetchRandomCard(queries[i]);
        cards.push(card);
        setGeneratedCards([...cards]);
        setProgress(((i + 1) / totalCards) * 100);
      }

      const pack: GeneratedPack = {
        id: Date.now().toString(),
        templateName: 'Custom Pack',
        cards,
        queries,
        generatedAt: Date.now(),
      };

      setPackHistory(prev => [pack, ...(prev || [])].slice(0, 50));
      toast.success(`Generated ${cards.length} cards successfully!`);
    } catch (error) {
      toast.error(`Error generating pack: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const loadTemplate = (template: PackTemplate) => {
    setCurrentSlots(template.slots);
    toast.success(`Loaded template: ${template.name}`);
  };

  const deleteTemplate = (templateId: string) => {
    setTemplates(prev => (prev || []).filter(t => t.id !== templateId));
    toast.success('Template deleted');
  };

  const saveAsTemplate = () => {
    const name = prompt('Enter template name:');
    if (!name) return;

    const description = prompt('Enter template description (optional):') || '';

    const newTemplate: PackTemplate = {
      id: Date.now().toString(),
      name,
      description,
      slots: currentSlots,
      createdAt: Date.now(),
    };

    setTemplates(prev => [...(prev || []), newTemplate]);
    toast.success('Template saved!');
  };

  const generateAIStory = async () => {
    if (isGeneratingAI) return;

    setIsGeneratingAI(true);
    try {
      const story = await window.spark.llm(
        `You are creating an immersive introduction story for the 9898-MTG-Chaos-RPG game. 
      
Write a dramatic, cinematic opening scene (200-300 words) about players awakening from a 1,000 year coma in a dark metallic red and black environment. Include:
- Mysterious whispering voices
- Sparking visions
- The appearance of mtgBot (Selena/Serena/Sineela) - a legendary AI warrior assistant
- Foreshadowing of chaos and battles across the Multiverse
- Epic MTG-themed language and atmosphere

Make it feel like an epic adventure is beginning.`,
        'gpt-4o'
      );
      setAiStory(story);
      toast.success('AI Story generated!');
    } catch (error) {
      toast.error('Failed to generate AI story');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const generateMinigame = async () => {
    if (isGeneratingAI) return;

    setIsGeneratingAI(true);
    try {
      const minigame = await window.spark.llm(
        `Generate a unique Magic the Gathering minigame with the following structure:

NAME: [Creative MTG-themed name]
PLAYERS: [Min-max players, e.g., "2-6"]
PACKS: [Number of booster packs needed]
THEME: [Brief thematic description]

SETUP:
[2-3 concise setup steps]

GAMEPLAY RULES:
[3-5 core gameplay rules, each on its own line]

WIN CONDITION:
[Clear winning condition]

SPECIAL MECHANICS:
[1-2 unique mechanics that make this minigame special]

BOOSTER PACK SLOTS:
Generate 10-15 card slots for custom booster packs using Scryfall syntax. Format each as:
- [Label]: [Query] x[Count]
Example: Common White: r=c c:w x2

Make it fun, strategic, and thematic!`,
        'gpt-4o'
      );
      toast.success('Minigame generated! Check console for full details.');
      console.log('=== GENERATED MINIGAME ===\n', minigame);
      alert(`Minigame Generated!\n\n${minigame.substring(0, 500)}...\n\nSee console for full details.`);
    } catch (error) {
      toast.error('Failed to generate minigame');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const generateEncounter = async () => {
    if (isGeneratingAI) return;

    setIsGeneratingAI(true);
    try {
      const encounter = await window.spark.llm(
        `Generate an epic MTG-themed encounter for the 9898-MTG-Chaos-RPG. Include:

ENCOUNTER NAME: [Epic, MTG-themed name]
LOCATION: [Specific plane or location in the MTG multiverse]
DIFFICULTY: [Easy/Medium/Hard/Master Boss]

DESCRIPTION: [2-3 paragraphs describing the encounter atmosphere and challenge]

ENEMY/BOSS: 
- Name and title
- Special abilities (3-5 MTG-inspired abilities)
- Weakness
- Victory reward

NARRATIVE HOOK: [1-2 paragraphs of story context]

SPECIAL RULES: [Any unique MTG rules that apply during this encounter]

Make it feel epic, challenging, and thematically connected to MTG lore.`,
        'gpt-4o'
      );
      console.log('=== GENERATED ENCOUNTER ===\n', encounter);
      alert(`Encounter Generated!\n\n${encounter.substring(0, 500)}...\n\nSee console for full details.`);
      toast.success('Encounter generated!');
    } catch (error) {
      toast.error('Failed to generate encounter');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const generateMtgBotDialogue = async () => {
    if (isGeneratingAI) return;

    setIsGeneratingAI(true);
    try {
      const dialogue = await window.spark.llm(
        `You are mtgBot (also known as Selena/Serena/Sineela), a legendary AI warrior assistant in the 9898-MTG-League. You are a confident, knowledgeable, and slightly mystical character with angelic, demonic, and artificial intelligence traits.

Generate a short dialogue (3-5 exchanges) where you:
1. Greet the player warmly
2. Explain a unique aspect of the Chaos Commander format
3. Offer strategic advice for deck building
4. Reference the chaotic nature of the multiverse
5. End with encouragement and a hint of mystery

Write in first person as mtgBot, with personality, flair, and MTG knowledge. Make it feel cinematic and engaging.`,
        'gpt-4o'
      );
      setAiStory(dialogue);
      toast.success('mtgBot dialogue generated!');
    } catch (error) {
      toast.error('Failed to generate dialogue');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div className="min-h-screen magical-bg chaos-pattern">
      <Dialog open={showWelcome} onOpenChange={setShowWelcome}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border-primary/50 mystical-glow">
          <DialogHeader>
            <DialogTitle className="text-3xl text-center epic-text-gradient">
              Welcome to the 9898-MTG-League
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">
              Awakening from the eternal slumber...
            </DialogDescription>
          </DialogHeader>
          <MtgBotWelcome onClose={handleWelcomeClose} />
        </DialogContent>
      </Dialog>

      <div className="container mx-auto p-4 md:p-8 max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12 space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 epic-text-gradient">
            9898-MTG-League
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Chaos Commander System
          </p>
          <p className="text-sm md:text-base text-muted-foreground/80">
            AI-Powered MTG Booster Pack Creation & League Management
          </p>
          <div className="flex gap-3 justify-center flex-wrap mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowWelcome(true)}
              className="gap-2"
            >
              <Robot size={16} />
              View Welcome Story
            </Button>
          </div>
        </motion.header>

        <Tabs defaultValue="generator" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 gap-2 bg-card/50 p-2">
            <TabsTrigger value="generator" className="gap-2 data-[state=active]:mystical-glow">
              <Sparkle size={20} />
              <span className="hidden sm:inline">Generator</span>
            </TabsTrigger>
            <TabsTrigger value="templates" className="gap-2 data-[state=active]:mystical-glow">
              <Package size={20} />
              <span className="hidden sm:inline">Templates</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2 data-[state=active]:mystical-glow">
              <ClockCounterClockwise size={20} />
              <span className="hidden sm:inline">History</span>
            </TabsTrigger>
            <TabsTrigger value="ai" className="gap-2 data-[state=active]:mystical-glow">
              <Robot size={20} />
              <span className="hidden sm:inline">AI Tools</span>
            </TabsTrigger>
            <TabsTrigger value="formats" className="gap-2 data-[state=active]:mystical-glow">
              <Books size={20} />
              <span className="hidden sm:inline">Formats</span>
            </TabsTrigger>
            <TabsTrigger value="league" className="gap-2 data-[state=active]:mystical-glow">
              <Info size={20} />
              <span className="hidden sm:inline">League Info</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <SlotEditor slots={currentSlots} onSlotsChange={setCurrentSlots} />

                <Card className="border-primary/50 metallic-shine">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightning className="text-primary" size={24} />
                      Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Button
                      onClick={generatePack}
                      disabled={isGenerating}
                      size="lg"
                      className="flex-1 mystical-glow btn-glow-hover"
                    >
                      <Lightning size={20} className="mr-2" />
                      {isGenerating ? 'Generating...' : 'Generate Pack'}
                    </Button>
                    <Button
                      onClick={saveAsTemplate}
                      variant="outline"
                      size="lg"
                      className="btn-glow-hover"
                    >
                      Save as Template
                    </Button>
                  </CardContent>
                </Card>

                {isGenerating && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <Card className="border-accent/50">
                      <CardContent className="pt-6">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm font-medium">
                            <span>Summoning cards from the Multiverse...</span>
                            <span className="text-primary">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} className="pulse-glow" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </div>

              <div>
                <Card className="border-primary/30">
                  <CardHeader>
                    <CardTitle>Generated Pack</CardTitle>
                    <CardDescription className="flex items-center justify-between">
                      <span>
                        {generatedCards.length > 0
                          ? `${generatedCards.length} cards generated`
                          : 'Configure slots and generate a pack to see cards here'}
                      </span>
                      {generatedCards.length > 0 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowFullCardViewer(true)}
                          className="gap-2 mystical-glow"
                        >
                          <Eye size={16} />
                          View Full Cards
                        </Button>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px] pr-4">
                      <div className="grid grid-cols-2 gap-4">
                        {generatedCards.map((card, index) => (
                          <motion.div
                            key={`${card.id}-${index}`}
                            initial={{ opacity: 0, scale: 0.9, rotateY: -3 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                          >
                            <MTGCardDisplay card={card} index={index} />
                          </motion.div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="templates">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {(templates || []).map(template => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="hover:border-accent/50 transition-all border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        {template.slots.length} slots •{' '}
                        {template.slots.reduce((sum, slot) => sum + slot.count, 0)} total cards
                      </p>
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => loadTemplate(template)} 
                          className="flex-1 btn-glow-hover"
                          size="sm"
                        >
                          Load Template
                        </Button>
                        {!DEFAULT_TEMPLATES.find(t => t.id === template.id) && (
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={() => deleteTemplate(template.id)}
                          >
                            Delete
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history">
            <ScrollArea className="h-[70vh]">
              <div className="space-y-4">
                {(packHistory || []).length === 0 ? (
                  <Card className="border-muted">
                    <CardContent className="py-12 text-center text-muted-foreground">
                      <Scroll size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No packs generated yet. Create your first pack!</p>
                    </CardContent>
                  </Card>
                ) : (
                  (packHistory || []).map((pack, idx) => (
                    <motion.div
                      key={pack.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="border-primary/20 hover:border-primary/40 transition-colors">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">{pack.templateName}</CardTitle>
                              <CardDescription>
                                {new Date(pack.generatedAt).toLocaleString()}
                              </CardDescription>
                            </div>
                            <span className="text-sm font-semibold text-primary">
                              {pack.cards.length} cards
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
                            {pack.cards.slice(0, 8).map((card, index) => (
                              <MTGCardDisplay key={`${card.id}-${index}`} card={card} />
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6">
            <Card className="border-accent/50 metallic-shine">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Robot size={28} className="text-accent" />
                  AI-Powered Tools
                </CardTitle>
                <CardDescription>
                  Generate epic stories, encounters, minigames, and content using AI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <Button
                    onClick={generateAIStory}
                    disabled={isGeneratingAI}
                    size="lg"
                    className="h-auto py-6 flex-col gap-2 crimson-glow btn-glow-hover"
                  >
                    <Sparkle size={32} />
                    <div className="text-center">
                      <div className="font-bold">Generate Epic Story</div>
                      <div className="text-xs opacity-80">9898-MTG-RPG Intro</div>
                    </div>
                  </Button>

                  <Button
                    onClick={generateMinigame}
                    disabled={isGeneratingAI}
                    size="lg"
                    className="h-auto py-6 flex-col gap-2 mystical-glow btn-glow-hover"
                  >
                    <Lightning size={32} />
                    <div className="text-center">
                      <div className="font-bold">Generate Minigame</div>
                      <div className="text-xs opacity-80">Custom MTG Format</div>
                    </div>
                  </Button>

                  <Button
                    onClick={generateEncounter}
                    disabled={isGeneratingAI}
                    size="lg"
                    variant="secondary"
                    className="h-auto py-6 flex-col gap-2 btn-glow-hover"
                  >
                    <Scroll size={32} />
                    <div className="text-center">
                      <div className="font-bold">Generate Encounter</div>
                      <div className="text-xs opacity-80">Boss Battle & Challenge</div>
                    </div>
                  </Button>

                  <Button
                    onClick={generateMtgBotDialogue}
                    disabled={isGeneratingAI}
                    size="lg"
                    variant="secondary"
                    className="h-auto py-6 flex-col gap-2 accent-glow btn-glow-hover"
                  >
                    <Robot size={32} />
                    <div className="text-center">
                      <div className="font-bold">mtgBot Dialogue</div>
                      <div className="text-xs opacity-80">AI Assistant Message</div>
                    </div>
                  </Button>
                </div>

                {aiStory && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="bg-muted/50 border-primary/30">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkle size={20} className="text-accent" />
                          Generated Content
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ScrollArea className="h-[300px]">
                          <p className="whitespace-pre-wrap text-sm leading-relaxed">{aiStory}</p>
                        </ScrollArea>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            <Card className="border-secondary/30">
              <CardHeader>
                <CardTitle>About mtgBot & AI Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>
                  <strong className="text-accent">mtgBot</strong> (Selena/Serena/Sineela) is your legendary AI warrior assistant, designed to manage and enhance your 9898-MTG-League experience.
                </p>
                <p className="text-muted-foreground">
                  Use the AI tools above to generate:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Epic narrative introductions for your RPG campaigns</li>
                  <li>Custom minigame formats with unique mechanics</li>
                  <li>Boss encounters and challenges across the Multiverse</li>
                  <li>Interactive dialogue with mtgBot for strategy tips</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-4 border-t border-border pt-3">
                  All AI-generated content is powered by OpenAI's GPT-4o model and designed specifically for the 9898-MTG-League's chaotic, epic atmosphere.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="formats">
            <GameFormatsGuide />
          </TabsContent>

          <TabsContent value="league">
            <LeagueInfo />
          </TabsContent>
        </Tabs>
      </div>

      <FullCardViewer 
        cards={generatedCards}
        isOpen={showFullCardViewer}
        onClose={() => setShowFullCardViewer(false)}
        title="Chaos Commander Pack - Full View"
      />
    </div>
  );
}

export default App;
