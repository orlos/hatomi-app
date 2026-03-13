/**
 * Dashboard Module - Query Keys
 * 
 * Hierarchical query keys for React Query
 */

export const dashboardKeys = {
  all: ['dashboard'] as const,
  
  // Main stats
  stats: (companyId: string) => 
    [...dashboardKeys.all, 'stats', companyId] as const,
  
  // Module summaries
  production: (companyId: string) => 
    [...dashboardKeys.all, 'production', companyId] as const,
  
  reproduction: (companyId: string) => 
    [...dashboardKeys.all, 'reproduction', companyId] as const,
  
  health: (companyId: string) => 
    [...dashboardKeys.all, 'health', companyId] as const,
  
  inventory: (companyId: string) => 
    [...dashboardKeys.all, 'inventory', companyId] as const,
  
  movements: (companyId: string) => 
    [...dashboardKeys.all, 'movements', companyId] as const,
  
  // Alerts
  criticalAlerts: (companyId: string) => 
    [...dashboardKeys.all, 'critical-alerts', companyId] as const,
}
