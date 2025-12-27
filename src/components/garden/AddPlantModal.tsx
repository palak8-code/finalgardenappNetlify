import { useState } from 'react';
import { X, Leaf, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { PlantType } from '@/hooks/useGardenStore';

interface AddPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  plantTypes: PlantType[];
  onAdd: (name: string, plantTypeId: string) => void;
}

export function AddPlantModal({ isOpen, onClose, plantTypes, onAdd }: AddPlantModalProps) {
  const [name, setName] = useState('');
  const [selectedType, setSelectedType] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && selectedType) {
      onAdd(name.trim(), selectedType);
      setName('');
      setSelectedType('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-lifted w-full max-w-md max-h-[90vh] overflow-hidden animate-grow">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Leaf className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-xl font-display font-semibold">Add New Plant</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="space-y-2">
            <Label htmlFor="plantName">Plant Name</Label>
            <Input
              id="plantName"
              placeholder="e.g., My Monstera"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-3">
            <Label>Plant Type</Label>
            <div className="grid grid-cols-2 gap-2">
              {plantTypes.map(type => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`
                    relative p-3 rounded-xl border-2 text-left transition-all duration-200
                    ${selectedType === type.id 
                      ? 'border-primary bg-primary/5 shadow-soft' 
                      : 'border-border hover:border-primary/30 hover:bg-secondary/50'
                    }
                  `}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{type.icon}</span>
                    <span className="font-medium text-sm">{type.name}</span>
                  </div>
                  
                  {selectedType === type.id && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="garden" 
              className="flex-1"
              disabled={!name.trim() || !selectedType}
            >
              Add Plant
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
