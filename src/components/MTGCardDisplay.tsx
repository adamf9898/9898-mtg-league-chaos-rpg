import { ScryfallCard } from '@/lib/types';
import { getCardImageUrl, getCardName, getRarityColor } from '@/lib/scryfall';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';

interface MTGCardDisplayProps {
  card: ScryfallCard;
  index?: number;
}

export function MTGCardDisplay({ card, index = 0 }: MTGCardDisplayProps) {
  const imageUrl = getCardImageUrl(card);
  const cardName = getCardName(card);
  const rarityColor = getRarityColor(card.rarity);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="card-reveal"
    >
      <Card className="overflow-hidden hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 hover:-translate-y-1 border-border/50">
        <CardContent className="p-0">
          {imageUrl ? (
            <div className="relative">
              <img
                src={imageUrl}
                alt={cardName}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <Badge className={`${rarityColor} bg-black/60 backdrop-blur-sm`}>
                  {card.rarity}
                </Badge>
              </div>
            </div>
          ) : (
            <div className="aspect-[5/7] bg-card flex flex-col items-center justify-center p-4 text-center space-y-2">
              <h3 className="font-semibold text-lg">{cardName}</h3>
              <p className="text-xs text-muted-foreground">{card.type_line}</p>
              <Badge className={rarityColor}>{card.rarity}</Badge>
              {card.set_name && (
                <p className="text-xs text-muted-foreground mt-2">{card.set_name}</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
