import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/but
import { X, Sparkle } from '@phosphor-icons/reac

  cards: ScryfallCard[];
  onClose: () => void;

interface CardWithArt extends S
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
    }

  const getColorGradient = (card: ScryfallCard): string => {
    const manaCost = card.card_faces?.[0]?.mana_cost || card.mana_cost || '';

    
        initial={{ opacity: 0 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        <motion.div
          animate={{ scale: 1, opacity: 1 }}

          onClick={(e) => e.st
          <div className="h-full flex flex-col gap-4">
     

              >
              </motion.h2>
     

              >
    

              <div className="flex flex-col gap-4">
                  Card {currentIndex + 1} of {c
                
                  <div className="grid grid-cols-4 md:grid-cols-5 gap-3 p-2">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
      
                        onClick={() => setCurrentIndex(idx)}
    

                      >

                              src={card.generated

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






























































































































