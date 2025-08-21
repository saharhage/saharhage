// server/api/contact.post.ts
import { defineEventHandler, readBody, createError, setResponseStatus } from 'h3'
import sgMail from '@sendgrid/mail'

/** Basic email regex (good enough for form validation) */
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

/** Escape HTML to prevent injection in email body */
const escapeHtml = (str: string) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '')

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody<{
      name?: string
      email?: string
      company?: string
      phone?: string
      service?: string
      budget?: string
      timeline?: string
      message?: string
    }>(event)

    const name = (body.name || '').trim()
    const email = (body.email || '').trim()
    const company = (body.company || '').trim()
    const phone = (body.phone || '').trim()
    const service = (body.service || '').trim()
    const budget = (body.budget || '').trim()
    const timeline = (body.timeline || '').trim()
    const message = (body.message || '').trim()

    if (!name || !email || !service || !message) {
      throw createError({ statusCode: 400, statusMessage: 'Missing required fields' })
    }
    if (!isEmail(email)) {
      throw createError({ statusCode: 400, statusMessage: 'Invalid email address' })
    }
    if (!process.env.SENDGRID_API_KEY) {
      throw createError({ statusCode: 500, statusMessage: 'SENDGRID_API_KEY is not set' })
    }

    const FROM = process.env.CONTACT_FROM || 'Website Form <hello@saharhage.com>' // must be verified in SendGrid
    const TO = process.env.CONTACT_TO || 'hello@saharhage.com'

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
        <h2 style="color:#111; border-bottom:2px solid #efc3ca; padding-bottom:10px; margin-bottom:16px;">
          New Project Inquiry
        </h2>

        <div style="background:#f8f9fa; padding:16px 20px; border-radius:8px; margin:16px 0;">
          <h3 style="color:#333; margin:0 0 10px;">Contact Information</h3>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
          ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        </div>

        <div style="background:#f8f9fa; padding:16px 20px; border-radius:8px; margin:16px 0;">
          <h3 style="color:#333; margin:0 0 10px;">Project Details</h3>
          <p><strong>Service Needed:</strong> ${escapeHtml(service)}</p>
          ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ''}
          ${timeline ? `<p><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>` : ''}
        </div>

        <div style="background:#f8f9fa; padding:16px 20px; border-radius:8px; margin:16px 0;">
          <h3 style="color:#333; margin:0 0 10px;">Message</h3>
          <pre style="white-space:pre-wrap; line-height:1.6; margin:0;">${escapeHtml(message)}</pre>
        </div>

        <div style="text-align:center; margin-top:20px; padding-top:16px; border-top:1px solid #eee; color:#666; font-size:13px;">
          Sent from the website contact form.
        </div>
      </div>
    `

    await sgMail.send({
      to: TO,
      from: FROM,                 // must be a verified sender/domain in SendGrid
      replyTo: { email },         // replies go to the visitor
      subject: `New Project Inquiry: ${service} — ${name}`,
      html,
      // Optional plain-text fallback:
      text:
`New Project Inquiry

Name: ${name}
Email: ${email}
${company ? `Company: ${company}\n` : ''}${phone ? `Phone: ${phone}\n` : ''}
Service: ${service}
${budget ? `Budget: ${budget}\n` : ''}${timeline ? `Timeline: ${timeline}\n` : ''}

Message:
${message}
`,
      // Optional: add SendGrid categories/metadata if you want to filter in dashboard
      categories: ['contact-form'],
    })

    setResponseStatus(event, 200)
    return { success: true, message: "Thank you! Your message has been sent." }

  } catch (error: any) {
    console.error('SendGrid error:', error?.response?.body || error)

    let status = 500
    let msg = 'Failed to send message. Please try again later.'

    const sgStatus = error?.code || error?.response?.statusCode
    if (sgStatus === 401) {
      status = 502
      msg = 'SendGrid authentication failed. Check SENDGRID_API_KEY.'
    } else if (sgStatus === 403) {
      status = 400
      msg = 'Sender is not verified in SendGrid. Verify Single Sender or authenticate your domain.'
    } else if (error?.response?.body?.errors?.length) {
      status = 400
      msg = error.response.body.errors.map((e: any) => e.message).join(' ')
    }

    setResponseStatus(event, status)
    return {
      success: false,
      message: msg,
      debug: process.env.NODE_ENV === 'development'
        ? (error?.response?.body || { code: error.code, message: error.message })
        : undefined
    }
  }
})