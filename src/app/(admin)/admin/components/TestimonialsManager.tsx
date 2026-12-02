'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

import {
  createTestimonial,
  deleteTestimonial,
  toggleTestimonialStatus,
  updateTestimonial
} from '@/src/lib/actions/testimonials'

import type { Testimonial, TestimonialInput } from '@/src/types/testimonial'
import { ImageUploader } from './ImageUploader'

const emptyForm: TestimonialInput = {
  name: '',
  role: '',
  text: '',
  image: '',
  imageFileId: '',
  imageFilePath: '',
  linkedin: '',
  order: 0,
  active: true
}

type Props = {
  initialTestimonials: Testimonial[]
}

const inputClassName =
  'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100'

const labelClassName = 'text-sm font-semibold text-gray-700'

const primaryButtonClassName =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClassName =
  'inline-flex min-h-9 items-center justify-center rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'

export function TestimonialsManager({ initialTestimonials }: Props) {
  const router = useRouter()

  const [testimonials, setTestimonials] = useState(initialTestimonials)
  const [form, setForm] = useState<TestimonialInput>(emptyForm)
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
      order: testimonials.length + 1
    })
    setEditingId(null)
    setError('')
    setSuccess('')
    setFormOpen(true)
  }

  function openEditForm(testimonial: Testimonial) {
    setForm({
      name: testimonial.name,
      role: testimonial.role,
      text: testimonial.text,
      image: testimonial.image || '',
      linkedin: testimonial.linkedin || '',
      order: testimonial.order,
      active: testimonial.active
    })

    setEditingId(testimonial.id)
    setError('')
    setSuccess('')
    setFormOpen(true)
  }

  function handleChange(
    field: keyof TestimonialInput,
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
          await updateTestimonial(editingId, form)

          setTestimonials(current =>
            current
              .map(testimonial =>
                testimonial.id === editingId
                  ? { ...testimonial, ...form }
                  : testimonial
              )
              .sort((a, b) => a.order - b.order)
          )

          setSuccess('Depoimento atualizado com sucesso.')
        } else {
          const result = await createTestimonial(form)

          const newTestimonial: Testimonial = {
            ...form,
            id: result.id
          }

          setTestimonials(current =>
            [...current, newTestimonial].sort((a, b) => a.order - b.order)
          )

          setSuccess('Depoimento cadastrado com sucesso.')
        }

        resetForm()
        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível salvar o depoimento.'
        )
      }
    })
  }

  function handleDelete(testimonial: Testimonial) {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir o depoimento de ${testimonial.name}?`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        await deleteTestimonial(testimonial.id)

        setTestimonials(current =>
          current.filter(item => item.id !== testimonial.id)
        )

        setSuccess('Depoimento excluído com sucesso.')
        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível excluir o depoimento.'
        )
      }
    })
  }

  function handleToggleStatus(testimonial: Testimonial) {
    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        await toggleTestimonialStatus(testimonial.id, !testimonial.active)

        setTestimonials(current =>
          current.map(item =>
            item.id === testimonial.id
              ? { ...item, active: !item.active }
              : item
          )
        )

        setSuccess(
          testimonial.active ? 'Depoimento desativado.' : 'Depoimento ativado.'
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

  const activeCount = testimonials.filter(
    testimonial => testimonial.active
  ).length

  return (
    <section className='flex w-full min-w-0 flex-col gap-6 text-gray-900'>
      <header className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
            Depoimentos
          </h1>

          <p className='mt-2 text-sm text-gray-500'>
            Gerencie os depoimentos e recomendações profissionais.
          </p>
        </div>

        <button
          type='button'
          onClick={openCreateForm}
          className={primaryButtonClassName}
          disabled={isPending}>
          + Novo depoimento
        </button>
      </header>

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

      {formOpen && (
        <div className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
          <div className='flex flex-col gap-5 p-5 sm:p-6'>
            <div className='border-b border-gray-100 pb-4'>
              <h2 className='text-lg font-bold text-gray-900'>
                {editingId ? 'Editar depoimento' : 'Novo depoimento'}
              </h2>

              <p className='mt-1 text-sm text-gray-500'>
                Preencha os dados da pessoa e o conteúdo do depoimento.
              </p>
            </div>

            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              <div className='flex flex-col gap-4 md:flex-row'>
                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>Nome</label>
                  <input
                    className={inputClassName}
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    placeholder='Nome da pessoa'
                    required
                  />
                </div>

                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>Cargo / função</label>
                  <input
                    className={inputClassName}
                    value={form.role}
                    onChange={e => handleChange('role', e.target.value)}
                    placeholder='Ex.: Diretora de Pessoas e Cultura'
                    required
                  />
                </div>
              </div>

              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>Texto do depoimento</label>
                <textarea
                  className={`${inputClassName} min-h-48 resize-y`}
                  value={form.text}
                  onChange={e => handleChange('text', e.target.value)}
                  placeholder='Digite o depoimento completo'
                  required
                />
              </div>

              <div className='flex flex-col gap-5 md:flex-row'>
                <div className='flex flex-1 flex-col gap-2'>
                  <ImageUploader
                    label='Foto do depoente (opcional)'
                    folder='depoimentos'
                    value={form.image || ''}
                    onChange={url => handleChange('image', url)}
                    shape='avatar'
                  />
                </div>

                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>LinkedIn (opcional)</label>
                  <input
                    type='url'
                    className={inputClassName}
                    value={form.linkedin || ''}
                    onChange={e => handleChange('linkedin', e.target.value)}
                    placeholder='https://www.linkedin.com/in/...'
                  />
                </div>
              </div>

              <div className='flex flex-col gap-4 sm:flex-row sm:items-end'>
                <div className='flex w-full flex-col gap-2 sm:w-40'>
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
                    checked={form.active}
                    onChange={e => handleChange('active', e.target.checked)}
                  />
                  <span className='text-sm font-medium text-gray-700'>
                    Exibir no site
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
                    'Cadastrar depoimento'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className='w-full overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm'>
        {testimonials.length === 0 ? (
          <div className='flex flex-col items-center gap-3 px-6 py-16 text-center'>
            <span className='text-4xl'>💬</span>
            <h3 className='text-lg font-bold text-gray-900'>
              Nenhum depoimento cadastrado
            </h3>
            <p className='text-sm text-gray-500'>
              Adicione sua primeira recomendação profissional.
            </p>
            <button
              type='button'
              className={`${primaryButtonClassName} min-h-9 px-3 py-1.5 text-xs`}
              onClick={openCreateForm}>
              Criar depoimento
            </button>
          </div>
        ) : (
          <table className='w-full min-w-[850px] border-collapse text-left text-sm'>
            <thead className='bg-gray-50'>
              <tr className='text-xs uppercase tracking-wide text-gray-500'>
                <th className='px-4 py-3 font-semibold'>Pessoa</th>
                <th className='px-4 py-3 font-semibold'>Depoimento</th>
                <th className='px-4 py-3 font-semibold'>Status</th>
                <th className='px-4 py-3 font-semibold'>Ordem</th>
                <th className='px-4 py-3 text-right font-semibold'>Ações</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-gray-100'>
              {testimonials.map(testimonial => (
                <tr
                  key={testimonial.id}
                  className='transition hover:bg-gray-50'>
                  <td className='px-4 py-4'>
                    <div className='flex min-w-56 items-center gap-3'>
                      {testimonial.image ? (
                        <img
                          src={testimonial.image}
                          alt=''
                          className='h-12 w-12 shrink-0 rounded-full object-cover'
                        />
                      ) : (
                        <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl'>
                          👤
                        </div>
                      )}

                      <div className='flex min-w-0 flex-col gap-1'>
                        <span className='font-semibold text-gray-900'>
                          {testimonial.name}
                        </span>
                        <span className='text-xs text-gray-500'>
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className='px-4 py-4'>
                    <p className='line-clamp-3 max-w-xs text-sm text-gray-600'>
                      {testimonial.text}
                    </p>
                  </td>

                  <td className='px-4 py-4'>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        testimonial.active
                          ? 'border border-green-200 bg-green-50 text-green-700'
                          : 'border border-gray-200 bg-gray-100 text-gray-600'
                      }`}>
                      {testimonial.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>

                  <td className='px-4 py-4 text-gray-600'>
                    {testimonial.order}
                  </td>

                  <td className='px-4 py-4'>
                    <div className='flex justify-end gap-2'>
                      <button
                        type='button'
                        className={secondaryButtonClassName}
                        onClick={() => openEditForm(testimonial)}
                        disabled={isPending}>
                        Editar
                      </button>

                      <button
                        type='button'
                        className={`inline-flex min-h-9 items-center justify-center rounded-xl border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          testimonial.active
                            ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                            : 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
                        }`}
                        onClick={() => handleToggleStatus(testimonial)}
                        disabled={isPending}>
                        {testimonial.active ? 'Desativar' : 'Ativar'}
                      </button>

                      <button
                        type='button'
                        className='inline-flex min-h-9 items-center justify-center rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50'
                        onClick={() => handleDelete(testimonial)}
                        disabled={isPending}>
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

      <div className='flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500'>
        <span>Total: {testimonials.length}</span>
        <span>Ativos: {activeCount}</span>
        <span>Inativos: {testimonials.length - activeCount}</span>
      </div>
    </section>
  )
}
