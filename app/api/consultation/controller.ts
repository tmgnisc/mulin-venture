import { NextResponse } from 'next/server'

import { sendConsultationMail } from '@/lib/mail/mail-service'
import { consultationSchema } from '@/lib/schema'

// const RECAPTCHA_VERIFY_ENDPOINT = 'https://www.google.com/recaptcha/api/siteverify'

// type RecaptchaVerifyResponse = {
//   success: boolean
// }

const serviceLabelMap: Record<string, string> = {
  'biophilic-design': 'Biophilic Design',
  'landscape-rooftop-greening-design': 'Landscape & Rooftop Greening Design',
  'green-building-rating-system': 'Green Building Rating System',
  'plant-art-workshops': 'Plant Art Workshops',
  'garden-maintenance': 'Garden Maintenance',
}

export async function handleConsultationPost(request: Request) {
  // const recaptchaSecretKey = process.env.RECAPTCHA_SECRET_KEY
  // if (!recaptchaSecretKey) {
  //   return NextResponse.json({ ok: false, error: 'Server configuration error.' }, { status: 500 })
  // }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 })
  }

  const parsed = consultationSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Validation failed.',
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    )
  }

  const { fullName, organizationName = '', email, phone = '', serviceType, message } = parsed.data
  // const recaptchaToken = body.recaptchaToken?.trim()

  // const ipHeader = request.headers.get('x-forwarded-for')
  // const remoteIp = ipHeader ? ipHeader.split(',')[0]?.trim() : ''

  // const verifyBody = new URLSearchParams({
  //   secret: recaptchaSecretKey,
  //   response: recaptchaToken,
  // })
  // if (remoteIp) {
  //   verifyBody.set('remoteip', remoteIp)
  // }

  // let verifyResult: RecaptchaVerifyResponse
  // try {
  //   const verifyResponse = await fetch(RECAPTCHA_VERIFY_ENDPOINT, {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/x-www-form-urlencoded',
  //     },
  //     body: verifyBody,
  //   })

  //   if (!verifyResponse.ok) {
  //     return NextResponse.json({ ok: false, error: 'Captcha verification service unavailable.' }, { status: 502 })
  //   }

  //   verifyResult = (await verifyResponse.json()) as RecaptchaVerifyResponse
  // } catch {
  //   return NextResponse.json({ ok: false, error: 'Captcha verification failed.' }, { status: 502 })
  // }

  // if (!verifyResult.success) {
  //   return NextResponse.json({ ok: false, error: 'Captcha verification failed.' }, { status: 403 })
  // }

  const selectedService = serviceLabelMap[serviceType] || 'General Inquiry'

  try {
    await sendConsultationMail({
      fullName,
      organizationName,
      email,
      phone,
      selectedService,
      message,
    })
  } catch (error) {
    if (error instanceof Error && error.message === 'SMTP_CONFIG_INVALID') {
      return NextResponse.json({ ok: false, error: 'Server configuration error.' }, { status: 500 })
    }

    return NextResponse.json({ ok: false, error: 'Failed to send consultation request.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
