import { useState, useEffect } from 'react';
import { ScryfallCard } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Sparkle } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';

interface FullCardViewerProps {
  cards: ScryfallCard[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

interface CardWithArt extends ScryfallCard {
  generatedArtUrl?: string;
  isGenerating?: boolean;
}

export function FullCardViewer({ cards, isOpen, onClose, title = 'Generated Pack' }: FullCardViewerProps) {
  const [cardsWithArt, setCardsWithArt] = useState<CardWithArt[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isOpen && cards.length > 0) {
      setCardsWithArt(cards.map(card => ({ ...card, isGenerating: false })));
      setCurrentIndex(0);
    }
  }, [isOpen, cards]);

  const getColorGradient = (card: ScryfallCard): string => {
    const manaCost = card.card_faces?.[0]?.mana_cost || card.mana_cost || '';
    const colors: string[] = [];
    
    if (manaCost.includes('W')) colors.push('oklch(0.95 0.01 90)');
    if (manaCost.includes('U')) colors.push('oklch(0.55 0.18 240)');
    if (manaCost.includes('B')) colors.push('oklch(0.25 0.02 0)');
    if (manaCost.includes('R')) colors.push('oklch(0.55 0.25 30)');
    if (manaCost.includes('G')) colors.push('oklch(0.55 0.20 140)');

    if (colors.length === 0) {
      return 'linear-gradient(135deg, oklch(0.30 0.05 0), oklch(0.20 0.03 0))';
    }

    if (colors.length === 1) {
      return `linear-gradient(135deg, ${colors[0]}, oklch(0.20 0.03 0))`;
    }

    return `linear-gradient(135deg, ${colors.join(', ')})`;
  };

  const getRarityGlow = (rarity: string): string => {
    const rarityMap: Record<string, string> = {
      common: '0 0 20px oklch(0.6 0.1 0 / 0.3)',
      uncommon: '0 0 30px oklch(0.65 0.20 220 / 0.4), 0 0 50px oklch(0.65 0.20 220 / 0.2)',
      rare: '0 0 40px oklch(0.75 0.25 60 / 0.5), 0 0 70px oklch(0.75 0.25 60 / 0.3)',
      mythic: '0 0 50px oklch(0.65 0.30 20 / 0.6), 0 0 90px oklch(0.65 0.30 20 / 0.4)',
    };
    return rarityMap[rarity.toLowerCase()] || rarityMap.common;
  };

  if (!isOpen || cardsWithArt.length === 0) return null;

  const currentCard = cardsWithArt[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="absolute inset-4 md:inset-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-full flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-3xl md:text-4xl font-bold epic-text-gradient"
              >
                {title}
              </motion.h2>
              <Button
                variant="outline"
                size="icon"
                onClick={onClose}
                className="mystical-glow hover:accent-glow transition-all"
              >
                <X size={28} />
              </Button>
            </div>

            <div className="flex-1 grid md:grid-cols-2 gap-6 overflow-hidden">
              <div className="flex flex-col gap-4">
                <div className="text-center text-muted-foreground font-medium">
                  Card {currentIndex + 1} of {cardsWithArt.length}
                </div>
                
                <ScrollArea className="flex-1">
                  <div className="grid grid-cols-4 md:grid-cols-5 gap-3 p-2">
                    {cardsWithArt.map((card, idx) => (
                      <motion.div
                        key={`${card.id}-${idx}`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.1, y: -4 }}
                        onClick={() => setCurrentIndex(idx)}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentIndex
                            ? 'border-primary mystical-glow scale-110'
                            : 'border-border/30 hover:border-accent/50'
                        }`}
                      >
                        <div className="aspect-[5/7] relative bg-gradient-to-br from-card to-muted">
                          {card.generatedArtUrl ? (
                            <img
                              src={card.generatedArtUrl}
                              alt={card.name}
                              className="w-full h-full object-cover"
                            />
                          ) : card.isGenerating ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Sparkle className="animate-spin text-accent" size={24} />
                            </div>
                          ) : (
                            <img
                              src={
                                card.image_uris?.normal ||
                                card.image_uris?.small ||
                                card.card_faces?.[0]?.image_uris?.normal ||
                                ''
                              }
                              alt={card.name}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              <div className="flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                    className="relative w-full max-w-md aspect-[5/7]"
                    style={{
                      boxShadow: getRarityGlow(currentCard.rarity),
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-2xl overflow-hidden"
                      style={{
                        background: getColorGradient(currentCard),
                      }}
                    >
                      {currentCard.generatedArtUrl ? (
                        <div className="relative w-full h-full">
                          <img
                            src={currentCard.generatedArtUrl}
                            alt={currentCard.name}
                            className="w-full h-full object-cover"
                          />
                          
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-6 pt-20">
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-[--font-heading]">
                              {currentCard.card_faces?.[0]?.name || currentCard.name}
                            </h3>
                            <div className="flex items-center gap-3 text-sm mb-3">
                              <span className="text-white/80 font-mono">
                                {currentCard.mana_cost || currentCard.card_faces?.[0]?.mana_cost || ''}
                              </span>
                              <span className="text-accent font-semibold uppercase tracking-wider">
                                {currentCard.rarity}
                              </span>
                            </div>
                            <p className="text-white/90 text-sm font-medium mb-2">
                              {currentCard.card_faces?.[0]?.type_line || currentCard.type_line}
                            </p>
                            <ScrollArea className="max-h-32">
                              <p className="text-white/80 text-xs leading-relaxed">
                                {currentCard.card_faces?.[0]?.oracle_text || currentCard.oracle_text || ''}
                              </p>
                            </ScrollArea>
                            <p className="text-white/60 text-xs mt-3 italic">
                              {currentCard.set_name}
                            </p>
                          </div>
                        </div>
                      ) : currentCard.isGenerating ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                          <Sparkle className="animate-spin text-accent pulse-glow" size={64} />
                          <p className="text-white text-lg font-medium">Generating Art...</p>
                          <p className="text-white/70 text-sm text-center px-8">
                            Creating epic artwork for {currentCard.name}
                          </p>
                        </div>
                      ) : (
                        <img
                          src={
                            currentCard.image_uris?.large ||
                            currentCard.image_uris?.normal ||
                            currentCard.card_faces?.[0]?.image_uris?.large ||
                            currentCard.card_faces?.[0]?.image_uris?.normal ||
                            ''
                          }
                          alt={currentCard.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="btn-glow-hover"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentIndex(prev => Math.min(cardsWithArt.length - 1, prev + 1))}
                disabled={currentIndex === cardsWithArt.length - 1}
                className="btn-glow-hover"
              >
                Next
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
