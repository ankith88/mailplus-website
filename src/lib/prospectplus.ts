/**
 * Server-side configuration for ProspectPlus API requests.
 * Reads credentials from environment variables and fails fast if missing.
 */
export function getProspectPlusConfig(): { apiUrl: string; apiKey: string } {
  const apiUrl = (process.env.PROSPECTPLUS_API_URL || 'https://prospectplus.com.au').replace(/\/+$/, '')
  const apiKey = process.env.PROSPECTPLUS_API_KEY?.trim()

  if (!apiKey) {
    throw new Error('PROSPECTPLUS_API_KEY environment variable is not configured')
  }

  return { apiUrl, apiKey }
}
