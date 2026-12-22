const endpoint = 'https://platform.ravity.io/ingestion/dataIngestion'

function reply(status, body, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const fields = {}
  for (const [key, max] of Object.entries({
    fullName: 200,
    email: 254,
    company: 200,
    jobTitle: 200,
    additionalInfo: 4000,
  })) {
    const value = key === 'additionalInfo' && input[key] === undefined ? '' : input[key]
    if (
      typeof value !== 'string' ||
      value.length > max ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)
    )
      return null
    if (key !== 'additionalInfo' && (!value.trim() || /[\r\n\t]/.test(value))) return null
    fields[key] = value.trim()
  }
  if (
    !['access', 'demo'].includes(input.type) ||
    !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(fields.email)
  )
    return null
  return { ...fields, type: input.type }
}

// The original endpoint acknowledges requests with an HTTP success and JSON.
// Treat an explicit failure inside an otherwise successful batch as a failure.
function acknowledged(value) {
  if (Array.isArray(value)) return value.length > 0 && value.every(acknowledged)
  if (typeof value === 'string') return /^(ok|success|accepted|created)$/i.test(value.trim())
  if (!value || typeof value !== 'object') return value === true
  if (!Object.keys(value).length || value.error || value.errors?.length) return false
  return ![value.ok, value.success, value.status, value.statusCode].some(
    (flag) =>
      flag === false || /^(error|fail|failed|failure|false|rejected|denied|[45]\d{2})$/i.test(flag),
  )
}

// A single Web Request handler is shared by the local server and Vercel.
export async function requestDemo(req, env = process.env, send = globalThis.fetch) {
  if (req.method !== 'POST') return reply(405, { ok: false }, { Allow: 'POST' })
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers.get('content-type') || ''))
    return reply(415, { ok: false })
  const chunks = []
  let size = 0
  for await (const chunk of req.body || []) {
    size += chunk.length
    if (size > 32768) return reply(413, { ok: false })
    chunks.push(chunk)
  }
  let data
  try {
    data = validate(JSON.parse(Buffer.concat(chunks).toString('utf8')))
  } catch {
    return reply(400, { ok: false })
  }
  if (!data) return reply(422, { ok: false })
  const id = env.RAVITY_INGESTION_ID?.trim()
  const secret = env.RAVITY_INGESTION_SECRET?.trim()
  if (!id || !secret) return reply(503, { ok: false, unconfigured: true })

  // The spelling of bussiness_email and the single-item array match Ravity’s API.
  const payload = [
    {
      action: 'add user',
      requesttype: data.type === 'access' ? 'Request Access' : 'Request Demo',
      fullname: data.fullName,
      bussiness_email: data.email,
      company: data.company,
      login_email: data.email,
      jobtitle: data.jobTitle,
      additionalinfo: data.additionalInfo,
    },
  ]
  try {
    const response = await send(endpoint, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
      headers: { 'Content-Type': 'application/json', IngestionId: id, IngestionSecret: secret },
      body: JSON.stringify(payload),
    })
    const result = await response.json()
    if (!response.ok || !acknowledged(result)) {
      return reply(502, { ok: false })
    }
    return reply(200, { ok: true })
  } catch (error) {
    return reply(error.name === 'TimeoutError' ? 504 : 502, { ok: false })
  }
}
