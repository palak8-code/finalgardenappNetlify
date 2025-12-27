import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Plant } from '@/hooks/useGardenStore';

interface PlantCardProps {
  plant: Plant;
  onDelete?: (id: string) => void;
}

export function PlantCard({ plant, onDelete }: PlantCardProps) {
  return (
    <div className="group relative bg-card rounded-xl p-4 shadow-soft hover:shadow-lifted transition-all duration-300 border border-border/50 animate-grow">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-garden-leaf-light flex items-center justify-center text-3xl">
          {plant.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{plant.name}</h3>
          <p className="text-sm text-muted-foreground">{plant.typeName}</p>
        </div>
        {onDelete && (
          <Button
            variant="ghost"
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(plant.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
