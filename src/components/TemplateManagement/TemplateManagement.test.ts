import { mockSoftwareTemplates } from '../../hooks/useSoftwareTemplates'

export function runVerifyTemplates() {
  if (mockSoftwareTemplates.length < 12) {
    throw new Error('Templates mock data length must be at least 12!')
  }
  const first = mockSoftwareTemplates[0]
  if (!first.id || !first.name || !first.created || !first.owner || !first.lastUpdated || !first.origin) {
    throw new Error('Templates structure is missing required properties')
  }
  console.log('Templates verified successfully!')
}
