/**
 * Inventory Services
 * 
 * Central export point for all inventory services
 */

// Item Service
export {
  getInventoryItems,
  getInventoryItemById,
  createInventoryItem,
  updateInventoryItem,
  updateItemStock,
  deleteInventoryItem,
  getLowStockItems,
  getOutOfStockItems,
  getItemsByCategory,
  searchItems,
  getItemsCountByStatus,
  resetMockItems,
  addMockItems,
} from './item-service'

// Movement Service
export {
  getInventoryMovements,
  getMovementById,
  createInventoryMovement,
  updateInventoryMovement,
  correctInventoryMovement,
  getMovementsByItem,
  getRecentMovements,
  getMovementsByType,
  getLastMovementForItem,
  getMovementsCountByType,
  resetMockMovements,
  addMockMovements,
} from './movement-service'

// Alert Service
export {
  generateAlertsForItem,
  generateAllAlerts,
  getInventoryAlerts,
  getAlertById,
  acknowledgeAlert,
  resolveAlert,
  getActiveAlerts,
  getCriticalAlerts,
  getAlertsByType,
  getAlertsByItem,
  getAlertsCountBySeverity,
  getAlertsCountByType,
  resetMockAlerts,
  addMockAlerts,
} from './alert-service'

// Statistics Service
export {
  getInventoryStatistics,
  calculateItemConsumption,
  getStockValueTrend,
  getDailyMovementSummary,
  getTopConsumedItems,
  getMovementValueByType,
  getItemsNeedingReorder,
  predictStockout,
} from './stats-service'

// Snapshot Service
export {
  createDailySnapshot,
  createHistoricalSnapshots,
  getSnapshots,
  getLatestSnapshot,
  getSnapshotByDate,
  getRecentSnapshots,
  getValueTrend,
  comparePeriodsValue,
  getLowStockDays,
  resetMockSnapshots,
  addMockSnapshots,
} from './snapshot-service'
