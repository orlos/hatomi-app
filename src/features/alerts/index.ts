/**
 * Alerts Module - Index
 * 
 * Central exports
 */

// Types
export * from './types'

// Services
export * from './services/alert-service'

// Hooks
export * from './hooks'

// Utils
export * from './utils'

// Components - export individually to avoid name conflicts
export { SeverityIndicator } from './components/SeverityIndicator'
export { AlertBadge } from './components/AlertBadge'
export { AlertCard } from './components/AlertCard'
export { AlertList } from './components/AlertList'
export { ResolveAlertModal } from './components/ResolveAlertModal'
export { DismissAlertModal } from './components/DismissAlertModal'
// Note: AlertStats and AlertFilters components not exported here to avoid conflict with types
// Import them directly from './components' when needed
