import { getUploadAuthParams } from '@imagekit/next/server'
import { NextResponse } from 'next/server'

import { auth } from '@/src/auth'

export async function GET() {
  try {
    const session = await auth()
    const adminEmail = process.env.ADMIN_EMAIL

    if (
      !session?.user?.email ||
      !adminEmail ||
      session.user.email.toLowerCase() !== adminEmail.toLowerCase()
    ) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
    }

    const publicKey = process.env.IMAGEKIT_PUBLIC_KEY
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY

    if (!publicKey || !privateKey) {
      return NextResponse.json(
        { error: 'As credenciais do ImageKit não estão configuradas.' },
        { status: 500 }
      )
    }

    const { token, expire, signature } = getUploadAuthParams({
      publicKey,
      privateKey,
      expire: Math.floor(Date.now() / 1000) + 30 * 60
    })

    return NextResponse.json({
      token,
      expire,
      signature,
      publicKey
    })
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível autenticar o upload.' },
      { status: 500 }
    )
  }
}
