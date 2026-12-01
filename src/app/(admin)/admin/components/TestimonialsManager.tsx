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
    <section className='w-full flex flex-col gap-6'>
      <header className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <div>
          <h1 className='text-2xl md:text-3xl font-bold'>Depoimentos</h1>

          <p className='text-base-content/60 mt-2'>
            Gerencie os depoimentos e recomendações profissionais.
          </p>
        </div>

        <button
          type='button'
          onClick={openCreateForm}
          className='btn btn-primary'
          disabled={isPending}>
          + Novo depoimento
        </button>
      </header>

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

      {formOpen && (
        <div className='card bg-base-100 border border-base-300 shadow-sm'>
          <div className='card-body'>
            <h2 className='card-title'>
              {editingId ? 'Editar depoimento' : 'Novo depoimento'}
            </h2>

            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              <div className='flex flex-col md:flex-row gap-4'>
                <div className='flex-1 flex flex-col gap-2'>
                  <label className='label font-semibold'>Nome</label>
                  <input
                    className='input input-bordered w-full'
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    placeholder='Nome da pessoa'
                    required
                  />
                </div>

                <div className='flex-1 flex flex-col gap-2'>
                  <label className='label font-semibold'>Cargo / função</label>
                  <input
                    className='input input-bordered w-full'
                    value={form.role}
                    onChange={e => handleChange('role', e.target.value)}
                    placeholder='Ex.: Diretora de Pessoas e Cultura'
                    required
                  />
                </div>
              </div>

              <div className='flex flex-col gap-2'>
                <label className='label font-semibold'>
                  Texto do depoimento
                </label>
                <textarea
                  className='textarea textarea-bordered w-full min-h-48'
                  value={form.text}
                  onChange={e => handleChange('text', e.target.value)}
                  placeholder='Digite o depoimento completo'
                  required
                />
              </div>

              <div className='flex flex-col md:flex-row gap-4'>
                <div className='flex-1 flex flex-col gap-2'>
                  <label className='label font-semibold'>
                    URL da foto (opcional)
                  </label>
                  <input
                    type='url'
                    className='input input-bordered w-full'
                    value={form.image || ''}
                    onChange={e => handleChange('image', e.target.value)}
                    placeholder='https://...'
                  />

                  <ImageUploader
                    label='Foto do depoente (opcional)'
                    folder='depoimentos'
                    value={form.image || ''}
                    onChange={url => handleChange('image', url)}
                    shape='avatar'
                  />
                </div>

                <div className='flex-1 flex flex-col gap-2'>
                  <label className='label font-semibold'>
                    LinkedIn (opcional)
                  </label>
                  <input
                    type='url'
                    className='input input-bordered w-full'
                    value={form.linkedin || ''}
                    onChange={e => handleChange('linkedin', e.target.value)}
                    placeholder='https://www.linkedin.com/in/...'
                  />
                </div>
              </div>

              {form.image && (
                <div className='flex items-center gap-3'>
                  <img
                    src={form.image}
                    alt='Prévia da foto'
                    className='w-16 h-16 rounded-full object-cover border border-base-300'
                  />
                  <span className='text-sm text-base-content/60'>
                    Prévia da foto do depoente
                  </span>
                </div>
              )}

              <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
                <div className='flex flex-col gap-2 w-full sm:w-40'>
                  <label className='label font-semibold'>Ordem</label>
                  <input
                    type='number'
                    min={0}
                    className='input input-bordered w-full'
                    value={form.order}
                    onChange={e => handleChange('order', e.target.value)}
                    required
                  />
                </div>

                <label className='label cursor-pointer justify-start gap-3 sm:mt-7'>
                  <input
                    type='checkbox'
                    className='toggle toggle-primary'
                    checked={form.active}
                    onChange={e => handleChange('active', e.target.checked)}
                  />
                  <span className='label-text font-medium'>Exibir no site</span>
                </label>
              </div>

              <div className='flex flex-col-reverse sm:flex-row justify-end gap-3 mt-3'>
                <button
                  type='button'
                  className='btn btn-ghost'
                  onClick={resetForm}
                  disabled={isPending}>
                  Cancelar
                </button>

                <button
                  type='submit'
                  className='btn btn-primary'
                  disabled={isPending}>
                  {isPending ? (
                    <>
                      <span className='loading loading-spinner loading-sm' />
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

      <div className='w-full overflow-x-auto rounded-xl border border-base-300 bg-base-100'>
        {testimonials.length === 0 ? (
          <div className='flex flex-col items-center text-center gap-3 py-16 px-6'>
            <span className='text-4xl'>💬</span>
            <h3 className='font-bold text-lg'>Nenhum depoimento cadastrado</h3>
            <p className='text-base-content/60'>
              Adicione sua primeira recomendação profissional.
            </p>
            <button
              type='button'
              className='btn btn-primary btn-sm'
              onClick={openCreateForm}>
              Criar depoimento
            </button>
          </div>
        ) : (
          <table className='table'>
            <thead>
              <tr>
                <th>Pessoa</th>
                <th>Depoimento</th>
                <th>Status</th>
                <th>Ordem</th>
                <th className='text-right'>Ações</th>
              </tr>
            </thead>

            <tbody>
              {testimonials.map(testimonial => (
                <tr key={testimonial.id}>
                  <td>
                    <div className='flex items-center gap-3 min-w-56'>
                      {testimonial.image ? (
                        <img
                          src={testimonial.image}
                          alt=''
                          className='w-12 h-12 rounded-full object-cover'
                        />
                      ) : (
                        <div className='w-12 h-12 rounded-full bg-base-200 flex items-center justify-center text-xl'>
                          👤
                        </div>
                      )}

                      <div className='flex flex-col gap-1'>
                        <span className='font-semibold'>
                          {testimonial.name}
                        </span>
                        <span className='text-xs opacity-60'>
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <p className='max-w-xs text-sm line-clamp-3'>
                      {testimonial.text}
                    </p>
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        testimonial.active ? 'badge-success' : 'badge-ghost'
                      }`}>
                      {testimonial.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>

                  <td>{testimonial.order}</td>

                  <td>
                    <div className='flex justify-end gap-2'>
                      <button
                        type='button'
                        className='btn btn-sm btn-ghost'
                        onClick={() => openEditForm(testimonial)}
                        disabled={isPending}>
                        Editar
                      </button>

                      <button
                        type='button'
                        className={`btn btn-sm ${
                          testimonial.active ? 'btn-warning' : 'btn-success'
                        }`}
                        onClick={() => handleToggleStatus(testimonial)}
                        disabled={isPending}>
                        {testimonial.active ? 'Desativar' : 'Ativar'}
                      </button>

                      <button
                        type='button'
                        className='btn btn-sm btn-error btn-outline'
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

      <div className='flex flex-wrap gap-4 text-sm text-base-content/60'>
        <span>Total: {testimonials.length}</span>
        <span>Ativos: {activeCount}</span>
        <span>Inativos: {testimonials.length - activeCount}</span>
      </div>
    </section>
  )
}
