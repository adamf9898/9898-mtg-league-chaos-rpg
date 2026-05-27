import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ScryfallCard } from '@/lib/types';
import { getCardImageUrl, getCardName } from '@/lib/scryfall';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CaretLeft, CaretRight } from '@phosphor-icons/react';

interface FullCardViewerProps {
  cards: ScryfallCard[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function FullCardViewer({ cards, isOpen, onClose, title = 'Card Viewer' }: FullCardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'ArrowLeft') {
        setCurrentIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex(prev => Math.min(cards.length - 1, prev + 1));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, cards.length, onClose]);

  if (!isOpen || cards.length === 0) return null;

  const currentCard = cards[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-card border-2 border-primary/50 rounded-lg shadow-2xl mystical-glow max-w-6xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <motion.h2
                key={currentIndex}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold epic-text-gradient"
              >
                {title}
              </motion.h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="hover:bg-destructive/20"
              >
                <X size={24} />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>
                  Card {currentIndex + 1} of {cards.length}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                    disabled={currentIndex === 0}
                  >
                    <CaretLeft size={16} />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentIndex(prev => Math.min(cards.length - 1, prev + 1))}
                    disabled={currentIndex === cards.length - 1}
                  >
                    <CaretRight size={16} />
                  </Button>
                </div>
              </div>

              <ScrollArea className="h-[60vh]">
                <div className="flex gap-4 mb-6 pb-4 overflow-x-auto">
                  {cards.map((card, idx) => (
                    <motion.div
                      key={`${card.id}-${idx}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ delay: idx * 0.02 }}
                      onClick={() => setCurrentIndex(idx)}
                      className={`cursor-pointer rounded-lg border-2 transition-all flex-shrink-0 ${
                        idx === currentIndex
                          ? 'border-accent shadow-lg scale-105 mystical-glow'
                          : 'border-border/30 hover:border-accent/50'
                      }`}
                    >
                      <img
                        src={getCardImageUrl(card) || ''}
                        alt={getCardName(card)}
                        className="w-20 h-28 object-cover rounded"
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-center">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 text-center"
                  >
                    <img
                      src={getCardImageUrl(currentCard) || ''}
                      alt={getCardName(currentCard)}
                      className="max-w-md w-full mx-auto rounded-lg shadow-2xl mystical-glow"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {getCardName(currentCard)}
                      </h3>
                      <p className="text-sm text-muted-foreground/80">
                        {currentCard.set_name} • {currentCard.set?.toUpperCase()}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
