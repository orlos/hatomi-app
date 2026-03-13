/**
 * Health Hooks Export
 * 
 * Barrel export para todos los hooks del módulo de salud
 */

// Medical Products Hooks
export {
  medicalProductKeys,
  useMedicalProducts,
  useMedicalProduct,
  useProductsByType,
  useLowStockProducts,
  useSearchMedicalProducts,
  useCreateMedicalProduct,
  useUpdateMedicalProduct,
  useDeleteMedicalProduct,
  useUpdateProductStock,
} from './use-medical-products'

// Health Events Hooks
export {
  healthEventKeys,
  useHealthEvents,
  useHealthEvent,
  useAnimalHealthEvents,
  useHealthStatistics,
  useAnimalHealthSummary,
  useCreateHealthEvent,
  useUpdateHealthEvent,
  useDeleteHealthEvent,
  prefetchHealthEvent,
  prefetchAnimalHealthEvents,
} from './use-health-events'

// Scheduled Events & Protocols Hooks
export {
  scheduledEventKeys,
  protocolKeys,
  useScheduledEvents,
  useScheduledEvent,
  useUpcomingEvents,
  useOverdueEvents,
  useAnimalScheduledEvents,
  useCreateScheduledEvent,
  useCompleteScheduledEvent,
  useRescheduleEvent,
  useCancelScheduledEvent,
  useProtocols,
  useProtocol,
  useProtocolsByCategory,
  useActiveProtocols,
  useCreateProtocol,
  useUpdateProtocol,
  useDeleteProtocol,
  useApplyProtocol,
  useCloneProtocol,
  prefetchProtocol,
  prefetchUpcomingEvents,
} from './use-scheduled-events-protocols'
