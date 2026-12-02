import 'server-only'

import ImageKit from '@imagekit/nodejs'

const privateKey = process.env.IMAGEKIT_PRIVATE_KEY

if (!privateKey) {
  throw new Error('IMAGEKIT_PRIVATE_KEY não configurada.')
}

export const imagekit = new ImageKit({
  privateKey
})
