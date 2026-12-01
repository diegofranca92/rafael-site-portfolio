'use client'

import { upload } from '@imagekit/next'
import { useEffect, useState } from 'react'

type ImageUploaderProps = {
  value: string
  onChange: (url: string) => void
  folder: 'cursos' | 'publicacoes' | 'depoimentos'
  label?: string
  required?: boolean
  shape?: 'cover' | 'avatar'
}

type UploadAuthResponse = {
  token: string
  expire: number
  signature: string
  publicKey: string
}

export function ImageUploader({
  value,
  onChange,
  folder,
  label = 'Imagem',
  required = false,
  shape = 'cover'
}: ImageUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [localPreview, setLocalPreview] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!selectedFile) {
      setLocalPreview('')
      return
    }

    const previewUrl = URL.createObjectURL(selectedFile)

    setLocalPreview(previewUrl)

    return () => {
      URL.revokeObjectURL(previewUrl)
    }
  }, [selectedFile])

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    setError('')
    setSuccess('')
    setProgress(0)

    if (!file) {
      setSelectedFile(null)
      return
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!allowedTypes.includes(file.type)) {
      setError('Selecione uma imagem JPG, PNG ou WebP.')
      event.target.value = ''
      setSelectedFile(null)
      return
    }

    const maxSize = 5 * 1024 * 1024

    if (file.size > maxSize) {
      setError('A imagem deve ter no máximo 5 MB.')
      event.target.value = ''
      setSelectedFile(null)
      return
    }

    setSelectedFile(file)
  }

  async function handleUpload() {
    if (!selectedFile || isUploading) return

    setError('')
    setSuccess('')
    setProgress(0)
    setIsUploading(true)

    try {
      const authResponse = await fetch('/api/admin/imagekit-auth', {
        method: 'GET',
        cache: 'no-store'
      })

      const authData = await authResponse.json()

      if (!authResponse.ok) {
        throw new Error(authData.error || 'Falha na autenticação do upload.')
      }

      const authParams = authData as UploadAuthResponse

      const response = await upload({
        file: selectedFile,
        fileName: selectedFile.name,
        token: authParams.token,
        expire: authParams.expire,
        signature: authParams.signature,
        publicKey: authParams.publicKey,
        folder: `/${folder}`,
        useUniqueFileName: true,
        isPrivateFile: false,
        onProgress: event => {
          if (event.total > 0) {
            setProgress(Math.round((event.loaded / event.total) * 100))
          }
        }
      })

      if (!response.url) {
        throw new Error('O ImageKit não retornou a URL da imagem.')
      }

      onChange(response.url)

      setSuccess('Imagem enviada com sucesso.')
      setSelectedFile(null)
      setProgress(100)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Não foi possível enviar a imagem.'
      )
    } finally {
      setIsUploading(false)
    }
  }

  const preview = localPreview || value

  const previewClass =
    shape === 'avatar'
      ? 'w-24 h-24 rounded-full object-cover'
      : 'w-full max-w-sm h-48 rounded-xl object-cover'

  return (
    <div className='flex flex-col gap-3'>
      <label className='label font-semibold'>
        {label}
        {required && <span className='text-error ml-1'>*</span>}
      </label>

      <div className='flex flex-col gap-3'>
        <input
          type='file'
          accept='image/jpeg,image/png,image/webp'
          className='file-input file-input-bordered w-full'
          onChange={handleFileChange}
          disabled={isUploading}
        />

        <p className='text-xs text-base-content/60'>
          Formatos aceitos: JPG, PNG e WebP. Tamanho máximo: 5 MB.
        </p>

        {preview && (
          <div className='flex flex-col gap-2'>
            <span className='text-sm font-medium'>
              {localPreview ? 'Prévia da imagem selecionada' : 'Imagem atual'}
            </span>

            <img
              src={preview}
              alt='Prévia da imagem'
              className={`${previewClass} border border-base-300`}
            />
          </div>
        )}

        {selectedFile && (
          <div className='flex flex-col gap-2'>
            <span className='text-sm text-base-content/70'>
              Arquivo: {selectedFile.name}
            </span>

            <button
              type='button'
              className='btn btn-primary w-full sm:w-fit'
              onClick={handleUpload}
              disabled={isUploading}>
              {isUploading ? (
                <>
                  <span className='loading loading-spinner loading-sm' />
                  Enviando imagem...
                </>
              ) : (
                'Enviar imagem para o ImageKit'
              )}
            </button>
          </div>
        )}

        {isUploading && (
          <div className='flex flex-col gap-2'>
            <progress
              className='progress progress-primary w-full'
              value={progress}
              max={100}
            />

            <span className='text-xs text-base-content/60'>
              {progress}% enviado
            </span>
          </div>
        )}

        {error && (
          <div role='alert' className='alert alert-error'>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div role='status' className='alert alert-success'>
            <span>{success}</span>
          </div>
        )}

        {value && (
          <button
            type='button'
            className='btn btn-ghost btn-sm w-fit'
            onClick={() => {
              onChange('')
              setSelectedFile(null)
              setSuccess('')
              setError('')
              setProgress(0)
            }}
            disabled={isUploading}>
            Remover imagem do formulário
          </button>
        )}
      </div>
    </div>
  )
}
