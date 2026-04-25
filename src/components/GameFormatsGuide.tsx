import { GAME_FORMATS, GameFormat, generateChaosEffect, generateBeginStartGameEmblem, SCRYFALL_COMMANDER_DRAFT_TEMPLATE } from '@/lib/gameFormats';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DiceSix, GameController, Lightning, Strategy, Books, Sparkle } from '@phosphor-icons/react';
import { useState } from 'react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export function GameFormatsGuide() {
  const [generatedChaosEffect, setGeneratedChaosEffect] = useState<string>('');
  const [generatedEmblems, setGeneratedEmblems] = useState<string[]>([]);

  const handleGenerateChaos = () => {
    const effect = generateChaosEffect();
    setGeneratedChaosEffect(effect);
    toast.success('Chaos effect generated!');
  };

  const handleGenerateEmblems = () => {
    const emblems = [
      generateBeginStartGameEmblem(),
      generateBeginStartGameEmblem(),
      generateBeginStartGameEmblem(),
    ];
    setGeneratedEmblems(emblems);
    toast.success('Choose one of three emblems!');
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          9898-MTG-League Game Formats
        </h2>
        <p className="text-muted-foreground">
          Custom MTG formats designed by adamf9898 for the 9898-MTG-League
        </p>
      </motion.div>

      <Tabs defaultValue="chaos-commander" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 gap-2">
          <TabsTrigger value="chaos-commander" className="gap-2">
            <Lightning size={18} />
            Chaos RPG
          </TabsTrigger>
          <TabsTrigger value="drafts" className="gap-2">
            <GameController size={18} />
            Draft Formats
          </TabsTrigger>
          <TabsTrigger value="tools" className="gap-2">
            <DiceSix size={18} />
            Game Tools
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chaos-commander" className="space-y-6">
          <Card className="border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightning size={28} className="text-primary" />
                9898-MTG-Chaos-RPG
              </CardTitle>
              <CardDescription>
                Custom Commander format with Chaos Phase and AI-generated emblems
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Strategy size={20} />
                  Game Phases
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                  {GAME_FORMATS['chaos-commander'].phases?.map((phase, i) => (
                    <Badge key={i} variant="outline" className="justify-center">
                      {phase}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Rules</h4>
                <ScrollArea className="h-[200px] rounded-lg border border-border p-4">
                  <ul className="space-y-2 text-sm">
                    {GAME_FORMATS['chaos-commander'].rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary font-bold">{i + 1}.</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Special Mechanics</h4>
                <div className="space-y-2">
                  {GAME_FORMATS['chaos-commander'].specialMechanics?.map((mechanic, i) => (
                    <Badge key={i} className="bg-accent/20 text-accent-foreground">
                      {mechanic}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/50">
            <CardHeader>
              <CardTitle>Two-Headed Dragon Format</CardTitle>
              <CardDescription>Team-based gameplay with shared resources</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {GAME_FORMATS['two-headed-dragon'].rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drafts" className="space-y-6">
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="chaos-draft">
              <AccordionTrigger className="text-lg font-semibold">
                Chaos scryfallRegEx Draft
              </AccordionTrigger>
              <AccordionContent>
                <Card>
                  <CardHeader>
                    <CardDescription>
                      Draft format using Scryfall Regular Expressions for custom booster packs
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ScrollArea className="h-[300px] rounded-lg border border-border p-4">
                      <ul className="space-y-2 text-sm">
                        {GAME_FORMATS['chaos-draft'].rules.map((rule, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary font-bold">{i + 1}.</span>
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>

                    <div className="border-t border-border pt-4">
                      <h5 className="font-semibold mb-2">Scryfall Commander Draft Template</h5>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="font-medium text-accent mb-2">Fixed Prompts (Do not change):</p>
                          <ul className="space-y-1 ml-4">
                            {SCRYFALL_COMMANDER_DRAFT_TEMPLATE.fixedPrompts.map((p, i) => (
                              <li key={i}>• {p.label}: {p.query || 'random'} ({p.count} cards)</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-medium text-accent mb-2">Custom Prompts (Replace ${'{query}'}):</p>
                          <ul className="space-y-1 ml-4">
                            {SCRYFALL_COMMANDER_DRAFT_TEMPLATE.customPrompts.map((p, i) => (
                              <li key={i}>• {p.label}: {p.query}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-medium text-destructive mb-2">Rules:</p>
                          <ul className="space-y-1 ml-4">
                            {SCRYFALL_COMMANDER_DRAFT_TEMPLATE.rules.map((r, i) => (
                              <li key={i}>• {r}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="booster-draft">
              <AccordionTrigger className="text-lg font-semibold">
                Booster Draft
              </AccordionTrigger>
              <AccordionContent>
                <Card>
                  <CardHeader>
                    <CardDescription>
                      Traditional booster draft with Chaos Commander packs
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {GAME_FORMATS['booster-draft'].rules.map((rule, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary font-bold">•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sealed-draft">
              <AccordionTrigger className="text-lg font-semibold">
                Sealed Draft
              </AccordionTrigger>
              <AccordionContent>
                <Card>
                  <CardHeader>
                    <CardDescription>
                      Sealed format with all packs opened simultaneously
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {GAME_FORMATS['sealed-draft'].rules.map((rule, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary font-bold">•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="judges-tower">
              <AccordionTrigger className="text-lg font-semibold">
                Judge's Tower
              </AccordionTrigger>
              <AccordionContent>
                <Card>
                  <CardHeader>
                    <CardDescription>
                      Rules challenge format testing MTG knowledge
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[250px] rounded-lg border border-border p-4">
                      <ul className="space-y-2 text-sm">
                        {GAME_FORMATS['judges-tower'].rules.map((rule, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-accent font-bold">{i + 1}.</span>
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>

        <TabsContent value="tools" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DiceSix size={24} />
                  Chaos Effect Generator
                </CardTitle>
                <CardDescription>
                  Generate random chaos effects for the Chaos Phase
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={handleGenerateChaos} className="mystical-glow w-full">
                  <DiceSix size={20} className="mr-2" />
                  Generate Random Chaos Effect
                </Button>
                {generatedChaosEffect && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-muted/50 rounded-lg border border-accent/30"
                  >
                    <p className="text-sm font-medium">Chaos Effect:</p>
                    <p className="text-sm italic mt-2">{generatedChaosEffect}</p>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Books size={24} />
                  Begin Start Game Emblems
                </CardTitle>
                <CardDescription>
                  Generate three emblems and choose one to start the game
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={handleGenerateEmblems} className="mystical-glow w-full">
                  <Lightning size={20} className="mr-2" />
                  Generate Random Emblems
                </Button>
                {generatedEmblems.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-3"
                  >
                    {generatedEmblems.map((emblem, i) => (
                      <div key={i} className="p-3 bg-muted/50 rounded-lg border border-primary/30">
                        <p className="text-xs font-semibold text-primary mb-1">Emblem {i + 1}:</p>
                        <p className="text-sm italic">{emblem}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>About the 9898-MTG-League</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>
                <strong>9898-MTG-League</strong> is created and managed by <strong>adamf9898</strong>, 
                featuring custom Magic: the Gathering formats and AI-powered league management through <strong>mtgBot</strong>.
              </p>
              <p>
                <strong>mtgBot</strong> is an artificially intelligent assistant specializing in MTG development, 
                possessing proficiency in various programming languages, frameworks, and game development methodologies.
              </p>
              <p>
                The league specializes in custom MTG formats with AI bot training for managing 
                league interactivity, ensuring always-active gameplay experiences.
              </p>
              <div className="border-t border-border pt-3 mt-3">
                <p className="text-xs text-muted-foreground">
                  The 9898-MTG-Chaos-RPG format combines traditional Commander gameplay with 
                  unique chaos mechanics, AI-generated effects, and dynamic emblem systems 
                  to create an epic journey through the MTG multiverse.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
