import { NextResponse } from 'next/server'
import { getProspectPlusConfig } from '@/lib/prospectplus'
import { isValidIdentifier } from '@/lib/api-validation'

export async function GET(request: Request) {
  try {
    const { apiUrl, apiKey } = getProspectPlusConfig()
    const { searchParams } = new URL(request.url)
    const identifier = searchParams.get('id')?.trim() || ''

    if (!identifier) {
      return NextResponse.json({ error: 'Missing package identifier' }, { status: 400 })
    }
    if (!isValidIdentifier(identifier, 2, 80)) {
      return NextResponse.json({ error: 'Invalid package identifier format' }, { status: 400 })
    }

    const upstreamUrl = new URL('/api/packages/lookup', apiUrl)
    upstreamUrl.searchParams.set('id', identifier)

    const response = await fetch(upstreamUrl.toString(), {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream package lookup failed:', response.status, data)
      return NextResponse.json(
        { error: 'Failed to lookup package' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error proxying package lookup request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
