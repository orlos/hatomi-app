/**
 * Alert Detail Page
 * 
 * Página de detalle de una alerta individual
 */

'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { 
  useAlert, 
  useAcknowledgeAlert, 
  useResolveAlert, 
  useDismissAlert 
} from '@/features/alerts/hooks'
import type { ResolveAlertDTO, DismissAlertDTO, AlertStatus, AlertCategory, AlertType } from '@/features/alerts/types'
import {
  SeverityIndicator,
  ResolveAlertModal,
  DismissAlertModal,
} from '@/features/alerts/components'
import { 
  formatAlertDate, 
  formatDueDate, 
  getCategoryIcon,
  getUrgencyLevel,
  ALERT_TYPE_LABELS,
  ALERT_CATEGORY_LABELS,
  ALERT_STATUS_LABELS,
} from '@/features/alerts'
import { useUser } from '@/features/auth/hooks/use-user'

export default function AlertDetailPage() {
  const router = useRouter()
  const params = useParams()
  const alertId = params?.id as string
  const { currentUser } = useUser()
  const companyId = 'company-1' // TODO: Get from currentUser when available
  
  // Query
  const { data: alert, isLoading } = useAlert(alertId, companyId)
  
  // Mutations
  const acknowledgeMutation = useAcknowledgeAlert()
  const resolveMutation = useResolveAlert()
  const dismissMutation = useDismissAlert()
  
  // Modal states
  const [showResolveModal, setShowResolveModal] = useState(false)
  const [showDismissModal, setShowDismissModal] = useState(false)
  
  // Handlers
  const handleAcknowledge = async () => {
    if (!alert) return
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
  
  const handleResolveSubmit = async (dto: ResolveAlertDTO) => {
    if (!alert) return
    try {
      await resolveMutation.mutateAsync({
        id: alert.id,
        resolution: dto.resolution,
        companyId,
        userId: currentUser?.id || '',
        createRelatedEvent: dto.createRelatedEvent,
      })
      setShowResolveModal(false)
      router.push('/alertas')
    } catch (error) {
      console.error('Error resolving alert:', error)
      throw error
    }
  }
  
  const handleDismissSubmit = async (dto: DismissAlertDTO) => {
    if (!alert) return
    try {
      await dismissMutation.mutateAsync({
        id: alert.id,
        dismissalReason: dto.dismissalReason,
        companyId,
        userId: currentUser?.id || '',
      })
      setShowDismissModal(false)
      router.push('/alertas')
    } catch (error) {
      console.error('Error dismissing alert:', error)
      throw error
    }
  }
  
  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">⏳</div>
          <p className="text-gray-600">Cargando alerta...</p>
        </div>
      </div>
    )
  }
  
  // Not found
  if (!alert) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Alerta no encontrada</h2>
          <p className="text-gray-600 mb-6">La alerta que buscas no existe o fue eliminada</p>
          <Link
            href="/alertas"
            className="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition"
          >
            Volver a Alertas
          </Link>
        </div>
      </div>
    )
  }
  
  // Calculate additional info
  const categoryIcon = getCategoryIcon(alert.category)
  const dueDateInfo = alert.dueDate ? formatDueDate(alert.dueDate) : null
  const urgencyScore = alert.urgencyScore || 0
  const urgencyLevel = getUrgencyLevel(urgencyScore)
  
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-900 transition"
            >
              ← Volver
            </button>
            <h1 className="text-xl font-bold text-gray-900">Detalle de Alerta</h1>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Header with severity color */}
          <div className={`
            px-6 py-4 border-b
            ${alert.severity === 'urgent' ? 'bg-red-50 border-red-200' : ''}
            ${alert.severity === 'critical' ? 'bg-orange-50 border-orange-200' : ''}
            ${alert.severity === 'warning' ? 'bg-yellow-50 border-yellow-200' : ''}
            ${alert.severity === 'info' ? 'bg-blue-50 border-blue-200' : ''}
          `}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <span className="text-4xl">{categoryIcon}</span>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">{alert.title}</h2>
                  {alert.relatedEntityName && (
                    <p className="text-base text-gray-600">{alert.relatedEntityName}</p>
                  )}
                </div>
              </div>
              <SeverityIndicator severity={alert.severity} variant="badge" size="lg" />
            </div>
          </div>
          
          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Message */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Mensaje</h3>
              <p className="text-base text-gray-900 leading-relaxed">{alert.message}</p>
            </div>
            
            {/* Action Suggested */}
            {alert.actionSuggested && (
              <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-violet-900 mb-2">💡 Acción Sugerida</h3>
                <p className="text-sm text-violet-800">{alert.actionSuggested}</p>
              </div>
            )}
            
            {/* Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MetadataItem label="Categoría" value={ALERT_CATEGORY_LABELS[alert.category as AlertCategory]} />
              <MetadataItem label="Tipo" value={ALERT_TYPE_LABELS[alert.type as AlertType]} />
              <MetadataItem label="Estado" value={ALERT_STATUS_LABELS[alert.status as AlertStatus]} />
              <MetadataItem label="Generada" value={formatAlertDate(alert.triggeredAt)} />
              {dueDateInfo && (
                <MetadataItem 
                  label="Vencimiento" 
                  value={dueDateInfo.text}
                  highlight={dueDateInfo.isOverdue ? 'red' : undefined}
                />
              )}
              <MetadataItem 
                label="Urgencia" 
                value={`${urgencyScore}/100 (${urgencyLevel})`}
                highlight={urgencyLevel === 'urgent' || urgencyLevel === 'high' ? 'red' : undefined}
              />
            </div>
            
            {/* Related Entity Link */}
            {alert.relatedEntityType && alert.relatedEntityId && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Entidad Relacionada</h3>
                <Link
                  href={getEntityLink(alert.relatedEntityType, alert.relatedEntityId)}
                  className="text-violet-600 hover:text-violet-700 font-medium"
                >
                  Ver {alert.relatedEntityName || alert.relatedEntityType} →
                </Link>
              </div>
            )}
            
            {/* Resolution/Dismissal Info */}
            {alert.status === 'resolved' && alert.resolution && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-green-900 mb-2">✓ Resolución</h3>
                <p className="text-sm text-green-800 mb-2">{alert.resolution}</p>
                {alert.resolvedAt && (
                  <p className="text-xs text-green-600">
                    Resuelta {formatAlertDate(alert.resolvedAt)}
                  </p>
                )}
              </div>
            )}
            
            {alert.status === 'dismissed' && alert.dismissalReason && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Razón de Ignorar</h3>
                <p className="text-sm text-gray-600">{alert.dismissalReason}</p>
              </div>
            )}
          </div>
          
          {/* Actions footer */}
          {alert.status === 'active' && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center gap-3">
              {alert.status === 'active' && (
                <button
                  onClick={handleAcknowledge}
                  disabled={acknowledgeMutation.isPending}
                  className="flex-1 px-4 py-3 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition disabled:opacity-50"
                >
                  👁️ Marcar como Vista
                </button>
              )}
              
              <button
                onClick={() => setShowResolveModal(true)}
                className="flex-1 px-4 py-3 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition shadow-sm"
              >
                ✓ Resolver
              </button>
              
              <button
                onClick={() => setShowDismissModal(true)}
                className="px-4 py-3 text-sm font-semibold text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Ignorar
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Modals */}
      {showResolveModal && (
        <ResolveAlertModal
          alert={alert}
          onResolve={handleResolveSubmit}
          onCancel={() => setShowResolveModal(false)}
          isLoading={resolveMutation.isPending}
        />
      )}
      
      {showDismissModal && (
        <DismissAlertModal
          alert={alert}
          onDismiss={handleDismissSubmit}
          onCancel={() => setShowDismissModal(false)}
          isLoading={dismissMutation.isPending}
        />
      )}
    </div>
  )
}

// Helper components
interface MetadataItemProps {
  label: string
  value: string
  highlight?: 'red' | 'green' | 'yellow'
}

function MetadataItem({ label, value, highlight }: MetadataItemProps) {
  const highlightClass = highlight === 'red' 
    ? 'text-red-700 font-semibold'
    : highlight === 'green'
    ? 'text-green-700 font-semibold'
    : highlight === 'yellow'
    ? 'text-yellow-700 font-semibold'
    : 'text-gray-900'
  
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{label}</dt>
      <dd className={`text-sm ${highlightClass}`}>{value}</dd>
    </div>
  )
}

// Helper: Get entity link
function getEntityLink(entityType: string, entityId: string): string {
  const routes: Record<string, string> = {
    animal: `/animales/${entityId}`,
    inventory_item: `/inventario/items/${entityId}`,
    task: `/tareas/${entityId}`,
    milk_record: `/leche/${entityId}`,
  }
  return routes[entityType] || '/alertas'
}
