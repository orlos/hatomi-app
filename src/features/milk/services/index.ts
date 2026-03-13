/**
 * Milk Module Services
 * 
 * Central export point for all services
 */

// Milk Record Service
export {
  getMilkRecords,
  getMilkRecordById,
  getMilkRecordsByAnimal,
  getMilkRecordsBySession,
  createMilkRecord,
  createQuickRecord,
  updateMilkRecord,
  deleteMilkRecord,
  getLastMilkRecord,
  hasRecordForSession,
  countRecordsByAnimal,
  getRecordsWithAbnormalities,
  resetMockData,
  addMockRecords,
} from './milk-record-service'

// Daily Production Service
export {
  aggregateDailyProduction,
  getDailyProduction,
  getDailyProductionByAnimal,
  getDailyProductionByDate,
  getTotalProduction,
  getAverageDaily,
  getProductionBySession,
  getLowProductionDays,
  getDaysWithAbnormalities,
  compareProduction,
  getRecentProduction,
  resetMockDailyProduction,
  addMockDailyProduction,
} from './daily-production-service'

// Lactation Cycle Service
export {
  getLactationCycles,
  getCurrentLactationCycle,
  getLactationCycleById,
  createLactationCycle,
  updateLactationCycleStats,
  completeLactationCycle,
  markMastitis,
  getLactationHistory,
  compareAnimalCycles,
  getCyclesWithMastitis,
  getCyclesNearDryDate,
  resetMockLactationCycles,
  addMockLactationCycles,
} from './lactation-cycle-service'

// Alert Service
export {
  generateAlertsForAnimal,
  getAlerts,
  getActiveAlerts,
  getCriticalAlerts,
  createAlert,
  acknowledgeAlert,
  resolveAlert,
  deleteAlert,
  countAlertsByType,
  resetMockAlerts,
  addMockAlerts,
} from './alert-service'

// Statistics Service
export {
  getProductionStatistics,
  getProductionTrend,
  getAnimalsEfficiency,
  getMilkingAnimals,
  compareProductionPeriods,
  getEconomicAnalysis,
  getHealthAnalysis,
} from './stats-service'
