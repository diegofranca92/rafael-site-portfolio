'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

import {
  createPublication,
  deletePublication,
  togglePublicationStatus,
  updatePublication
} from '@/src/lib/actions/publications'

import type { Publication, PublicationInput } from '@/src/types/publication'
import { ImageUploader } from './ImageUploader'

const emptyForm: PublicationInput = {
  title: '',
  description: '',
  category: '',
  institution: '',
  image: '',
  imageFileId: '',
  imageFilePath: '',
  alt: '',
  link: '',
  order: 0,
  published: false
}

type Props = {
  initialPublications: Publication[]
}

const inputClassName =
  'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100'

const labelClassName = 'text-sm font-semibold text-gray-700'

const primaryButtonClassName =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClassName =
  'inline-flex min-h-9 items-center justify-center rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'

export function PublicationsManager({ initialPublications }: Props) {
  const router = useRouter()

  const [publications, setPublications] = useState(initialPublications)
  const [form, setForm] = useState<PublicationInput>(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [isPending, startTransition] = useTransition()

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
    setFormOpen(false)
    setError('')
  }

  function openCreateForm() {
    setForm({
      ...emptyForm,
      order: publications.length + 1
    })

    setEditingId(null)
    setError('')
    setSuccess('')
    setFormOpen(true)
  }

  function openEditForm(publication: Publication) {
    setForm({
      title: publication.title,
      description: publication.description,
      category: publication.category,
      institution: publication.institution,
      image: publication.image,
      alt: publication.alt,
      link: publication.link || '',
      order: publication.order,
      published: publication.published
    })

    setEditingId(publication.id)
    setError('')
    setSuccess('')
    setFormOpen(true)
  }

  function handleChange(
    field: keyof PublicationInput,
    value: string | boolean
  ) {
    setForm(current => ({
      ...current,
      [field]: field === 'order' ? Number(value) : value
    }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        if (editingId) {
          await updatePublication(editingId, form)

          setPublications(current =>
            current.map(publication =>
              publication.id === editingId
                ? { ...publication, ...form }
                : publication
            )
          )

          setSuccess('Publicação atualizada com sucesso.')
        } else {
          const result = await createPublication(form)

          const newPublication: Publication = {
            ...form,
            id: result.id
          }

          setPublications(current =>
            [...current, newPublication].sort((a, b) => a.order - b.order)
          )

          setSuccess('Publicação criada com sucesso.')
        }

        resetForm()
        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível salvar a publicação.'
        )
      }
    })
  }

  function handleDelete(publication: Publication) {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir "${publication.title}"? Essa ação não pode ser desfeita.`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        await deletePublication(publication.id)

        setPublications(current =>
          current.filter(item => item.id !== publication.id)
        )

        setSuccess('Publicação excluída com sucesso.')
        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível excluir a publicação.'
        )
      }
    })
  }

  function handleToggleStatus(publication: Publication) {
    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        await togglePublicationStatus(publication.id, !publication.published)

        setPublications(current =>
          current.map(item =>
            item.id === publication.id
              ? { ...item, published: !item.published }
              : item
          )
        )

        setSuccess(
          publication.published
            ? 'Publicação desativada.'
            : 'Publicação ativada.'
        )

        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível alterar o status.'
        )
      }
    })
  }

  return (
    <section className='flex w-full min-w-0 flex-col gap-6 text-gray-900'>
      {/* CABEÇALHO */}
      <header className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
            Publicações
          </h1>

          <p className='mt-2 text-sm text-gray-500'>
            Gerencie os materiais, artigos e produções do portfólio.
          </p>
        </div>

        <button
          type='button'
          onClick={openCreateForm}
          className={primaryButtonClassName}
          disabled={isPending}>
          + Nova publicação
        </button>
      </header>

      {/* FEEDBACK */}
      {error && (
        <div
          role='alert'
          className='rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700'>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role='status'
          className='rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700'>
          <span>{success}</span>
        </div>
      )}

      {/* FORMULÁRIO */}
      {formOpen && (
        <div className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
          <div className='flex flex-col gap-5 p-5 sm:p-6'>
            <div className='border-b border-gray-100 pb-4'>
              <h2 className='text-lg font-bold text-gray-900'>
                {editingId ? 'Editar publicação' : 'Nova publicação'}
              </h2>

              <p className='mt-1 text-sm text-gray-500'>
                Preencha as informações da publicação abaixo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>Título</label>

                <input
                  type='text'
                  className={inputClassName}
                  placeholder='Título da publicação'
                  value={form.title}
                  onChange={e => handleChange('title', e.target.value)}
                  required
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>Descrição</label>

                <textarea
                  className={`${inputClassName} min-h-32 resize-y`}
                  placeholder='Descrição da publicação'
                  value={form.description}
                  onChange={e => handleChange('description', e.target.value)}
                  required
                />
              </div>

              <div className='flex flex-col gap-4 md:flex-row'>
                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>Categoria</label>

                  <input
                    type='text'
                    className={inputClassName}
                    placeholder='Ex.: Livro, Cartilha, Artigo'
                    value={form.category}
                    onChange={e => handleChange('category', e.target.value)}
                    required
                  />
                </div>

                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>Instituição</label>

                  <input
                    type='text'
                    className={inputClassName}
                    placeholder='Instituição ou veículo'
                    value={form.institution}
                    onChange={e => handleChange('institution', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className='flex flex-col gap-2'>
                <ImageUploader
                  label='Imagem da publicação'
                  folder='publicacoes'
                  value={form.image}
                  onChange={url => handleChange('image', url)}
                  required
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>
                  Texto alternativo da imagem (Alt)
                </label>

                <input
                  type='text'
                  className={inputClassName}
                  placeholder='Descreva a imagem para acessibilidade'
                  value={form.alt}
                  onChange={e => handleChange('alt', e.target.value)}
                  required
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>
                  Link externo (opcional)
                </label>

                <input
                  type='url'
                  className={inputClassName}
                  placeholder='https://...'
                  value={form.link || ''}
                  onChange={e => handleChange('link', e.target.value)}
                />
              </div>

              <div className='flex flex-col gap-4 md:flex-row md:items-end'>
                <div className='flex w-full flex-col gap-2 md:w-40'>
                  <label className={labelClassName}>Ordem</label>

                  <input
                    type='number'
                    min={0}
                    className={inputClassName}
                    value={form.order}
                    onChange={e => handleChange('order', e.target.value)}
                    required
                  />
                </div>

                <label className='flex cursor-pointer items-center gap-3 pb-2'>
                  <input
                    type='checkbox'
                    className='h-4 w-4 rounded border-gray-300 accent-blue-700'
                    checked={form.published}
                    onChange={e => handleChange('published', e.target.checked)}
                  />

                  <span className='text-sm font-medium text-gray-700'>
                    Publicar no site
                  </span>
                </label>
              </div>

              <div className='mt-3 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row'>
                <button
                  type='button'
                  className={secondaryButtonClassName}
                  onClick={resetForm}
                  disabled={isPending}>
                  Cancelar
                </button>

                <button
                  type='submit'
                  className={primaryButtonClassName}
                  disabled={isPending}>
                  {isPending ? (
                    <>
                      <span className='h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white' />
                      Salvando...
                    </>
                  ) : editingId ? (
                    'Salvar alterações'
                  ) : (
                    'Cadastrar publicação'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LISTAGEM */}
      <div className='w-full overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm'>
        {publications.length === 0 ? (
          <div className='flex flex-col items-center justify-center gap-3 px-6 py-16 text-center'>
            <span className='text-4xl'>📚</span>

            <h3 className='text-lg font-bold text-gray-900'>
              Nenhuma publicação cadastrada
            </h3>

            <p className='text-sm text-gray-500'>
              Comece adicionando sua primeira publicação.
            </p>

            <button
              type='button'
              className={`${primaryButtonClassName} min-h-9 px-3 py-1.5 text-xs`}
              onClick={openCreateForm}>
              Criar publicação
            </button>
          </div>
        ) : (
          <table className='w-full min-w-[760px] border-collapse text-left text-sm'>
            <thead className='bg-gray-50'>
              <tr className='text-xs uppercase tracking-wide text-gray-500'>
                <th className='px-4 py-3 font-semibold'>Publicação</th>
                <th className='px-4 py-3 font-semibold'>Instituição</th>
                <th className='px-4 py-3 font-semibold'>Status</th>
                <th className='px-4 py-3 font-semibold'>Ordem</th>
                <th className='px-4 py-3 text-right font-semibold'>Ações</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-gray-100'>
              {publications.map(publication => (
                <tr
                  key={publication.id}
                  className='transition hover:bg-gray-50'>
                  <td className='px-4 py-4'>
                    <div className='flex min-w-64 items-center gap-3'>
                      <div className='h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-100'>
                        <img
                          src={publication.image}
                          alt={publication.alt}
                          className='h-full w-full object-cover'
                        />
                      </div>

                      <div className='flex min-w-0 flex-col gap-1'>
                        <span className='font-semibold text-gray-900'>
                          {publication.title}
                        </span>

                        <span className='text-xs text-gray-500'>
                          {publication.category}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className='px-4 py-4 text-gray-600'>
                    {publication.institution}
                  </td>

                  <td className='px-4 py-4'>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        publication.published
                          ? 'border border-green-200 bg-green-50 text-green-700'
                          : 'border border-gray-200 bg-gray-100 text-gray-600'
                      }`}>
                      {publication.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>

                  <td className='px-4 py-4 text-gray-600'>
                    {publication.order}
                  </td>

                  <td className='px-4 py-4'>
                    <div className='flex justify-end gap-2'>
                      <button
                        type='button'
                        className={secondaryButtonClassName}
                        onClick={() => openEditForm(publication)}
                        disabled={isPending}
                        title='Editar'>
                        Editar
                      </button>

                      <button
                        type='button'
                        className={`inline-flex min-h-9 items-center justify-center rounded-xl border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          publication.published
                            ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                            : 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
                        }`}
                        onClick={() => handleToggleStatus(publication)}
                        disabled={isPending}
                        title={
                          publication.published ? 'Despublicar' : 'Publicar'
                        }>
                        {publication.published ? 'Desativar' : 'Ativar'}
                      </button>

                      <button
                        type='button'
                        className='inline-flex min-h-9 items-center justify-center rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50'
                        onClick={() => handleDelete(publication)}
                        disabled={isPending}
                        title='Excluir'>
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* RESUMO */}
      <div className='flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500'>
        <span>Total: {publications.length}</span>

        <span>Publicadas: {publications.filter(p => p.published).length}</span>

        <span>Rascunhos: {publications.filter(p => !p.published).length}</span>
      </div>
    </section>
  )
}
