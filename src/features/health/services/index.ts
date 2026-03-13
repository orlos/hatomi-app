/**
 * Health Services Export
 * 
 * Barrel export para todos los servicios del módulo de salud
 */

// Medical Products
export {
  getMedicalProducts,
  getMedicalProductById,
  createMedicalProduct,
  updateMedicalProduct,
  deleteMedicalProduct,
  getProductsByType,
  getLowStockProducts,
  updateProductStock,
  searchMedicalProducts,
} from './medical-product-service'

// Health Events
export {
  getHealthEvents,
  getHealthEventById,
  getAnimalHealthEvents,
  createHealthEvent,
  updateHealthEvent,
  deleteHealthEvent,
  getHealthStatistics,
  getAnimalHealthSummary,
} from './health-event-service'

// Scheduled Events
export {
  getScheduledEvents,
  getScheduledEventById,
  getUpcomingEvents,
  getOverdueEvents,
  getAnimalScheduledEvents,
  createScheduledEvent,
  completeScheduledEvent,
  rescheduleEvent,
  cancelScheduledEvent,
  bulkCreateScheduledEvents,
} from './scheduled-event-service'

// Protocols
export {
  getProtocols,
  getProtocolById,
  createProtocol,
  updateProtocol,
  deleteProtocol,
  validateAnimalEligibility,
  applyProtocol,
  getProtocolsByCategory,
  getActiveProtocols,
  cloneProtocol,
} from './protocol-service'
