import { useState } from 'react';
import { Leaf, Plus, Trash2, Loader2, Pencil, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  useAdminPlantTypes, 
  useCreatePlantType, 
  useUpdatePlantType, 
  useDeletePlantType 
} from '@/hooks/useAdminData';
import type { PlantType } from '@/types/admin';
import { plantTypeSchema, validateInput } from '@/lib/validation';

export function AdminPlantTypes() {
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('🌱');
  const [editName, setEditName] = useState('');
  const [editIcon, setEditIcon] = useState('');

  const { data: plantTypes = [], isLoading } = useAdminPlantTypes();
  const createMutation = useCreatePlantType();
  const updateMutation = useUpdatePlantType();
  const deleteMutation = useDeletePlantType();

  const handleAdd = async () => {
    const validation = validateInput(plantTypeSchema, { 
      name: newName, 
      icon: newIcon 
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
        icon: validData.icon 
      });
      toast({
        title: 'Plant type added',
        description: `${validData.name} has been created.`,
      });
      setNewName('');
      setNewIcon('🌱');
      setIsAdding(false);
    } catch (error: any) {
      toast({
        title: 'Error adding plant type',
        description: error.message,
        variant: 'destructive',
      });
    }
    setActionLoading(false);
  };

  const handleUpdate = async (id: string) => {
    const validation = validateInput(plantTypeSchema, { 
      name: editName, 
      icon: editIcon 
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
        icon: validData.icon 
      });
      toast({
        title: 'Plant type updated',
      });
      setEditingId(null);
    } catch (error: any) {
      toast({
        title: 'Error updating plant type',
        description: error.message,
        variant: 'destructive',
      });
    }
    setActionLoading(false);
  };

  const handleDelete = async (plantType: PlantType) => {
    if (!confirm(`Are you sure you want to delete "${plantType.name}"?`)) return;

    setActionLoading(true);
    try {
      await deleteMutation.mutateAsync(plantType.id);
      toast({
        title: 'Plant type deleted',
      });
    } catch (error: any) {
      toast({
        title: 'Error deleting plant type',
        description: error.message,
        variant: 'destructive',
      });
    }
    setActionLoading(false);
  };

  const startEditing = (plantType: PlantType) => {
    setEditingId(plantType.id);
    setEditName(plantType.name);
    setEditIcon(plantType.icon);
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
          <Leaf className="h-5 w-5 text-primary" />
          Plant Types ({plantTypes.length})
        </h2>
        <Button variant="garden" size="sm" onClick={() => setIsAdding(true)} disabled={isAdding}>
          <Plus className="h-4 w-4" />
          Add Type
        </Button>
      </div>

      {/* Add new form */}
      {isAdding && (
        <div className="bg-card rounded-xl border border-primary/30 p-4 space-y-3">
          <div className="flex gap-3">
            <Input
              placeholder="Icon (emoji)"
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              className="w-20"
            />
            <Input
              placeholder="Plant type name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button variant="garden" size="sm" onClick={handleAdd} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Add'}
            </Button>
          </div>
        </div>
      )}

      {/* List */}
      <div className="space-y-2">
        {plantTypes.map((plantType) => (
          <div
            key={plantType.id}
            className="bg-card rounded-xl border border-border p-3 flex items-center justify-between"
          >
            {editingId === plantType.id ? (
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
                <Button variant="ghost" size="icon" onClick={() => setEditingId(null)}>
                  <X className="h-4 w-4" />
                </Button>
                <Button variant="garden" size="icon" onClick={() => handleUpdate(plantType.id)} disabled={actionLoading}>
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{plantType.icon}</span>
                  <span className="font-medium">{plantType.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={() => startEditing(plantType)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(plantType)}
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
