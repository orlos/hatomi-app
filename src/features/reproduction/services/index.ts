/**
 * Reproduction Module - Services Index
 * 
 * Central export point for all reproduction services
 */

// Service Service
export {
  getServices,
  getServiceById,
  getLastServiceByAnimalId,
  createService,
  updateService,
  deleteService,
  getServicesPendingDiagnosis,
  getServiceCount,
  getServicesByBull,
} from './service-service'

// Diagnosis Service
export {
  getDiagnoses,
  getDiagnosisById,
  getLastDiagnosisByAnimalId,
  getDiagnosisByServiceId,
  createDiagnosis,
  updateDiagnosis,
  deleteDiagnosis,
  getPregnantNearCalving,
  getOverdueCalvings,
  getPregnantCount,
  getEmptyCount,
} from './diagnosis-service'

// Birth Service
export {
  getBirths,
  getBirthById,
  getLastBirthByAnimalId,
  getBirthsByAnimalId,
  createBirth,
  updateBirth,
  deleteBirth,
  getRecentBirths,
  getBirthCount,
  getCalfCount,
  getLiveCalfCount,
  getCalfMortalityRate,
  getAverageCalvingIntervalForAnimal,
  getBirthsWithComplications,
} from './birth-service'

// Statistics Service
export {
  getReproductiveStatistics,
  getCalvingPredictions,
  getReproductiveEfficiency,
  getReproductiveKPIs,
  getReproductiveAlerts,
  getServiceTrend,
  getBirthTrend,
} from './stats-service'
