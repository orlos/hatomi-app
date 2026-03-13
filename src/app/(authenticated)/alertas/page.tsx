/**
 * Alerts Dashboard Page
 * 
 * Página principal del módulo de alertas
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  useAlerts, 
  useAlertStats, 
  useAcknowledgeAlert, 
  useResolveAlert, 
  useDismissAlert 
} from '@/features/alerts/hooks'
import type { Alert, AlertFilters as AlertFiltersType, ResolveAlertDTO, DismissAlertDTO } from '@/features/alerts/types'
import { AlertStatus } from '@/features/alerts/types'
import {
  AlertStats,
  AlertFilters,
  AlertList,
  ResolveAlertModal,
  DismissAlertModal,
} from '@/features/alerts/components'
import { useUser } from '@/features/auth/hooks/use-user'

export default function AlertsPage() {
  const router = useRouter()
  const { currentUser } = useUser()
  const companyId = 'company-1' // TODO: Get from currentUser when available
  
  // Filtros
  const [filters, setFilters] = useState<AlertFiltersType>({
    status: AlertStatus.ACTIVE, // Por defecto mostrar activas
  })
  
  // Queries
  const { data: alerts = [], isLoading: loadingAlerts } = useAlerts(companyId, filters)
  const { data: stats, isLoading: loadingStats } = useAlertStats(companyId)
  
  // Mutations
  const acknowledgeMutation = useAcknowledgeAlert()
  const resolveMutation = useResolveAlert()
  const dismissMutation = useDismissAlert()
  
  // Modal states
  const [resolveModal, setResolveModal] = useState<Alert | null>(null)
  const [dismissModal, setDismissModal] = useState<Alert | null>(null)
  
  // Handlers
  const handleView = (alert: Alert) => {
    router.push(`/alertas/${alert.id}`)
  }
  
  const handleAcknowledge = async (alert: Alert) => {
    try {
      await acknowledgeMutation.mutateAsync({
        id: alert.id,
        companyId,
        userId: currentUser?.id || '',
      })
    } catch (error) {
      console.error('Error acknowledging alert:', error)
    }
  }
  
  const handleResolve = (alert: Alert) => {
    setResolveModal(alert)
  }
  
  const handleResolveSubmit = async (dto: ResolveAlertDTO) => {
    if (!resolveModal) return
    
    try {
      await resolveMutation.mutateAsync({
        id: resolveModal.id,
        resolution: dto.resolution,
        companyId,
        userId: currentUser?.id || '',
        createRelatedEvent: dto.createRelatedEvent,
      })
      setResolveModal(null)
    } catch (error) {
      console.error('Error resolving alert:', error)
      throw error // Re-throw para que el modal pueda mostrar el error
    }
  }
  
  const handleDismiss = (alert: Alert) => {
    setDismissModal(alert)
  }
  
  const handleDismissSubmit = async (dto: DismissAlertDTO) => {
    if (!dismissModal) return
    
    try {
      await dismissMutation.mutateAsync({
        id: dismissModal.id,
        dismissalReason: dto.dismissalReason,
        companyId,
        userId: currentUser?.id || '',
      })
      setDismissModal(null)
    } catch (error) {
      console.error('Error dismissing alert:', error)
      throw error
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Alertas</h1>
              <p className="text-sm text-gray-600 mt-1">
                Gestiona todas las alertas de tu operación
              </p>
            </div>
            
            {/* Refresh button */}
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-medium text-violet-700 bg-violet-50 hover:bg-violet-100 rounded-lg transition"
            >
              🔄 Actualizar
            </button>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Dashboard */}
        {stats && (
          <AlertStats 
            stats={stats} 
            loading={loadingStats}
          />
        )}
        
        {/* Filters */}
        <AlertFilters 
          filters={filters}
          onChange={setFilters}
        />
        
        {/* Alert List */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              {filters.status === AlertStatus.ACTIVE && 'Alertas Activas'}
              {filters.status === AlertStatus.ACKNOWLEDGED && 'Alertas Reconocidas'}
              {filters.status === AlertStatus.RESOLVED && 'Alertas Resueltas'}
              {filters.status === AlertStatus.DISMISSED && 'Alertas Ignoradas'}
              {!filters.status && 'Todas las Alertas'}
            </h2>
            <span className="text-sm text-gray-600">
              {alerts.length} {alerts.length === 1 ? 'alerta' : 'alertas'}
            </span>
          </div>
          
          <AlertList
            alerts={alerts}
            loading={loadingAlerts}
            emptyMessage={
              filters.status === AlertStatus.ACTIVE
                ? '¡Excelente! No tienes alertas activas'
                : filters.search
                ? 'No se encontraron alertas con esos criterios'
                : 'No hay alertas para mostrar'
            }
            emptyIcon={filters.status === AlertStatus.ACTIVE ? '🎉' : '🔍'}
            onView={handleView}
            onResolve={handleResolve}
            onDismiss={handleDismiss}
            onAcknowledge={handleAcknowledge}
          />
        </div>
      </div>
      
      {/* Modals */}
      {resolveModal && (
        <ResolveAlertModal
          alert={resolveModal}
          onResolve={handleResolveSubmit}
          onCancel={() => setResolveModal(null)}
          isLoading={resolveMutation.isPending}
        />
      )}
      
      {dismissModal && (
        <DismissAlertModal
          alert={dismissModal}
          onDismiss={handleDismissSubmit}
          onCancel={() => setDismissModal(null)}
          isLoading={dismissMutation.isPending}
        />
      )}
    </div>
  )
}
