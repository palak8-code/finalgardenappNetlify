import { FileText, User, Clock, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuditLogs } from '@/hooks/useAdminData';
import { format } from 'date-fns';

const actionColors: Record<string, string> = {
  create: 'bg-green-500/10 text-green-600',
  update: 'bg-blue-500/10 text-blue-600',
  delete: 'bg-red-500/10 text-red-600',
  login: 'bg-purple-500/10 text-purple-600',
  logout: 'bg-gray-500/10 text-gray-600',
  toggle_admin: 'bg-amber-500/10 text-amber-600',
};

const entityIcons: Record<string, React.ReactNode> = {
  user: <User className="h-4 w-4" />,
  plant: <Activity className="h-4 w-4" />,
  activity: <Activity className="h-4 w-4" />,
  plant_type: <Activity className="h-4 w-4" />,
  activity_type: <Activity className="h-4 w-4" />,
};

export function AdminAuditLogs() {
  const { data: logs, isLoading } = useAuditLogs();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="h-4 bg-muted rounded w-3/4 mb-2" />
              <div className="h-3 bg-muted rounded w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!logs || logs.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Audit Logs</h3>
          <p className="text-muted-foreground">
            Audit logs will appear here when actions are performed.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-display font-semibold">Audit Logs</h2>
        <Badge variant="secondary" className="ml-auto">
          {logs.length} entries
        </Badge>
      </div>

      <ScrollArea className="h-[600px]">
        <div className="space-y-3 pr-4">
          {logs.map((log) => (
            <Card key={log.id} className="transition-all hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    {entityIcons[log.entity_type] || <FileText className="h-4 w-4" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge 
                        variant="secondary" 
                        className={actionColors[log.action] || 'bg-muted'}
                      >
                        {log.action.replace('_', ' ')}
                      </Badge>
                      <span className="text-sm font-medium text-foreground">
                        {log.entity_type.replace('_', ' ')}
                      </span>
                    </div>
                    
                    {log.details && (
                      <p className="text-sm text-muted-foreground truncate">
                        {typeof log.details === 'object' 
                          ? JSON.stringify(log.details) 
                          : log.details}
                      </p>
                    )}
                    
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {log.user_id.substring(0, 8)}...
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {format(new Date(log.created_at), 'MMM d, yyyy HH:mm')}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
