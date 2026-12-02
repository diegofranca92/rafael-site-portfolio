import 'server-only'

import { imagekit } from '@/src/lib/imagekit/server'

type ImageFolder = 'cursos' | 'publicacoes' | 'depoimentos'

const FOLDERS: Record<ImageFolder, string> = {
  cursos: '/cursos/',
  publicacoes: '/publicacoes/',
  depoimentos: '/depoimentos/'
}

export async function deleteImageKitFile(
  fileId: string | undefined,
  folder: ImageFolder
) {
  if (!fileId) return

  try {
    const file = await imagekit.files.get(fileId)

    if (!file.filePath?.startsWith(FOLDERS[folder])) {
      console.error('ImageKit: arquivo fora da pasta esperada.')
      return
    }

    await imagekit.files.delete(fileId)
  } catch (error) {
    // A exclusão do registro não deve ser desfeita
    // por uma falha na limpeza do arquivo.
    console.error('ImageKit: falha ao excluir arquivo:', error)
  }
}
