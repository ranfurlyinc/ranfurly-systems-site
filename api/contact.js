const recipient = 'hello@ranfurly.us'
const defaultSender = 'ranfurly Website <contact@send.ranfurly.us>'

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  let body = request.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return response.status(400).json({ error: 'Invalid request.' })
    }
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return response.status(400).json({ error: 'Invalid request.' })
  }

  // Quietly accept likely bot submissions without sending an email.
  if (cleanText(body.website, 200)) return response.status(200).json({ ok: true })

  const name = cleanText(body.name, 100)
  const email = cleanText(body.email, 254)
  const company = cleanText(body.company, 120)
  const need = cleanText(body.need, 200)
  const guide = cleanText(body.guide, 100)
  const budget = cleanText(body.budget, 100)
  const timeline = cleanText(body.timeline, 100)
  const callDate = cleanText(body.callDate, 20)
  const callTime = cleanText(body.callTime, 20)
  const callZone = cleanText(body.callZone, 80)
  const callZoneDetails = cleanText(body.callZoneDetails, 80)
  const message = cleanText(body.message, 5000)

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return response.status(400).json({ error: 'Please check your name, email, and message.' })
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('Contact form is missing RESEND_API_KEY.')
    return response.status(503).json({ error: 'Email is temporarily unavailable.' })
  }

  const html = `
    <h2>New ranfurly website inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || 'Not provided')}</p>
    <p><strong>Project type:</strong> ${escapeHtml(need || 'Not provided')}</p>
    <p><strong>Guide source:</strong> ${escapeHtml(guide || 'Not provided')}</p>
    <p><strong>Budget:</strong> ${escapeHtml(budget || 'Not provided')}</p>
    <p><strong>Timeline:</strong> ${escapeHtml(timeline || 'Not provided')}</p>
    <p><strong>Preferred call:</strong> ${escapeHtml([callDate, callTime, callZone, callZoneDetails].filter(Boolean).join(' ') || 'Not requested')}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replaceAll('\n', '<br>')}</p>
  `

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || defaultSender,
        to: [recipient],
        reply_to: email,
        subject: `New website inquiry from ${name.replace(/[\r\n]+/g, ' ')}`,
        html,
      }),
    })

    if (!resendResponse.ok) {
      console.error('Resend rejected a contact message:', resendResponse.status)
      return response.status(502).json({ error: 'We could not send your message right now.' })
    }

    return response.status(200).json({ ok: true })
  } catch (error) {
    console.error('Contact email request failed:', error)
    return response.status(502).json({ error: 'We could not send your message right now.' })
  }
}
