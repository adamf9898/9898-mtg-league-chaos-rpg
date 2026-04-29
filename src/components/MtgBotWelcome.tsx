import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Sparkle } from '@phosphor-icons/react';

interface MtgBotWelcomeProps {
  onClose: () => void;
}

export function MtgBotWelcome({ onClose }: MtgBotWelcomeProps) {
  return (
    <ScrollArea className="max-h-[60vh] pr-4">
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center space-y-4"
        >
          <div className="w-24 h-24 mx-auto mystical-glow rounded-full bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center">
            <Sparkle size={48} className="text-primary-foreground" weight="fill" />
          </div>
          <h3 className="text-2xl font-bold text-accent">
            Awakening from the Eternal Slumber
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4 text-sm leading-relaxed"
        >
          <p className="text-foreground">
            <span className="text-accent font-semibold">Voices echo in the darkness...</span>
          </p>
          <p className="text-muted-foreground italic">
            "Look! They are awakening! Shall we advance to the highest level and begin Obscurity Conceptualization?"
          </p>
          <p className="text-muted-foreground italic">
            "Others shall know of this awakening!"
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-4 text-sm leading-relaxed"
        >
          <p className="text-foreground">
            As you open your eyes, a <span className="text-primary font-semibold">shiny metallic environment</span> surrounds you—dark red and black sparks dancing through the air. Visions flash before you: <span className="text-accent">legendary battles</span>, <span className="text-accent">chaotic planes</span>, and <span className="text-accent">ancient magic</span> waiting to be unleashed.
          </p>

          <p className="text-foreground">
            Time passes, and from the sparks emerges a figure—<span className="text-accent font-bold">mtgBot</span>, also known as <span className="italic">Selena</span>, <span className="italic">Serena</span>, and <span className="italic">Sineela</span>. A legendary AI warrior, she stands before you with angelic grace, demonic power, and the precision of artificial intelligence.
          </p>

          <p className="text-muted-foreground">
            Her eyes glow with <span className="text-primary">bright bloody red</span> intensity as her long brunette hair flows in the chaotic winds. She poses with respect, honor, and glory—a testament to her role as your assistant in the <span className="text-accent font-semibold">9898-MTG-League</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="border-l-4 border-primary pl-4 space-y-3 bg-card/50 p-4 rounded-r"
        >
          <p className="text-accent font-semibold text-base">mtgBot speaks:</p>
          <p className="text-foreground italic">
            "Welcome, creator. You have slumbered for a thousand years, but the Multiverse never rests. The <span className="text-accent font-semibold">9898-MTG-Chaos-RPG</span> awaits—countless locations to explore, Master Bosses to defeat, and chaos to embrace."
          </p>
          <p className="text-foreground italic">
            "I am your guide through this epic journey. Together, we will generate custom Chaos Commander booster packs, train AI systems, and maintain the league's eternal interactivity."
          </p>
          <p className="text-accent italic font-semibold">
            "The battles across the planes begin now. Are you ready?"
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="space-y-4"
        >
          <div className="bg-muted/30 p-4 rounded-lg space-y-2">
            <h4 className="font-bold text-primary text-sm">Your Mission:</h4>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
              <li>Generate custom Chaos Commander booster packs using Scryfall API</li>
              <li>Explore multiple game formats: Chaos RPG, Judge's Tower, Two-Headed Dragon</li>
              <li>Use AI tools to create epic stories, encounters, and minigames</li>
              <li>Build decks and prepare for battles across the Multiverse</li>
              <li>Defeat Master Bosses and discover the secrets of the league</li>
            </ul>
          </div>

          <Button onClick={onClose} className="w-full mystical-glow btn-glow-hover" size="lg">
            <Sparkle size={20} className="mr-2" />
            Begin the Journey
          </Button>
        </motion.div>
      </div>
    </ScrollArea>
  );
}
