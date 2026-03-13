/**
 * Reports Hooks
 * 
 * React Query hooks para gestión de reportes
 */

'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type {
  Report,
  ReportHistoryItem,
  ReportTemplate,
  CreateReportDTO,
} from '../types'
import {
  getReports,
  getReportById,
  createReport,
  deleteReport as deleteReportService,
  shareReport as shareReportService,
  incrementDownloadCount,
} from '../services/report-service'
import {
  getAllTemplates,
  getTemplateById as getTemplateByIdService,
  getTemplatesByCategory,
  getPopularTemplates,
} from '../services/report-templates'

// Mock session data
function useMockSession() {
  return {
    user: {
      id: 'user-demo',
      companyId: 'demo-company',
    },
  }
}

// ============================================
// Query Keys
// ============================================

export const reportKeys = {
  all: ['reports'] as const,
  lists: () => [...reportKeys.all, 'list'] as const,
  list: (companyId: string) => [...reportKeys.lists(), companyId] as const,
  details: () => [...reportKeys.all, 'detail'] as const,
  detail: (reportId: string) => [...reportKeys.details(), reportId] as const,
  templates: ['report-templates'] as const,
  template: (templateId: string) => [...reportKeys.templates, templateId] as const,
}

// ============================================
// Report Hooks
// ============================================

/**
 * Hook para obtener lista de reportes
 */
export function useReports(companyId: string, limit: number = 20) {
  return useQuery<ReportHistoryItem[], Error>({
    queryKey: reportKeys.list(companyId),
    queryFn: () => getReports(companyId, limit),
    staleTime: 1000 * 60, // 1 minuto
  })
}

/**
 * Hook para obtener un reporte específico
 */
export function useReportById(reportId: string | null, companyId: string) {
  return useQuery<Report | null, Error>({
    queryKey: reportKeys.detail(reportId || 'none'),
    queryFn: () => (reportId ? getReportById(reportId, companyId) : Promise.resolve(null)),
    enabled: !!reportId,
    staleTime: 1000 * 60 * 5, // 5 minutos
  })
}

/**
 * Hook para generar un nuevo reporte
 */
export function useGenerateReport() {
  const queryClient = useQueryClient()
  const session = useMockSession()

  return useMutation<Report, Error, { dto: CreateReportDTO; companyId: string }>({
    mutationFn: async ({ dto, companyId }: { dto: CreateReportDTO; companyId: string }) => {
      return createReport(dto, companyId, session.user.id)
    },
    onSuccess: (_data: Report, variables: { dto: CreateReportDTO; companyId: string }) => {
      // Invalidar lista de reportes
      queryClient.invalidateQueries({ queryKey: reportKeys.list(variables.companyId) })
    },
  })
}

/**
 * Hook para eliminar un reporte
 */
export function useDeleteReport() {
  const queryClient = useQueryClient()

  return useMutation<void, Error, { reportId: string; companyId: string }>({
    mutationFn: async ({ reportId, companyId }: { reportId: string; companyId: string }) => {
      await deleteReportService(reportId, companyId)
    },
    onSuccess: (_data: void, variables: { reportId: string; companyId: string }) => {
      // Invalidar lista de reportes
      queryClient.invalidateQueries({ queryKey: reportKeys.list(variables.companyId) })
      
      // Remover reporte específico del cache
      queryClient.removeQueries({ queryKey: reportKeys.detail(variables.reportId) })
    },
  })
}

/**
 * Hook para compartir un reporte
 */
export function useShareReport() {
  const queryClient = useQueryClient()

  return useMutation<string, Error, { reportId: string; companyId: string; expirationDays?: number }>({
    mutationFn: async ({ reportId, expirationDays = 7 }: { reportId: string; expirationDays?: number }) => {
      return shareReportService(reportId, expirationDays)
    },
    onSuccess: (_data: string, variables: { reportId: string; companyId: string; expirationDays?: number }) => {
      // Actualizar reporte en cache
      queryClient.invalidateQueries({ queryKey: reportKeys.detail(variables.reportId) })
    },
  })
}

/**
 * Hook para descargar un reporte
 */
export function useDownloadReport() {
  const queryClient = useQueryClient()

  return useMutation<void, Error, { reportId: string; fileUrl: string }>({
    mutationFn: async ({ reportId, fileUrl }: { reportId: string; fileUrl: string }) => {
      // Abrir URL en nueva ventana
      window.open(fileUrl, '_blank')
      
      // Incrementar contador
      await incrementDownloadCount(reportId)
    },
    onSuccess: (_data: void, variables: { reportId: string; fileUrl: string }) => {
      // Invalidar para actualizar contador
      queryClient.invalidateQueries({ queryKey: reportKeys.detail(variables.reportId) })
    },
  })
}

// ============================================
// Template Hooks
// ============================================

/**
 * Hook para obtener todos los templates
 */
export function useTemplates() {
  return useQuery<ReportTemplate[], Error>({
    queryKey: reportKeys.templates,
    queryFn: () => Promise.resolve(getAllTemplates()),
    staleTime: Infinity, // Templates no cambian
  })
}

/**
 * Hook para obtener un template específico
 */
export function useTemplateById(templateId: string | null) {
  return useQuery<ReportTemplate | null, Error>({
    queryKey: reportKeys.template(templateId || 'none'),
    queryFn: () => {
      if (!templateId) return Promise.resolve(null)
      const result = getTemplateByIdService(templateId as any)
      return Promise.resolve(result || null)
    },
    enabled: !!templateId,
    staleTime: Infinity,
  })
}

/**
 * Hook para obtener templates por categoría
 */
export function useTemplatesByCategory(category: string) {
  return useQuery<ReportTemplate[], Error>({
    queryKey: [...reportKeys.templates, 'category', category],
    queryFn: () => Promise.resolve(getTemplatesByCategory(category)),
    staleTime: Infinity,
  })
}

/**
 * Hook para obtener templates populares
 */
export function usePopularTemplates(limit: number = 3) {
  return useQuery<ReportTemplate[], Error>({
    queryKey: [...reportKeys.templates, 'popular', limit],
    queryFn: () => Promise.resolve(getPopularTemplates(limit)),
    staleTime: Infinity,
  })
}
