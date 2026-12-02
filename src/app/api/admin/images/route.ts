import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/src/auth'
import { imagekit } from '@/src/lib/imagekit/server'

export const runtime = 'nodejs'

const MAX_FILE_SIZE = 5 * 1024 * 1024

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

const FOLDERS = {
  cursos: '/cursos',
  publicacoes: '/publicacoes',
  depoimentos: '/depoimentos'
} as const

type ImageFolder = keyof typeof FOLDERS

async function checkAdmin() {
  const session = await auth()
  const adminEmail = process.env.ADMIN_EMAIL

  return Boolean(
    session?.user?.email &&
    adminEmail &&
    session.user.email.toLowerCase() === adminEmail.toLowerCase()
  )
}

function isValidFolder(value: string): value is ImageFolder {
  return Object.prototype.hasOwnProperty.call(FOLDERS, value)
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

// UPLOAD
export async function POST(request: NextRequest) {
  try {
    if (!(await checkAdmin())) {
      return jsonError('Não autorizado.', 401)
    }

    const formData = await request.formData()

    const file = formData.get('file')
    const folder = formData.get('folder')

    if (!(file instanceof File)) {
      return jsonError('Nenhum arquivo foi enviado.', 400)
    }

    if (typeof folder !== 'string' || !isValidFolder(folder)) {
      return jsonError('Pasta de destino inválida.', 400)
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return jsonError('Formato inválido. Envie JPG, PNG ou WebP.', 400)
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return jsonError('A imagem deve possuir no máximo 5 MB.', 400)
    }

    const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const fileName = `${crypto.randomUUID()}.${extension}`

    const buffer = Buffer.from(await file.arrayBuffer())

    const uploaded = await imagekit.files.upload({
      file: `data:${file.type};base64,${buffer.toString('base64')}`,
      fileName,
      folder: FOLDERS[folder],
      useUniqueFileName: true,
      isPrivateFile: false
    })

    return NextResponse.json({
      success: true,
      image: uploaded.url,
      imageFileId: uploaded.fileId,
      imageFilePath: uploaded.filePath
    })
  } catch (error) {
    console.error('Erro no upload ImageKit:', error)

    return jsonError('Não foi possível enviar a imagem.', 500)
  }
}

// DELETE
export async function DELETE(request: NextRequest) {
  try {
    if (!(await checkAdmin())) {
      return jsonError('Não autorizado.', 401)
    }

    const body = await request.json()

    const fileId = body.fileId
    const folder = body.folder

    if (
      typeof fileId !== 'string' ||
      !fileId.trim() ||
      typeof folder !== 'string' ||
      !isValidFolder(folder)
    ) {
      return jsonError('Dados inválidos para exclusão.', 400)
    }

    // Confere se o arquivo realmente pertence à pasta esperada.
    const file = await imagekit.files.get(fileId)

    if (!file.filePath?.startsWith(`${FOLDERS[folder]}/`)) {
      return jsonError('Arquivo não pertence à pasta informada.', 403)
    }

    await imagekit.files.delete(fileId)

    return NextResponse.json({
      success: true
    })
  } catch (error) {
    console.error('Erro ao excluir imagem ImageKit:', error)

    return jsonError('Não foi possível excluir a imagem.', 500)
  }
}
