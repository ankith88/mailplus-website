import { NextResponse } from 'next/server'

export class ApiValidationError extends Error {
  status: number
  constructor(message: string, status = 400) {
    super(message)
    this.status = status
  }
}

export async function parseJsonBody(
  request: Request,
  maxBytes = 32_768
): Promise<Record<string, unknown>> {
  const contentLength = request.headers.get('content-length')
  if (contentLength) {
    const parsedLength = Number(contentLength)
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      throw new ApiValidationError('Request payload too large', 413)
    }
  }

  let rawText: string
  try {
    rawText = await request.text()
  } catch {
    throw new ApiValidationError('Invalid request body', 400)
  }

  if (Buffer.byteLength(rawText, 'utf8') > maxBytes) {
    throw new ApiValidationError('Request payload too large', 413)
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(rawText)
  } catch {
    throw new ApiValidationError('Invalid JSON body', 400)
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new ApiValidationError('Request body must be a JSON object', 400)
  }

  return parsed as Record<string, unknown>
}

export function asRequiredString(
  value: unknown,
  fieldName: string,
  maxLength = 500
): string {
  if (typeof value !== 'string') {
    throw new ApiValidationError(`${fieldName} must be a string`, 400)
  }
  const trimmed = value.trim()
  if (!trimmed) {
    throw new ApiValidationError(`${fieldName} is required`, 400)
  }
  if (trimmed.length > maxLength) {
    throw new ApiValidationError(`${fieldName} exceeds maximum length`, 400)
  }
  return trimmed
}

export function asOptionalString(
  value: unknown,
  fieldName: string,
  maxLength = 500
): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }
  if (typeof value !== 'string') {
    throw new ApiValidationError(`${fieldName} must be a string`, 400)
  }
  const trimmed = value.trim()
  if (trimmed.length > maxLength) {
    throw new ApiValidationError(`${fieldName} exceeds maximum length`, 400)
  }
  return trimmed
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidAuPostcode(postcode: string): boolean {
  return /^\d{4}$/.test(postcode)
}

export function isValidIdentifier(value: string, minLen = 1, maxLen = 80): boolean {
  return (
    value.length >= minLen &&
    value.length <= maxLen &&
    /^[a-zA-Z0-9._-]+$/.test(value)
  )
}

export function validationErrorResponse(error: ApiValidationError) {
  return NextResponse.json({ error: error.message }, { status: error.status })
}
