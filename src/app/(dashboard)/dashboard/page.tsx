/**
 * Dashboard Page
 * 
 * Página principal del dashboard con vista consolidada de toda la operación
 */

'use client'

import Link from 'next/link'
import {
  Droplets,
  Heart,
  AlertTriangle,
  CheckCircle2,
  ShoppingBag,
  MapPin,
  Milk,
  ArrowRight,
  RefreshCw,
  Beef,
  Activity,
} from 'lucide-react'
import { useUser } from '@/features/auth/hooks/use-user'
import {
  useDashboardStats,
  useProductionSummary,
  useReproductionSummary,
  useHealthSummary,
  useInventorySummary,
  useMovementsSummary,
  useCriticalAlerts,
} from '@/features/dashboard/hooks'
import {
  KPICard,
  AlertCard,
  NoAlertsCard,
  OperationScoreCard,
  ModuleCard,
  QuickActionButton,
  QuickActionsGrid,
} from '@/features/dashboard/components'
import { getGreeting } from '@/features/dashboard/services/dashboard-service'

export default function DashboardPage() {
  const { currentUser } = useUser()
  const companyId = 'company-1' // TODO: Get from currentUser when available
  const greeting = getGreeting()
  
  // Queries
  const { data: stats, isLoading: loadingStats, refetch: refetchStats } = useDashboardStats(companyId)
  const { data: production, isLoading: loadingProduction } = useProductionSummary(companyId)
  const { data: reproduction, isLoading: loadingReproduction } = useReproductionSummary(companyId)
  const { data: health, isLoading: loadingHealth } = useHealthSummary(companyId)
  const { data: inventory, isLoading: loadingInventory } = useInventorySummary(companyId)
  const { data: movements, isLoading: loadingMovements } = useMovementsSummary(companyId)
  const { data: alerts = [], isLoading: loadingAlerts } = useCriticalAlerts(companyId)

  const userName = currentUser?.name || 'Usuario'
  const firstName = userName.split(' ')[0]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Hero Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
              <span>{greeting.emoji}</span>
              <span>{greeting.message}, {firstName}</span>
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Panel de control de tu ganadería
            </p>
          </div>
          
          <button
            onClick={() => refetchStats()}
            className="p-2 hover:bg-white rounded-lg transition-colors"
            title="Actualizar datos"
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Operation Score + KPIs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Operation Score - Span 1 col on large screens */}
          <div className="lg:col-span-1">
            <OperationScoreCard
              score={stats?.operationScore || 0}
              breakdown={stats?.scoreBreakdown}
              loading={loadingStats}
            />
          </div>
          
          {/* KPIs Grid - 2 cols on large screens */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            <KPICard
              icon={Beef}
              iconColor="text-blue-600"
              iconBg="bg-blue-100"
              label="Total Animales"
              value={stats?.totalAnimals || 0}
              subtitle={`${stats?.activeAnimals || 0} activos`}
              subtitleColor="text-blue-600"
              loading={loadingStats}
            />
            
            <KPICard
              icon={AlertTriangle}
              iconColor="text-red-600"
              iconBg="bg-red-100"
              label="Alertas Críticas"
              value={stats?.criticalAlerts || 0}
              subtitle={`${stats?.warningAlerts || 0} advertencias`}
              subtitleColor="text-amber-600"
              loading={loadingStats}
            />
            
            <KPICard
              icon={Milk}
              iconColor="text-green-600"
              iconBg="bg-green-100"
              label="Producción Hoy"
              value={`${Math.round(stats?.todayProduction || 0)}L`}
              subtitle={stats?.productionChange ? `${stats.productionChange > 0 ? '+' : ''}${stats.productionChange.toFixed(1)}% vs ayer` : 'Sin cambios'}
              subtitleColor={stats?.productionChange && stats.productionChange > 0 ? 'text-green-600' : 'text-red-600'}
              trend={stats?.productionTrend}
              loading={loadingStats}
            />
            
            <KPICard
              icon={CheckCircle2}
              iconColor="text-purple-600"
              iconBg="bg-purple-100"
              label="Tareas Pendientes"
              value={stats?.pendingTasks || 0}
              subtitle="Requieren atención"
              subtitleColor="text-purple-600"
              loading={loadingStats}
            />
          </div>
        </div>

        {/* Critical Alerts Section */}
        {!loadingAlerts && alerts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Alertas Críticas
              </h2>
              <Link 
                href="/alertas"
                className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                Ver todas
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {alerts.slice(0, 3).map((alert: any) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        )}

        {!loadingAlerts && alerts.length === 0 && <NoAlertsCard />}

        {/* Module Cards Grid */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Resumen por Módulo
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Production Module */}
            <ModuleCard
              title="Producción de Leche"
              icon={Droplets}
              iconColor="text-blue-600"
              iconBg="bg-blue-100"
              href="/milk"
              mainValue={production ? `${Math.round(production.todayLiters)}L` : '0L'}
              mainLabel="Litros hoy"
              trend={production?.trend}
              trendValue={production ? `${production.changePercent > 0 ? '+' : ''}${production.changePercent.toFixed(1)}%` : undefined}
              secondaryStats={[
                { label: 'Promedio semanal', value: production ? `${Math.round(production.weekAverage)}L` : '0L' },
                { label: 'Animales en ordeño', value: production?.animalsInMilk || 0 },
              ]}
              loading={loadingProduction}
            />

            {/* Reproduction Module */}
            <ModuleCard
              title="Reproducción"
              icon={Heart}
              iconColor="text-pink-600"
              iconBg="bg-pink-100"
              href="/reproduction"
              mainValue={reproduction?.pregnantCount || 0}
              mainLabel="Vacas preñadas"
              secondaryStats={[
                { label: 'Partos próximos (30d)', value: reproduction?.upcomingCalvings.length || 0 },
                { label: 'Tasa de concepción', value: reproduction ? `${Math.round(reproduction.conceptionRate * 100)}%` : '0%' },
              ]}
              loading={loadingReproduction}
            />

            {/* Health Module */}
            <ModuleCard
              title="Salud"
              icon={Activity}
              iconColor="text-green-600"
              iconBg="bg-green-100"
              href="/health"
              mainValue={health?.healthScore || 0}
              mainLabel="Score de salud"
              secondaryStats={[
                { label: 'En tratamiento', value: health?.animalsInTreatment || 0 },
                { label: 'Con retiro activo', value: health?.animalsWithWithdrawal || 0 },
              ]}
              loading={loadingHealth}
            />

            {/* Inventory Module */}
            <ModuleCard
              title="Inventario"
              icon={ShoppingBag}
              iconColor="text-purple-600"
              iconBg="bg-purple-100"
              href="/inventory"
              mainValue={inventory?.lowStockCount || 0}
              mainLabel="Items bajo stock"
              secondaryStats={[
                { label: 'Stock crítico', value: inventory?.criticalStockCount || 0 },
                { label: 'Valor total', value: inventory ? `$${inventory.totalValue.toLocaleString()}` : '$0' },
              ]}
              loading={loadingInventory}
            />

            {/* Movements Module */}
            <ModuleCard
              title="Movimientos"
              icon={MapPin}
              iconColor="text-indigo-600"
              iconBg="bg-indigo-100"
              href="/movements"
              mainValue={movements?.last24hCount || 0}
              mainLabel="Últimas 24 horas"
              secondaryStats={[
                { label: 'Esta semana', value: movements?.thisWeekCount || 0 },
                { label: 'Potreros sobre capacidad', value: movements?.overCapacityCount || 0 },
              ]}
              loading={loadingMovements}
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Acciones Rápidas
          </h2>
          
          <QuickActionsGrid>
            <QuickActionButton
              label="Registrar Leche"
              emoji="🥛"
              href="/milk"
              color="bg-blue-50 hover:bg-blue-100 border border-blue-200"
            />
            
            <QuickActionButton
              label="Nueva Alerta"
              emoji="🚨"
              href="/alertas"
              color="bg-red-50 hover:bg-red-100 border border-red-200"
            />
            
            <QuickActionButton
              label="Movimiento"
              emoji="🚜"
              href="/movements/new"
              color="bg-purple-50 hover:bg-purple-100 border border-purple-200"
            />
            
            <QuickActionButton
              label="Inventario"
              emoji="📦"
              href="/inventory"
              color="bg-amber-50 hover:bg-amber-100 border border-amber-200"
            />
            
            <QuickActionButton
              label="Ver Animales"
              emoji="🐄"
              href="/animals"
              color="bg-green-50 hover:bg-green-100 border border-green-200"
            />
            
            <QuickActionButton
              label="Salud"
              emoji="💊"
              href="/health"
              color="bg-pink-50 hover:bg-pink-100 border border-pink-200"
            />
          </QuickActionsGrid>
        </div>

        {/* Footer Info */}
        <div className="text-center text-sm text-gray-500 pt-8">
          <p>Última actualización: {stats ? new Date(stats.timestamp).toLocaleString('es-ES') : 'Cargando...'}</p>
        </div>

      </div>
    </div>
  )
}
