/**
 * Reproduction Module - Hooks Index
 * 
 * Central export point for all reproduction hooks
 */

// Query Keys
export { reproductionKeys } from './query-keys'

// Service Hooks
export {
  useServices,
  useService,
  useLastService,
  useServicesPendingDiagnosis,
  useServicesByBull,
  useCreateService,
  useUpdateService,
  useDeleteService,
} from './use-services'

// Diagnosis Hooks
export {
  useDiagnoses,
  useDiagnosis,
  useLastDiagnosis,
  useDiagnosisByService,
  usePregnantNearCalving,
  useOverdueCalvings,
  useCreateDiagnosis,
  useUpdateDiagnosis,
  useDeleteDiagnosis,
} from './use-diagnoses'

// Birth Hooks
export {
  useBirths,
  useBirth,
  useLastBirth,
  useBirthsByAnimal,
  useRecentBirths,
  useBirthsWithComplications,
  useCreateBirth,
  useUpdateBirth,
  useDeleteBirth,
} from './use-births'

// Statistics Hooks
export {
  useReproductiveStats,
  useCalvingPredictions,
  useReproductiveEfficiency,
  useReproductiveKPIs,
  useReproductiveAlerts,
  useServiceTrend,
  useBirthTrend,
} from './use-stats'
