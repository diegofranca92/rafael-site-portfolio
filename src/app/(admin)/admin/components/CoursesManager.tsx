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
    <section className='w-full flex flex-col gap-6'>
      <header className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <div>
          <h1 className='text-2xl md:text-3xl font-bold'>Cursos</h1>

          <p className='text-base-content/60 mt-2'>
            Gerencie os cursos e formações do portfólio.
          </p>
        </div>

        <button
          type='button'
          onClick={openCreateForm}
          className='btn btn-primary'
          disabled={isPending}>
          + Novo curso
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
              {editingId ? 'Editar curso' : 'Cadastrar curso'}
            </h2>

            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              <div className='flex flex-col gap-2'>
                <label className='label font-semibold'>Título</label>
                <input
                  className='input input-bordered w-full'
                  value={form.title}
                  onChange={e => handleChange('title', e.target.value)}
                  placeholder='Nome do curso'
                  required
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className='label font-semibold'>Descrição</label>
                <textarea
                  className='textarea textarea-bordered w-full min-h-32'
                  value={form.description}
                  onChange={e => handleChange('description', e.target.value)}
                  placeholder='Descreva o curso ou formação'
                  required
                />
              </div>

              <div className='flex flex-col md:flex-row gap-4'>
                <div className='flex-1 flex flex-col gap-2'>
                  <label className='label font-semibold'>Badge</label>
                  <input
                    className='input input-bordered w-full'
                    value={form.badge}
                    onChange={e => handleChange('badge', e.target.value)}
                    placeholder='Ex.: 30 horas, Corporativo'
                  />
                </div>

                <div className='flex-1 flex flex-col gap-2'>
                  <label className='label font-semibold'>Link externo</label>
                  <input
                    type='url'
                    className='input input-bordered w-full'
                    value={form.link || ''}
                    onChange={e => handleChange('link', e.target.value)}
                    placeholder='https://...'
                  />
                </div>
              </div>

              <div className='flex flex-col gap-2'>
                <label className='label font-semibold'>Imagem (URL)</label>
                <input
                  type='url'
                  className='input input-bordered w-full'
                  value={form.image}
                  onChange={e => handleChange('image', e.target.value)}
                  placeholder='https://...'
                />

                {form.image && (
                  <img
                    src={form.image}
                    alt='Prévia do curso'
                    className='w-full max-w-xs h-44 object-cover rounded-xl border border-base-300'
                  />
                )}

                <ImageUploader
                  label='Imagem do curso'
                  folder='cursos'
                  value={form.image}
                  onChange={url => handleChange('image', url)}
                />
              </div>

              <div className='flex flex-col gap-2'>
                <label className='label font-semibold'>
                  Tags (separadas por vírgula)
                </label>
                <input
                  className='input input-bordered w-full'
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
                    <span key={tag} className='badge badge-outline'>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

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
                    checked={form.published}
                    onChange={e => handleChange('published', e.target.checked)}
                  />
                  <span className='label-text font-medium'>
                    Publicar no site
                  </span>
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
                    'Cadastrar curso'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className='w-full overflow-x-auto rounded-xl border border-base-300 bg-base-100'>
        {courses.length === 0 ? (
          <div className='flex flex-col items-center text-center gap-3 py-16 px-6'>
            <span className='text-4xl'>🎓</span>
            <h3 className='font-bold text-lg'>Nenhum curso cadastrado</h3>
            <p className='text-base-content/60'>
              Adicione seu primeiro curso ou formação.
            </p>
            <button
              type='button'
              className='btn btn-primary btn-sm'
              onClick={openCreateForm}>
              Criar curso
            </button>
          </div>
        ) : (
          <table className='table'>
            <thead>
              <tr>
                <th>Curso</th>
                <th>Badge</th>
                <th>Status</th>
                <th>Ordem</th>
                <th className='text-right'>Ações</th>
              </tr>
            </thead>

            <tbody>
              {courses.map(course => (
                <tr key={course.id}>
                  <td>
                    <div className='flex items-center gap-3 min-w-64'>
                      {course.image ? (
                        <img
                          src={course.image}
                          alt=''
                          className='w-14 h-14 rounded-lg object-cover'
                        />
                      ) : (
                        <div className='w-14 h-14 rounded-lg bg-base-200 flex items-center justify-center'>
                          🎓
                        </div>
                      )}

                      <div className='flex flex-col gap-1'>
                        <span className='font-semibold'>{course.title}</span>
                        <span className='text-xs opacity-60'>
                          {course.tags?.join(' · ')}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>{course.badge || '—'}</td>

                  <td>
                    <span
                      className={`badge ${
                        course.published ? 'badge-success' : 'badge-ghost'
                      }`}>
                      {course.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>

                  <td>{course.order}</td>

                  <td>
                    <div className='flex justify-end gap-2'>
                      <button
                        type='button'
                        className='btn btn-sm btn-ghost'
                        onClick={() => openEditForm(course)}
                        disabled={isPending}>
                        Editar
                      </button>

                      <button
                        type='button'
                        className={`btn btn-sm ${
                          course.published ? 'btn-warning' : 'btn-success'
                        }`}
                        onClick={() => handleToggleStatus(course)}
                        disabled={isPending}>
                        {course.published ? 'Desativar' : 'Ativar'}
                      </button>

                      <button
                        type='button'
                        className='btn btn-sm btn-error btn-outline'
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

      <div className='flex flex-wrap gap-4 text-sm text-base-content/60'>
        <span>Total: {courses.length}</span>
        <span>Publicados: {publishedCount}</span>
        <span>Rascunhos: {courses.length - publishedCount}</span>
      </div>
    </section>
  )
}
