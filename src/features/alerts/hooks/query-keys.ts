/**
 * Alerts Module - Query Keys
 * 
 * Claves centralizadas para React Query
 */

import type { AlertFilters, AlertCategory, AlertSeverity, AlertStatus } from '../types'

export const alertKeys = {
  all: ['alerts'] as const,
  
  lists: () => [...alertKeys.all, 'list'] as const,
  list: (
    companyId: string,
    filters?: AlertFilters
  ) => [...alertKeys.lists(), companyId, filters] as const,
  
  actives: (companyId: string) =>
    [...alertKeys.all, 'active', companyId] as const,
    
  criticals: (companyId: string) =>
    [...alertKeys.all, 'critical', companyId] as const,
  
  details: () => [...alertKeys.all, 'detail'] as const,
  detail: (id: string, companyId: string) =>
    [...alertKeys.details(), id, companyId] as const,
  
  stats: (companyId: string) =>
    [...alertKeys.all, 'stats', companyId] as const,
  
  byCategory: (companyId: string, category: AlertCategory) =>
    [...alertKeys.all, 'by-category', companyId, category] as const,
    
  bySeverity: (companyId: string, severity: AlertSeverity) =>
    [...alertKeys.all, 'by-severity', companyId, severity] as const,
    
  byStatus: (companyId: string, status: AlertStatus) =>
    [...alertKeys.all, 'by-status', companyId, status] as const,
}
