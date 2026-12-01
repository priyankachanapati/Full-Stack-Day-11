export class ApiError extends Error {
  readonly status: number
  readonly fields: Record<string, string>

  constructor(message: string, status = 0, fields: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

interface ValidationItem {
  loc: (string | number)[]
  msg: string
}

function toApiError(status: number, body: unknown): ApiError {
  const detail = (body as { detail?: string | ValidationItem[] } | null)?.detail
  if (Array.isArray(detail)) {
    const fields = Object.fromEntries(detail.map((item) => [String(item.loc.at(-1)), item.msg]))
    return new ApiError('Please correct the highlighted fields.', status, fields)
  }
  return new ApiError(typeof detail === 'string' ? detail : `The server returned an error (${status}).`, status)
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = import.meta.env.VITE_API_BASE_URL
  if (!base) throw new ApiError('VITE_API_BASE_URL is not set.')
  let response: Response
  try {
    response = await fetch(`${base}${path}`, {
      ...init,
      headers: init.body ? { 'Content-Type': 'application/json' } : undefined,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new ApiError('Cannot reach the server. Check that the API is running, then try again.')
  }
  const body: unknown = await response.json().catch(() => null)
  if (!response.ok) throw toApiError(response.status, body)
  return body as T
}
