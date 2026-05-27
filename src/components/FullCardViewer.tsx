import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ScryfallCard } from '@/lib/types';
import { getCardImageUrl, getCardName } from '@/lib/scryfall';
import { motion, AnimatePresence } from 'framer-motion';
  cards: ScryfallCard[]

  title?: string;
  cards: ScryfallCard[];
export function Fu
  onClose: () => void;
  useEffect(() =>
}

export function FullCardViewer({ cards, isOpen, onClose, title = 'Card Viewer' }: FullCardViewerProps) {
          initial={{ opacity: 0 }}

          onClick={
          <motion.div
            animate={{ sc
     
            onClick={(

                <motion.h2

                >

          
                  onC
                >
                </B

                <div className="fl
                    Card {curre
                  
                    <div cl
         
                     
                          transition={{ delay: i
                          onClick={() => setCu
                            idx === currentIn
                              : 'border-border/30 hover:border-accent/50
                        >
                            <img
           
                            />
                        </motion.div>
                    </div>
                </div>
                <div className="flex items-cente
                    key={currentIndex}
                 
                    class
                    <img
                      a
                    />
                      <h3 cla
                      </h3>
                      <p className="text-sm text-muted-foreground/80">
                 
                  </motion.div>
              </div>
          </motion.d

  );


































































