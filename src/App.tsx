import { useState } from 'react';
import { useKV } from '@github/spark/hooks';
import { SlotConfig, PackTemplate, ScryfallCard, GeneratedPack } from '@/lib/types';
import { fetchRandomCard } from '@/lib/scryfall';
import { DEFAULT_CHAOS_SLOTS, DEFAULT_TEMPLATES } from '@/lib/templates';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SlotEditor } from '@/components/SlotEditor';
import { MTGCardDisplay } from '@/components/MTGCardDisplay';
import { GameFormatsGuide } from '@/components/GameFormatsGuide';
import { Sparkle, Package, ClockCounterClockwise, Robot, Lightning, Books } from '@phosphor-icons/react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

function App() {
  const [currentSlots, setCurrentSlots] = useState<SlotConfig[]>(DEFAULT_CHAOS_SLOTS);
  const [templates, setTemplates] = useKV<PackTemplate[]>('mtg-templates', DEFAULT_TEMPLATES);
  const [packHistory, setPackHistory] = useKV<GeneratedPack[]>('pack-history', []);
  const [generatedCards, setGeneratedCards] = useState<ScryfallCard[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [aiStory, setAiStory] = useState<string>('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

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
      const storyPrompt = `You are creating an immersive introduction story for the 9898-MTG-Chaos-RPG game. 
      
Write a dramatic, cinematic opening scene (200-300 words) about players awakening from a 1,000 year coma in a dark metallic red and black environment. Include:
- Mysterious whispering voices
- Sparking visions
- The appearance of mtgBot (Selena/Serena/Sineela) - a legendary AI warrior assistant
- Foreshadowing of chaos and battles across the Multiverse
- Epic MTG-themed language and atmosphere

Make it feel like an epic adventure is beginning.`;

      const story = await window.spark.llm(storyPrompt, 'gpt-4o');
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
      const minigamePrompt = `Generate a unique Magic the Gathering minigame with the following structure:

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

Make it fun, strategic, and thematic!`;

      const minigame = await window.spark.llm(minigamePrompt, 'gpt-4o');
      toast.success('Minigame generated! Check console for full details.');
      console.log('=== GENERATED MINIGAME ===\n', minigame);
      alert(`Minigame Generated!\n\n${minigame.substring(0, 500)}...\n\nSee console for full details.`);
    } catch (error) {
      toast.error('Failed to generate minigame');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div className="min-h-screen magical-bg">
      <div className="container mx-auto p-4 md:p-8 max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            9898-MTG-League
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Chaos Commander Pack Generator
          </p>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            AI-Powered MTG Booster Pack Creation System
          </p>
        </motion.header>

        <Tabs defaultValue="generator" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2">
            <TabsTrigger value="generator" className="gap-2">
              <Sparkle size={20} />
              Generator
            </TabsTrigger>
            <TabsTrigger value="templates" className="gap-2">
              <Package size={20} />
              Templates
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <ClockCounterClockwise size={20} />
              History
            </TabsTrigger>
            <TabsTrigger value="ai" className="gap-2">
              <Robot size={20} />
              AI Tools
            </TabsTrigger>
            <TabsTrigger value="formats" className="gap-2">
              <Books size={20} />
              Game Formats
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <SlotEditor slots={currentSlots} onSlotsChange={setCurrentSlots} />

                <Card className="border-primary/50">
                  <CardHeader>
                    <CardTitle>Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Button
                      onClick={generatePack}
                      disabled={isGenerating}
                      size="lg"
                      className="flex-1 mystical-glow"
                    >
                      <Lightning size={20} className="mr-2" />
                      {isGenerating ? 'Generating...' : 'Generate Pack'}
                    </Button>
                    <Button
                      onClick={saveAsTemplate}
                      variant="outline"
                      size="lg"
                    >
                      Save as Template
                    </Button>
                  </CardContent>
                </Card>

                {isGenerating && (
                  <Card>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Generating cards...</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="pulse-glow" />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Generated Pack</CardTitle>
                    <CardDescription>
                      {generatedCards.length > 0
                        ? `${generatedCards.length} cards generated`
                        : 'Configure slots and generate a pack to see cards here'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px] pr-4">
                      <div className="grid grid-cols-2 gap-4">
                        {generatedCards.map((card, index) => (
                          <MTGCardDisplay key={`${card.id}-${index}`} card={card} index={index} />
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
                <Card key={template.id} className="hover:border-accent/50 transition-colors">
                  <CardHeader>
                    <CardTitle>{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {template.slots.length} slots •{' '}
                      {template.slots.reduce((sum, slot) => sum + slot.count, 0)} total cards
                    </p>
                    <Button onClick={() => loadTemplate(template)} className="w-full">
                      Load Template
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history">
            <ScrollArea className="h-[70vh]">
              <div className="space-y-4">
                {(packHistory || []).length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                      No packs generated yet. Create your first pack!
                    </CardContent>
                  </Card>
                ) : (
                  (packHistory || []).map(pack => (
                    <Card key={pack.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{pack.templateName}</CardTitle>
                            <CardDescription>
                              {new Date(pack.generatedAt).toLocaleString()}
                            </CardDescription>
                          </div>
                          <span className="text-sm font-semibold">{pack.cards.length} cards</span>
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
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6">
            <Card className="border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Robot size={28} />
                  AI-Powered Tools
                </CardTitle>
                <CardDescription>
                  Generate epic stories, minigames, and content using AI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Button
                    onClick={generateAIStory}
                    disabled={isGeneratingAI}
                    size="lg"
                    className="h-auto py-6 flex-col gap-2 crimson-glow"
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
                    className="h-auto py-6 flex-col gap-2 mystical-glow"
                  >
                    <Lightning size={32} />
                    <div className="text-center">
                      <div className="font-bold">Generate Minigame</div>
                      <div className="text-xs opacity-80">Custom MTG Format</div>
                    </div>
                  </Button>
                </div>

                {aiStory && (
                  <Card className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-lg">Generated Story</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[300px]">
                        <p className="whitespace-pre-wrap text-sm leading-relaxed">{aiStory}</p>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>About 9898-MTG-Chaos-RPG</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>
                  <strong>9898-MTG-Chaos-RPG</strong> is an epic journey through the Multiverse featuring:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Explore countless locations across MTG planes</li>
                  <li>Battle Master Bosses and defeat chaos itself</li>
                  <li>Custom Chaos Commander booster packs with unique slot configurations</li>
                  <li>AI-powered NPCs, encounters, and story generation</li>
                  <li>Strategic deck building with Scryfall API integration</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-4">
                  Use the generator to create custom booster packs, save templates, and generate
                  AI-powered content for your MTG adventures.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="formats">
            <GameFormatsGuide />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;
