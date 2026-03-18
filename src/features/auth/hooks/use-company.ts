/**
 * Auth Hook - useCompany (MOCK)
 * TODO: Replace with real authentication implementation
 */

export function useCompany() {
  // Mock company data
  const mockCompany = {
    id: 'company-1',
    name: 'Finca Demo',
  }
  
  return {
    company: mockCompany, // For milk module
    currentCompany: mockCompany, // For reproduction module (backward compatibility)
    currentCompanyId: 'company-1', // For reproduction module (backward compatibility)
  }
}
