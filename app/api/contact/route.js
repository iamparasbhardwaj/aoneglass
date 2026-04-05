import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, phone, location, requirement } = body

    if (!name || !phone || !location || !requirement) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    // Sanitize inputs
    const safeName = String(name).slice(0, 100)
    const safePhone = String(phone).slice(0, 20)
    const safeLocation = String(location).slice(0, 50)
    const safeRequirement = String(requirement).slice(0, 100)

    // Log the lead (always, as a fallback record)
    console.log('[LEAD]', { name: safeName, phone: safePhone, location: safeLocation, requirement: safeRequirement })

    // Send email only if SMTP is configured
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_PORT === '465',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"A ONE Glass Website" <${process.env.SMTP_USER}>`,
        to: process.env.SMTP_TO || process.env.SMTP_USER,
        subject: `New Quote Request from ${safeName}`,
        html: `
          <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f7f9fb;">
            <h2 style="color: #002046; margin-bottom: 24px;">New Quote Request — A ONE Glass</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e0e3e5; color: #44474e; width: 40%;">Name</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e0e3e5; color: #191c1e; font-weight: 600;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e0e3e5; color: #44474e;">Phone</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e0e3e5; color: #191c1e; font-weight: 600;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e0e3e5; color: #44474e;">Location</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e0e3e5; color: #191c1e; font-weight: 600;">${safeLocation}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #44474e;">Glass Requirement</td>
                <td style="padding: 12px 0; color: #191c1e; font-weight: 600;">${safeRequirement}</td>
              </tr>
            </table>
            <p style="margin-top: 24px; color: #74777f; font-size: 12px;">Submitted via aoneglass.com contact form.</p>
          </div>
        `,
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[CONTACT API ERROR]', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
