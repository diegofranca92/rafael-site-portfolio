'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

import {
  createCourse,
  deleteCourse,
  toggleCourseStatus,
  updateCourse
} from '@/src/lib/actions/courses'

import type { Course, CourseInput } from '@/src/types/course'
import { ImageUploader } from './ImageUploader'

const emptyForm: CourseInput = {
  title: '',
  description: '',
  image: '',
  imageFileId: '',
  imageFilePath: '',
  badge: '',
  tags: [],
  link: '',
  order: 0,
  published: false
}

type Props = {
  initialCourses: Course[]
}

const inputClassName =
  'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100'

const labelClassName = 'text-sm font-semibold text-gray-700'

const primaryButtonClassName =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50'

const secondaryButtonClassName =
  'inline-flex min-h-9 items-center justify-center rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'

export function CoursesManager({ initialCourses }: Props) {
  const router = useRouter()

  const [courses, setCourses] = useState(initialCourses)
  const [form, setForm] = useState<CourseInput>(emptyForm)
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
      order: courses.length + 1
    })
    setEditingId(null)
    setError('')
    setSuccess('')
    setFormOpen(true)
  }

  function openEditForm(course: Course) {
    setForm({
      title: course.title,
      description: course.description,
      image: course.image || '',
      badge: course.badge || '',
      tags: course.tags || [],
      link: course.link || '',
      order: course.order,
      published: course.published
    })

    setEditingId(course.id)
    setError('')
    setSuccess('')
    setFormOpen(true)
  }

  function handleChange(field: keyof CourseInput, value: string | boolean) {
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
          await updateCourse(editingId, form)

          setCourses(current =>
            current
              .map(course =>
                course.id === editingId ? { ...course, ...form } : course
              )
              .sort((a, b) => a.order - b.order)
          )

          setSuccess('Curso atualizado com sucesso.')
        } else {
          const result = await createCourse(form)

          const newCourse: Course = {
            ...form,
            id: result.id
          }

          setCourses(current =>
            [...current, newCourse].sort((a, b) => a.order - b.order)
          )

          setSuccess('Curso cadastrado com sucesso.')
        }

        resetForm()
        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível salvar o curso.'
        )
      }
    })
  }

  function handleDelete(course: Course) {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir "${course.title}"?`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        await deleteCourse(course.id)

        setCourses(current => current.filter(item => item.id !== course.id))

        setSuccess('Curso excluído com sucesso.')
        router.refresh()
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível excluir o curso.'
        )
      }
    })
  }

  function handleToggleStatus(course: Course) {
    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        await toggleCourseStatus(course.id, !course.published)

        setCourses(current =>
          current.map(item =>
            item.id === course.id
              ? { ...item, published: !item.published }
              : item
          )
        )

        setSuccess(
          course.published ? 'Curso despublicado.' : 'Curso publicado.'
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

  const publishedCount = courses.filter(course => course.published).length

  return (
    <section className='flex w-full min-w-0 flex-col gap-6 text-gray-900'>
      <header className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
            Cursos
          </h1>

          <p className='mt-2 text-sm text-gray-500'>
            Gerencie os cursos e formações do portfólio.
          </p>
        </div>

        <button
          type='button'
          onClick={openCreateForm}
          className={primaryButtonClassName}
          disabled={isPending}>
          + Novo curso
        </button>
      </header>

      {error && (
        <div
          role='alert'
          className='rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700'>
          {error}
        </div>
      )}

      {success && (
        <div
          role='status'
          className='rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700'>
          {success}
        </div>
      )}

      {formOpen && (
        <div className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
          <div className='flex flex-col gap-5 p-5 sm:p-6'>
            <div className='border-b border-gray-100 pb-4'>
              <h2 className='text-lg font-bold text-gray-900'>
                {editingId ? 'Editar curso' : 'Cadastrar curso'}
              </h2>
              <p className='mt-1 text-sm text-gray-500'>
                Preencha as informações do curso abaixo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>Título</label>
                <input
                  className={inputClassName}
                  value={form.title}
                  onChange={e => handleChange('title', e.target.value)}
                  placeholder='Nome do curso'
                  required
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>Descrição</label>
                <textarea
                  className={`${inputClassName} min-h-32 resize-y`}
                  value={form.description}
                  onChange={e => handleChange('description', e.target.value)}
                  placeholder='Descreva o curso ou formação'
                  required
                />
              </div>

              <div className='flex flex-col gap-4 md:flex-row'>
                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>Badge</label>
                  <input
                    className={inputClassName}
                    value={form.badge}
                    onChange={e => handleChange('badge', e.target.value)}
                    placeholder='Ex.: 30 horas, Corporativo'
                  />
                </div>

                <div className='flex flex-1 flex-col gap-2'>
                  <label className={labelClassName}>Link externo</label>
                  <input
                    type='url'
                    className={inputClassName}
                    value={form.link || ''}
                    onChange={e => handleChange('link', e.target.value)}
                    placeholder='https://...'
                  />
                </div>
              </div>

              <div className='flex flex-col gap-2'>
                <ImageUploader
                  label='Imagem do curso'
                  folder='cursos'
                  value={form.image}
                  onChange={url => handleChange('image', url)}
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className={labelClassName}>
                  Tags (separadas por vírgula)
                </label>
                <input
                  className={inputClassName}
                  value={form.tags.join(', ')}
                  onChange={e =>
                    setForm(current => ({
                      ...current,
                      tags: e.target.value
                        .split(',')
                        .map(tag => tag.trim())
                        .filter(Boolean)
                    }))
                  }
                  placeholder='Educação, Formação Docente, Antirracismo'
                />

                <div className='flex flex-wrap gap-2'>
                  {form.tags.map(tag => (
                    <span
                      key={tag}
                      className='inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700'>
                      {tag}
                    </span>
                  ))}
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
                    'Cadastrar curso'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className='w-full overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm'>
        {courses.length === 0 ? (
          <div className='flex flex-col items-center gap-3 px-6 py-16 text-center'>
            <span className='text-4xl'>🎓</span>
            <h3 className='text-lg font-bold text-gray-900'>
              Nenhum curso cadastrado
            </h3>
            <p className='text-sm text-gray-500'>
              Adicione seu primeiro curso ou formação.
            </p>
            <button
              type='button'
              className={`${primaryButtonClassName} min-h-9 px-3 py-1.5 text-xs`}
              onClick={openCreateForm}>
              Criar curso
            </button>
          </div>
        ) : (
          <table className='w-full min-w-[760px] border-collapse text-left text-sm'>
            <thead className='bg-gray-50'>
              <tr className='text-xs uppercase tracking-wide text-gray-500'>
                <th className='px-4 py-3 font-semibold'>Curso</th>
                <th className='px-4 py-3 font-semibold'>Badge</th>
                <th className='px-4 py-3 font-semibold'>Status</th>
                <th className='px-4 py-3 font-semibold'>Ordem</th>
                <th className='px-4 py-3 text-right font-semibold'>Ações</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-gray-100'>
              {courses.map(course => (
                <tr key={course.id} className='transition hover:bg-gray-50'>
                  <td className='px-4 py-4'>
                    <div className='flex min-w-64 items-center gap-3'>
                      {course.image ? (
                        <img
                          src={course.image}
                          alt=''
                          className='h-14 w-14 rounded-lg object-cover'
                        />
                      ) : (
                        <div className='flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100'>
                          🎓
                        </div>
                      )}

                      <div className='flex min-w-0 flex-col gap-1'>
                        <span className='font-semibold text-gray-900'>
                          {course.title}
                        </span>
                        <span className='text-xs text-gray-500'>
                          {course.tags?.join(' · ')}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className='px-4 py-4 text-gray-600'>
                    {course.badge || '—'}
                  </td>

                  <td className='px-4 py-4'>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        course.published
                          ? 'border border-green-200 bg-green-50 text-green-700'
                          : 'border border-gray-200 bg-gray-100 text-gray-600'
                      }`}>
                      {course.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>

                  <td className='px-4 py-4 text-gray-600'>{course.order}</td>

                  <td className='px-4 py-4'>
                    <div className='flex justify-end gap-2'>
                      <button
                        type='button'
                        className={secondaryButtonClassName}
                        onClick={() => openEditForm(course)}
                        disabled={isPending}>
                        Editar
                      </button>

                      <button
                        type='button'
                        className={`inline-flex min-h-9 items-center justify-center rounded-xl border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          course.published
                            ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                            : 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
                        }`}
                        onClick={() => handleToggleStatus(course)}
                        disabled={isPending}>
                        {course.published ? 'Desativar' : 'Ativar'}
                      </button>

                      <button
                        type='button'
                        className='inline-flex min-h-9 items-center justify-center rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50'
                        onClick={() => handleDelete(course)}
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
        <span>Total: {courses.length}</span>
        <span>Publicados: {publishedCount}</span>
        <span>Rascunhos: {courses.length - publishedCount}</span>
      </div>
    </section>
  )
}
