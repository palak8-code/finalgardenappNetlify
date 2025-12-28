import { useState } from 'react';
import { Droplets, Plus, Trash2, Loader2, Pencil, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  useAdminActivityTypes, 
  useCreateActivityType, 
  useUpdateActivityType, 
  useDeleteActivityType 
} from '@/hooks/useAdminData';
import type { ActivityType } from '@/types/admin';
import { activityTypeSchema, validateInput } from '@/lib/validation';

export function AdminActivityTypes() {
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('💧');
  const [newColor, setNewColor] = useState('blue');
  const [editName, setEditName] = useState('');
  const [editIcon, setEditIcon] = useState('');
  const [editColor, setEditColor] = useState('');

  const { data: activityTypes = [], isLoading } = useAdminActivityTypes();
  const createMutation = useCreateActivityType();
  const updateMutation = useUpdateActivityType();
  const deleteMutation = useDeleteActivityType();

  const handleAdd = async () => {
    const validation = validateInput(activityTypeSchema, { 
      name: newName, 
      icon: newIcon,
      color: newColor 
    });
    
    if (validation.error) {
      toast({
        title: 'Validation Error',
        description: validation.error,
        variant: 'destructive',
      });
      return;
    }

    const validData = validation.data!;
    setActionLoading(true);
    try {
      await createMutation.mutateAsync({ 
        name: validData.name, 
        icon: validData.icon, 
        color: validData.color 
      });
      toast({
        title: 'Activity type added',
        description: `${validData.name} has been created.`,
      });
      setNewName('');
      setNewIcon('💧');
      setNewColor('blue');
      setIsAdding(false);
    } catch (error: any) {
      toast({
        title: 'Error adding activity type',
        description: error.message,
        variant: 'destructive',
      });
    }
    setActionLoading(false);
  };

  const handleUpdate = async (id: string) => {
    const validation = validateInput(activityTypeSchema, { 
      name: editName, 
      icon: editIcon,
      color: editColor 
    });
    
    if (validation.error) {
      toast({
        title: 'Validation Error',
        description: validation.error,
        variant: 'destructive',
      });
      return;
    }

    const validData = validation.data!;
    setActionLoading(true);
    try {
      await updateMutation.mutateAsync({ 
        id, 
        name: validData.name, 
        icon: validData.icon, 
        color: validData.color 
      });
      toast({
        title: 'Activity type updated',
      });
      setEditingId(null);
    } catch (error: any) {
      toast({
        title: 'Error updating activity type',
        description: error.message,
        variant: 'destructive',
      });
    }
    setActionLoading(false);
  };

  const handleDelete = async (activityType: ActivityType) => {
    if (!confirm(`Are you sure you want to delete "${activityType.name}"?`)) return;

    setActionLoading(true);
    try {
      await deleteMutation.mutateAsync(activityType.id);
      toast({
        title: 'Activity type deleted',
      });
    } catch (error: any) {
      toast({
        title: 'Error deleting activity type',
        description: error.message,
        variant: 'destructive',
      });
    }
    setActionLoading(false);
  };

  const startEditing = (activityType: ActivityType) => {
    setEditingId(activityType.id);
    setEditName(activityType.name);
    setEditIcon(activityType.icon);
    setEditColor(activityType.color);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-display font-semibold flex items-center gap-2">
          <Droplets className="h-5 w-5 text-garden-water" />
          Activity Types ({activityTypes.length})
        </h2>
        <Button variant="water" size="sm" onClick={() => setIsAdding(true)} disabled={isAdding}>
          <Plus className="h-4 w-4" />
          Add Type
        </Button>
      </div>

      {/* Add new form */}
      {isAdding && (
        <div className="bg-card rounded-xl border border-garden-water/30 p-4 space-y-3">
          <div className="flex gap-3">
            <Input
              placeholder="Icon"
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              className="w-20"
            />
            <Input
              placeholder="Activity name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1"
            />
            <Input
              placeholder="Color"
              value={newColor}
              onChange={(e) => setNewColor(e.target.value)}
              className="w-24"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button variant="water" size="sm" onClick={handleAdd} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Add'}
            </Button>
          </div>
        </div>
      )}

      {/* List */}
      <div className="space-y-2">
        {activityTypes.map((activityType) => (
          <div
            key={activityType.id}
            className="bg-card rounded-xl border border-border p-3 flex items-center justify-between"
          >
            {editingId === activityType.id ? (
              <div className="flex-1 flex gap-2 items-center">
                <Input
                  value={editIcon}
                  onChange={(e) => setEditIcon(e.target.value)}
                  className="w-16"
                />
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1"
                />
                <Input
                  value={editColor}
                  onChange={(e) => setEditColor(e.target.value)}
                  className="w-24"
                />
                <Button variant="ghost" size="icon" onClick={() => setEditingId(null)}>
                  <X className="h-4 w-4" />
                </Button>
                <Button variant="water" size="icon" onClick={() => handleUpdate(activityType.id)} disabled={actionLoading}>
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{activityType.icon}</span>
                  <span className="font-medium">{activityType.name}</span>
                  <span className="text-sm text-muted-foreground">({activityType.color})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={() => startEditing(activityType)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(activityType)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
