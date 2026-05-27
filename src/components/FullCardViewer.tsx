import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X } from '@phosphor-icons/react';
import { ScryfallCard } from '@/lib/types';
import { getCardImageUrl, getCardName } from '@/lib/scryfall';
import { motion, AnimatePresence } from 'framer-motion';

interface FullCardViewerProps {
  cards: ScryfallCard[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function FullCardViewer({ cards, isOpen, onClose, title = 'Generated Pack' }: FullCardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isOpen && cards.length > 0) {
      setCurrentIndex(0);
    }
  }, [isOpen, cards]);

  if (!isOpen) return null;

  const currentCard = cards[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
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
                    Card {currentIndex + 1} of {cards.length}
                  </div>
                  
                  <ScrollArea className="flex-1">
                    <div className="grid grid-cols-4 md:grid-cols-5 gap-3 p-2">
                      {cards.map((card, idx) => (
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
                            <img
                              src={getCardImageUrl(card) || ''}
                              alt={getCardName(card)}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>

                <div className="flex items-center justify-center">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-2xl w-full"
                  >
                    <img
                      src={getCardImageUrl(currentCard) || ''}
                      alt={getCardName(currentCard)}
                      className="w-full h-auto rounded-xl shadow-2xl mystical-glow"
                    />
                    <div className="mt-6 text-center space-y-2">
                      <h3 className="text-2xl font-bold epic-text-gradient">
                        {getCardName(currentCard)}
                      </h3>
                      <p className="text-muted-foreground">{currentCard.type_line}</p>
                      <p className="text-sm text-muted-foreground/80">
                        {currentCard.set_name} • {currentCard.rarity}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
