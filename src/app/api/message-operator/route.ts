import { NextResponse } from 'next/server'
import { getProspectPlusConfig } from '@/lib/prospectplus'
import {
  ApiValidationError,
  asRequiredString,
  isValidEmail,
  isValidIdentifier,
  parseJsonBody,
  validationErrorResponse,
} from '@/lib/api-validation'

export async function GET(request: Request) {
  try {
    const { apiUrl, apiKey } = getProspectPlusConfig()
    const { searchParams } = new URL(request.url)
    const customerid = searchParams.get('customerid')?.trim() || ''
    const loginemail = searchParams.get('loginemail')?.trim() || ''

    if (!customerid || !loginemail) {
      return NextResponse.json({ error: 'Missing customerid or loginemail' }, { status: 400 })
    }
    if (!isValidIdentifier(customerid, 1, 64)) {
      return NextResponse.json({ error: 'Invalid customerid format' }, { status: 400 })
    }
    if (!isValidEmail(loginemail)) {
      return NextResponse.json({ error: 'Invalid loginemail format' }, { status: 400 })
    }

    const upstreamUrl = new URL('/api/localmile/message-operator', apiUrl)
    upstreamUrl.searchParams.set('customerid', customerid)
    upstreamUrl.searchParams.set('loginemail', loginemail)

    const response = await fetch(upstreamUrl.toString(), {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream GET message-operator failed:', response.status, data)
      return NextResponse.json(
        { error: 'Failed to verify customer details' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error proxying GET message-operator request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request, 16_384)
    const customerid = asRequiredString(body.customerid, 'customerid', 64)
    const loginemail = asRequiredString(body.loginemail, 'loginemail', 254)
    const message = asRequiredString(body.message, 'message', 4000)

    if (!isValidIdentifier(customerid, 1, 64)) {
      return NextResponse.json({ error: 'Invalid customerid format' }, { status: 400 })
    }
    if (!isValidEmail(loginemail)) {
      return NextResponse.json({ error: 'Invalid loginemail format' }, { status: 400 })
    }

    const { apiUrl, apiKey } = getProspectPlusConfig()

    const response = await fetch(`${apiUrl}/api/localmile/message-operator`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({ customerid, loginemail, message }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream POST message-operator failed:', response.status, data)
      return NextResponse.json(
        { error: 'Failed to send message to operator' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    if (error instanceof ApiValidationError) {
      return validationErrorResponse(error)
    }
    console.error('Error proxying POST message-operator request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
