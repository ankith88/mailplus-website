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
    asRequiredString(body.enquirerName, 'enquirerName', 200)
    const enquirerEmail = asRequiredString(body.enquirerEmail, 'enquirerEmail', 254)
    if (!isValidEmail(enquirerEmail)) {
      return NextResponse.json({ error: 'Invalid enquirerEmail format' }, { status: 400 })
    }
    asOptionalString(body.enquirerPhone, 'enquirerPhone', 40)
    asOptionalString(body.description, 'description', 4000)
    asOptionalString(body.notes, 'notes', 4000)

    const { apiUrl, apiKey } = getProspectPlusConfig()

    const response = await fetch(`${apiUrl}/api/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Upstream ticket creation failed:', response.status, data)
      return NextResponse.json({ error: 'Failed to create ticket' }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    if (error instanceof ApiValidationError) {
      return validationErrorResponse(error)
    }
    console.error('Error proxying ticket request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
