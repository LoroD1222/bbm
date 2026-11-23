import {revalidateTag} from 'next/cache'
import type {NextRequest} from 'next/server'
import {NextResponse} from 'next/server'
import {parseBody} from 'next-sanity/webhook'

type SanityWebhookBody = {
  _type?: string
  slug?: string | {current?: string}
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    console.error('Sanity revalidation is not configured: SANITY_REVALIDATE_SECRET is missing.')
    return NextResponse.json({error: 'Revalidation is not configured.'}, {status: 503})
  }

  try {
    const {body, isValidSignature} = await parseBody<SanityWebhookBody>(request, secret)
    if (!isValidSignature) return NextResponse.json({error: 'Invalid signature.'}, {status: 401})

    revalidateTag('trips', 'max')
    const slug = typeof body?.slug === 'string' ? body.slug : body?.slug?.current
    if (body?._type === 'trip' && slug) revalidateTag(`trip:${slug}`, 'max')

    return NextResponse.json({revalidated: true, now: Date.now()})
  } catch (error) {
    console.error('Sanity revalidation failed.', error)
    return NextResponse.json({error: 'Invalid webhook payload.'}, {status: 400})
  }
}
