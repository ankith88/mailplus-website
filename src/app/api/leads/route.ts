import { NextResponse } from 'next/server'
import { getProspectPlusConfig } from '@/lib/prospectplus'
import {
  ApiValidationError,
  asOptionalString,
  asRequiredString,
  isValidEmail,
  parseJsonBody,
  validationErrorResponse,
} from '@/lib/api-validation'

export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request, 32_768)
    asRequiredString(body.companyName, 'companyName', 200)
    asRequiredString(body.interestedIn, 'interestedIn', 100)

    const email = asOptionalString(body.customerServiceEmail, 'customerServiceEmail', 254)
    if (email && !isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid customerServiceEmail format' }, { status: 400 })
    }

    if (body.address !== undefined && (typeof body.address !== 'object' || body.address === null || Array.isArray(body.address))) {
      return NextResponse.json({ error: 'Invalid address object' }, { status: 400 })
    }

    if (body.contacts !== undefined) {
      if (!Array.isArray(body.contacts) || body.contacts.length > 10) {
        return NextResponse.json({ error: 'Invalid contacts list' }, { status: 400 })
      }
    }

    const { apiUrl, apiKey } = getProspectPlusConfig()

    const response = await fetch(`${apiUrl}/api/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream lead creation failed:', response.status, data)
      return NextResponse.json({ error: 'Failed to create lead' }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    if (error instanceof ApiValidationError) {
      return validationErrorResponse(error)
    }
    console.error('Error proxying lead request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
