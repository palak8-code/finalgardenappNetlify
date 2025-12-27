import { useState } from 'react';
import { X, Calendar, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Plant, ActivityType } from '@/hooks/useGardenStore';
import { frequencyOptions } from '@/lib/gardenData';

interface AddActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  plants: Plant[];
  activityTypes: ActivityType[];
  onAdd: (plantId: string, activityTypeIds: string[], frequency: string, startDate: string, startTime: string) => void;
}

export function AddActivityModal({ isOpen, onClose, plants, activityTypes, onAdd }: AddActivityModalProps) {
  const [selectedPlantId, setSelectedPlantId] = useState('');
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([]);
  const [frequency, setFrequency] = useState('daily');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');

  if (!isOpen) return null;

  const toggleActivity = (activityId: string) => {
    setSelectedActivityIds(prev =>
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPlantId && selectedActivityIds.length > 0 && startDate && startTime) {
      onAdd(selectedPlantId, selectedActivityIds, frequency, startDate, startTime);
      setSelectedPlantId('');
      setSelectedActivityIds([]);
      setFrequency('daily');
      setStartDate('');
      setStartTime('09:00');
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedPlantId('');
    setSelectedActivityIds([]);
    setFrequency('daily');
    setStartDate('');
    setStartTime('09:00');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-lifted w-full max-w-md max-h-[90vh] overflow-hidden animate-grow">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-garden-water/20 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-garden-water" />
            </div>
            <h2 className="text-xl font-display font-semibold">Schedule Activity</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Plant Selection */}
          <div className="space-y-2">
            <Label>Select Plant</Label>
            <Select value={selectedPlantId} onValueChange={setSelectedPlantId}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Choose a plant..." />
              </SelectTrigger>
              <SelectContent>
                {plants.map(plant => (
                  <SelectItem key={plant.id} value={plant.id}>
                    <div className="flex items-center gap-2">
                      <span>{plant.icon}</span>
                      <span>{plant.name}</span>
                      <span className="text-muted-foreground">({plant.typeName})</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Activity Selection - Multi-select */}
          <div className="space-y-3">
            <Label>Activities (select multiple)</Label>
            <div className="space-y-2">
              {activityTypes.map(activity => {
                const isSelected = selectedActivityIds.includes(activity.id);
                
                return (
                  <button
                    key={activity.id}
                    type="button"
                    onClick={() => toggleActivity(activity.id)}
                    className={`
                      w-full p-3 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-3
                      ${isSelected 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/30'
                      }
                    `}
                  >
                    <span className="text-2xl">{activity.icon}</span>
                    <div className="flex-1">
                      <span className="font-medium">{activity.name}</span>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frequency */}
          <div className="space-y-2">
            <Label>Frequency</Label>
            <Select value={frequency} onValueChange={setFrequency}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {frequencyOptions.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-12"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startTime">Time</Label>
              <Input
                id="startTime"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="h-12"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={handleClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="garden" 
              className="flex-1"
              disabled={!selectedPlantId || selectedActivityIds.length === 0 || !startDate || !startTime}
            >
              Schedule {selectedActivityIds.length > 0 && `(${selectedActivityIds.length})`}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
