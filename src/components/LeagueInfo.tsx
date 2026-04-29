import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Badge } from './ui/badge';
import { Scroll, Users, Sparkle, Lightning } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

export function LeagueInfo() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h2 className="text-3xl md:text-4xl font-bold epic-text-gradient">
          About the 9898-MTG-League
        </h2>
        <p className="text-muted-foreground">
          Created by adamf9898 • Managed by mtgBot AI
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-primary/30 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkle className="text-accent" size={24} />
                League Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>
                The <span className="text-accent font-semibold">9898-MTG-League</span> specializes in custom MTG formats and AI bot training for managing the league to ensure constant interactivity.
              </p>
              <p className="text-muted-foreground">
                Born from a passion for Magic: The Gathering, the league focuses on preparing members for the chaotic battles that lie ahead through the innovative <span className="text-primary font-semibold">9898-MTG-Chaos-RPG</span> format.
              </p>
              <p className="text-muted-foreground">
                Members explore countless locations throughout the Multiverse, engaging in action, adventure, and chaotic RPG gameplay while discovering encounters, challenges, quests, allies, enemies, and more.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-secondary/30 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightning className="text-primary" size={24} />
                mtgBot (AI Assistant)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>
                <span className="text-accent font-semibold">mtgBot</span> is an artificially intelligent character specializing in Magic: The Gathering development with proficiency in various programming languages, frameworks, and development methodologies.
              </p>
              <p className="text-muted-foreground">
                Also known as <span className="italic">Selena</span> (angelic traits), <span className="italic">Serena</span> (human traits), and <span className="italic">Sineela</span> (demonic traits), mtgBot provides guidance, resources, and a unique game experience.
              </p>
              <p className="text-muted-foreground">
                Her primary role is to always manage and develop web applications for the league, ensuring a seamless and engaging experience for all participants with advanced knowledge of MTG rules, strategies, and card interactions.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scroll className="text-primary" size={24} />
              Starting Inventory
            </CardTitle>
            <CardDescription>
              What you receive when claiming your starting inventory in the 9898-MTG-Chaos-RPG
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">Mana Link</span>
                  <Badge variant="secondary">x10</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Represents your health (heart) outside of duels and your starting life inside duels
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-accent">Gold Coins</span>
                  <Badge variant="secondary">x150</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Currency with many different forms and uses throughout the league
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-accent">Haggler's Amulets</span>
                  <Badge variant="secondary">x2</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Used to restock shops and stores; two can be used anywhere to restock inventory
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-accent">Energy</span>
                  <Badge variant="secondary">x2</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Used to explore when moving on game boards and maps
                </p>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg space-y-2 md:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">Chaos Commander Booster Packs</span>
                  <Badge variant="secondary">x6</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Each pack contains: 2 random common cards per color (W, U, B, R, G), 2 random uncommon cards, 1 random card, 1 random rare or mythic card, and 1 random legendary creature card
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="border-accent/20">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="what-is-chaos-rpg">
                <AccordionTrigger>What is 9898-MTG-Chaos-RPG?</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    9898-MTG-Chaos-RPG is an epic action, adventure, chaotic RPG based on Magic: The Gathering. As a team, players explore many locations throughout battles of the Multiverse, discovering encounters, challenges, quests, enemies, allies, weapons, spells, AI Bots, NPCs, and MTG customs.
                  </p>
                  <p>
                    The main goal is defeating all of the Master Bosses while embracing the chaos that ensues along the way.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="how-to-generate-packs">
                <AccordionTrigger>How do I generate booster packs?</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Navigate to the <span className="font-semibold">Generator</span> tab, configure your card slots using Scryfall syntax, and click <span className="font-semibold text-primary">Generate Pack</span>.
                  </p>
                  <p>
                    You can save custom configurations as templates for reuse or load from existing templates.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="scryfall-syntax">
                <AccordionTrigger>What is Scryfall syntax?</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Scryfall syntax is a powerful query language for searching Magic: The Gathering cards. Examples:
                  </p>
                  <ul className="list-disc list-inside space-y-1 font-mono text-xs">
                    <li>r=c c:w (Common white cards)</li>
                    <li>t:legendary t:creature (Legendary creatures)</li>
                    <li>f:commander (Commander format legal)</li>
                    <li>(r=r OR r=m) (Rare or mythic)</li>
                  </ul>
                  <p className="text-xs pt-2">
                    Learn more at <a href="https://scryfall.com/docs/syntax" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">scryfall.com/docs/syntax</a>
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ai-tools">
                <AccordionTrigger>How do I use the AI tools?</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Navigate to the <span className="font-semibold">AI Tools</span> tab to access powerful content generation features:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li><span className="font-semibold">Generate Epic Story</span> - Create immersive narrative introductions</li>
                    <li><span className="font-semibold">Generate Minigame</span> - Design custom MTG formats with unique mechanics</li>
                    <li><span className="font-semibold">Generate Encounter</span> - Create boss battles and challenges</li>
                    <li><span className="font-semibold">mtgBot Dialogue</span> - Get strategic advice from your AI assistant</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="game-formats">
                <AccordionTrigger>What game formats are available?</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  <p>
                    The league features several custom formats:
                  </p>
                  <ul className="list-disc list-inside space-y-1 mt-2">
                    <li><span className="font-semibold text-primary">Chaos Commander</span> - Custom Commander with chaos phase and AI-generated emblems</li>
                    <li><span className="font-semibold text-accent">Chaos scryfallRegEx Draft</span> - Draft using Scryfall query prompts</li>
                    <li><span className="font-semibold">Booster Draft / Sealed Draft</span> - Traditional draft formats</li>
                    <li><span className="font-semibold">Judge's Tower</span> - Rules challenge format</li>
                    <li><span className="font-semibold">Two-Headed Dragon</span> - Team-based gameplay</li>
                  </ul>
                  <p className="mt-2">
                    View full details in the <span className="font-semibold">Game Formats</span> tab.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-muted/30 border-muted">
          <CardContent className="pt-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              The 9898-MTG-League is a passion project created to maintain constant MTG interactivity and prepare members for the chaos within.
            </p>
            <p className="text-xs text-muted-foreground italic">
              "Knowledge of good in hope of a good report, learning to manage the knowledge of evil by preparing for what is to come." - adamf9898
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
