import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { statsService } from '@/services/admin/statsService';
import { userService } from '@/services/admin/userService';
import { plantTypeService } from '@/services/admin/plantTypeService';
import { activityTypeService } from '@/services/admin/activityTypeService';
import { auditLogService } from '@/services/admin/auditLogService';
import type { CreatePlantTypeInput, UpdatePlantTypeInput, CreateActivityTypeInput, UpdateActivityTypeInput, CreateAuditLogInput } from '@/types/admin';

// Stats
export function useAdminStats() {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: statsService.getDashboardStats,
  });
}

// Users
export function useAdminUsers() {
  return useQuery({
    queryKey: ['admin', 'users'],
    queryFn: userService.getAllUsers,
  });
}

export function useToggleAdminRole() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, isCurrentlyAdmin }: { userId: string; isCurrentlyAdmin: boolean }) =>
      userService.toggleAdminRole(userId, isCurrentlyAdmin),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
  });
}

// Plant Types
export function useAdminPlantTypes() {
  return useQuery({
    queryKey: ['admin', 'plantTypes'],
    queryFn: plantTypeService.getAll,
  });
}

export function useCreatePlantType() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (input: CreatePlantTypeInput) => plantTypeService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'plantTypes'] });
    },
  });
}

export function useUpdatePlantType() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, ...data }: UpdatePlantTypeInput & { id: string }) =>
      plantTypeService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'plantTypes'] });
    },
  });
}

export function useDeletePlantType() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: plantTypeService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'plantTypes'] });
    },
  });
}

// Activity Types
export function useAdminActivityTypes() {
  return useQuery({
    queryKey: ['admin', 'activityTypes'],
    queryFn: activityTypeService.getAll,
  });
}

export function useCreateActivityType() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (input: CreateActivityTypeInput) => activityTypeService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'activityTypes'] });
    },
  });
}

export function useUpdateActivityType() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, ...data }: UpdateActivityTypeInput & { id: string }) =>
      activityTypeService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'activityTypes'] });
    },
  });
}

export function useDeleteActivityType() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: activityTypeService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'activityTypes'] });
    },
  });
}

// Audit Logs
export function useAuditLogs() {
  return useQuery({
    queryKey: ['admin', 'auditLogs'],
    queryFn: auditLogService.getAll,
  });
}

export function useCreateAuditLog() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (input: CreateAuditLogInput) => auditLogService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'auditLogs'] });
    },
  });
}
