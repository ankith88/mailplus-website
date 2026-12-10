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
    const body = await parseJsonBody(request, 16_384)
    asRequiredString(body.lpoName, 'lpoName', 200)
    asRequiredString(body.lpoOwnerName, 'lpoOwnerName', 200)
    const email = asRequiredString(body.email, 'email', 254)
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }
    asOptionalString(body.phone, 'phone', 40)
    asOptionalString(body.abn, 'abn', 20)
    asOptionalString(body.notes, 'notes', 2000)

    const { apiUrl, apiKey } = getProspectPlusConfig()

    const response = await fetch(`${apiUrl}/api/lpo-leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream LPO lead creation failed:', response.status, data)
      return NextResponse.json({ error: 'Failed to create LPO lead' }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    if (error instanceof ApiValidationError) {
      return validationErrorResponse(error)
    }
    console.error('Error proxying LPO lead request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
