import { useState } from 'react';
import { SlotConfig } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { validateScryfallQuery } from '@/lib/scryfall';
import { generateRandomQuery, getQueryHelp } from '@/lib/templates';
import { Trash, Plus, Shuffle, Info } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

interface SlotEditorProps {
  slots: SlotConfig[];
  onSlotsChange: (slots: SlotConfig[]) => void;
}

export function SlotEditor({ slots, onSlotsChange }: SlotEditorProps) {
  const [showHelp, setShowHelp] = useState(false);
  
  const queryHelp = getQueryHelp();

  const updateSlot = (id: string, updates: Partial<SlotConfig>) => {
    onSlotsChange(
      slots.map(slot => (slot.id === id ? { ...slot, ...updates } : slot))
    );
  };

  const removeSlot = (id: string) => {
    if (slots.length > 1) {
      onSlotsChange(slots.filter(slot => slot.id !== id));
    }
  };

  const addSlot = () => {
    const newSlot: SlotConfig = {
      id: Date.now().toString(),
      query: 'r=c',
      count: 1,
      label: `Slot ${slots.length + 1}`,
    };
    onSlotsChange([...slots, newSlot]);
  };

  const randomizeSlot = (id: string) => {
    const randomQuery = generateRandomQuery();
    updateSlot(id, { query: randomQuery });
  };

  const validateSlot = (query: string) => {
    return validateScryfallQuery(query);
  };

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Slot Configuration</CardTitle>
          <div className="flex gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowHelp(!showHelp)}
                  >
                    <Info size={20} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Query Syntax Help</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Button onClick={addSlot} size="sm" className="mystical-glow">
              <Plus size={20} className="mr-2" />
              Add Slot
            </Button>
          </div>
        </div>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-2 text-sm bg-muted/50 p-4 rounded-lg"
          >
            <h4 className="font-semibold text-accent">Scryfall Query Syntax:</h4>
            {Object.entries(queryHelp).map(([key, value]) => (
              <div key={key}>
                <span className="font-medium text-primary">{key}:</span>{' '}
                <code className="text-xs bg-black/30 px-1 py-0.5 rounded">{value}</code>
              </div>
            ))}
          </motion.div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {slots.map((slot, index) => {
          const validation = validateSlot(slot.query);
          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 border border-border rounded-lg space-y-3 hover:border-accent/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">
                  Slot {index + 1}
                </Label>
                <div className="flex gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => randomizeSlot(slot.id)}
                        >
                          <Shuffle size={18} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Randomize Query</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  {slots.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSlot(slot.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash size={18} />
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid gap-3">
                <div>
                  <Label htmlFor={`label-${slot.id}`}>Label (Optional)</Label>
                  <Input
                    id={`label-${slot.id}`}
                    value={slot.label || ''}
                    onChange={(e) => updateSlot(slot.id, { label: e.target.value })}
                    placeholder="e.g., Common White Cards"
                  />
                </div>

                <div>
                  <Label htmlFor={`query-${slot.id}`}>Scryfall Query *</Label>
                  <Textarea
                    id={`query-${slot.id}`}
                    value={slot.query}
                    onChange={(e) => updateSlot(slot.id, { query: e.target.value })}
                    placeholder="e.g., r=c c:w"
                    className={`font-mono text-sm ${
                      !validation.valid ? 'border-destructive' : ''
                    }`}
                    rows={2}
                  />
                  {!validation.valid && validation.message && (
                    <p className="text-xs text-destructive mt-1">{validation.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor={`count-${slot.id}`}>Card Count *</Label>
                  <Input
                    id={`count-${slot.id}`}
                    type="number"
                    min="1"
                    max="30"
                    value={slot.count}
                    onChange={(e) =>
                      updateSlot(slot.id, { count: parseInt(e.target.value) || 1 })
                    }
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="outline">{slot.count}x cards</Badge>
                {validation.valid && <Badge className="bg-green-600">Valid Query</Badge>}
              </div>
            </motion.div>
          );
        })}

        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Total Cards: <span className="font-semibold text-foreground">
              {slots.reduce((sum, slot) => sum + slot.count, 0)}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
