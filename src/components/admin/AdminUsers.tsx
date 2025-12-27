import { useState } from 'react';
import { Users, Shield, ShieldOff, Loader2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAdminUsers, useToggleAdminRole, useDeleteUser } from '@/hooks/useAdminData';
import type { UserProfile } from '@/types/admin';

export function AdminUsers() {
  const { toast } = useToast();
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  
  const { data: users = [], isLoading } = useAdminUsers();
  const toggleAdminMutation = useToggleAdminRole();
  const deleteUserMutation = useDeleteUser();

  const toggleAdmin = async (user: UserProfile) => {
    setActionLoading(user.user_id);
    
    try {
      await toggleAdminMutation.mutateAsync({ 
        userId: user.user_id, 
        isCurrentlyAdmin: user.isAdmin 
      });
      
      toast({
        title: user.isAdmin ? 'Admin role removed' : 'Admin role added',
        description: user.isAdmin 
          ? `${user.email} is no longer an admin.`
          : `${user.email} is now an admin.`,
      });
    } catch (error: any) {
      toast({
        title: `Error ${user.isAdmin ? 'removing' : 'adding'} admin role`,
        description: error.message,
        variant: 'destructive',
      });
    }
    
    setActionLoading(null);
  };

  const deleteUser = async (user: UserProfile) => {
    if (!confirm(`Are you sure you want to delete ${user.email}? This cannot be undone.`)) {
      return;
    }

    setActionLoading(user.user_id);
    
    try {
      await deleteUserMutation.mutateAsync(user.user_id);
      toast({
        title: 'User deleted',
        description: `${user.email} has been removed.`,
      });
    } catch (error: any) {
      toast({
        title: 'Error deleting user',
        description: error.message,
        variant: 'destructive',
      });
    }
    
    setActionLoading(null);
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
          <Users className="h-5 w-5 text-primary" />
          Manage Users ({users.length})
        </h2>
      </div>

      {users.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-8 text-center">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No users found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-card rounded-xl border border-border p-4 flex items-center justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{user.email}</span>
                  {user.isAdmin && (
                    <Badge variant="default" className="bg-primary/20 text-primary">
                      Admin
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Joined {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleAdmin(user)}
                  disabled={actionLoading === user.user_id}
                >
                  {actionLoading === user.user_id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : user.isAdmin ? (
                    <>
                      <ShieldOff className="h-4 w-4" />
                      Remove Admin
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4" />
                      Make Admin
                    </>
                  )}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => deleteUser(user)}
                  disabled={actionLoading === user.user_id}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
