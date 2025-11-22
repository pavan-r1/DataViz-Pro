'use client';

import * as React from 'react';
import type { HistoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface HistoryPanelProps {
  history: HistoryItem[];
  onLoadHistory: (id: string) => void;
  onClearHistory: () => void;
  currentId: string | null;
}

export function HistoryPanel({ history, onLoadHistory, onClearHistory, currentId }: HistoryPanelProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-2 mb-2">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4"/>
          <h3 className="text-sm font-semibold">History</h3>
        </div>
        {history.length > 0 && (
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClearHistory}>
             <Trash2 className="w-4 h-4"/>
             <span className="sr-only">Clear History</span>
          </Button>
        )}
      </div>
      <div className="flex-grow">
          {history.length > 0 ? (
            <ScrollArea className="h-[200px] md:h-full">
              <div className="flex flex-col gap-2 pr-4">
                {history.map((item) => (
                  <Button
                    key={item.id}
                    variant={item.id === currentId ? 'secondary' : 'ghost'}
                    className="w-full justify-start h-auto py-2"
                    onClick={() => onLoadHistory(item.id)}
                  >
                    <div className="flex flex-col items-start text-left">
                      <p className="text-sm font-medium truncate" title={item.name}>{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </Button>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center text-sm text-muted-foreground p-4">
              No previous uploads.
            </div>
          )}
      </div>
    </div>
  );
}
