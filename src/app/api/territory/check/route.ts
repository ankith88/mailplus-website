import { NextResponse } from 'next/server'
import { getProspectPlusConfig } from '@/lib/prospectplus'
import {
  ApiValidationError,
  asRequiredString,
  isValidAuPostcode,
  parseJsonBody,
  validationErrorResponse,
} from '@/lib/api-validation'

interface CachedResponse {
  data: unknown
  timestamp: number
}

const memoryCache = new Map<string, CachedResponse>()
const CACHE_TTL_MS = 60 * 60 * 1000 // 1 hour TTL
const MAX_CACHE_ENTRIES = 500

function setCacheEntry(key: string, data: unknown) {
  const now = Date.now()
  if (memoryCache.size >= MAX_CACHE_ENTRIES) {
    for (const [k, entry] of memoryCache.entries()) {
      if (now - entry.timestamp >= CACHE_TTL_MS) {
        memoryCache.delete(k)
      }
    }
    while (memoryCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = memoryCache.keys().next().value
      if (!oldestKey) break
      memoryCache.delete(oldestKey)
    }
  }
  memoryCache.set(key, { data, timestamp: now })
}

export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request, 4_096)
    const postcode = asRequiredString(body.postcode, 'postcode', 10)
    const city = asRequiredString(body.city, 'city', 100)

    if (!isValidAuPostcode(postcode)) {
      return NextResponse.json({ error: 'Invalid postcode format' }, { status: 400 })
    }

    const key = `${postcode}_${city.toUpperCase()}`
    const cached = memoryCache.get(key)
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return NextResponse.json(cached.data, {
        headers: {
          'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
          'X-Cache': 'HIT',
        },
      })
    }

    const { apiUrl, apiKey } = getProspectPlusConfig()

    const response = await fetch(`${apiUrl}/api/territory/check`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({ postcode, city }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream territory check failed:', response.status, data)
      return NextResponse.json({ error: 'Failed to check territory' }, { status: response.status })
    }

    setCacheEntry(key, data)

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
        'X-Cache': 'MISS',
      },
    })
  } catch (error) {
    if (error instanceof ApiValidationError) {
      return validationErrorResponse(error)
    }
    console.error('Error proxying territory check request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
