'use server'

import { auth } from '@/src/auth'
import { db } from '@/src/lib/firebase/admin'
import type { Course, CourseInput } from '@/src/types/course'

import { FieldValue, Timestamp } from 'firebase-admin/firestore'

import { revalidatePath } from 'next/cache'
import { deleteImageKitFile } from '../imagekit/delete'

const COLLECTION = 'cursos'

async function checkAdmin() {
  const session = await auth()
  const adminEmail = process.env.ADMIN_EMAIL

  if (
    !session?.user?.email ||
    !adminEmail ||
    session.user.email.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    throw new Error('Não autorizado.')
  }
}

function validateCourse(data: CourseInput) {
  if (!data || typeof data !== 'object') {
    throw new Error('Dados inválidos.')
  }

  if (!data.title?.trim()) {
    throw new Error('O título é obrigatório.')
  }

  if (!data.description?.trim()) {
    throw new Error('A descrição é obrigatória.')
  }

  if (data.image?.trim() && !/^https?:\/\/.+/i.test(data.image)) {
    throw new Error('A imagem deve possuir uma URL válida.')
  }

  if (data.link?.trim() && !/^https?:\/\/.+/i.test(data.link)) {
    throw new Error('O link deve possuir uma URL válida.')
  }

  if (!Number.isFinite(Number(data.order)) || Number(data.order) < 0) {
    throw new Error('A ordem deve ser um número igual ou maior que zero.')
  }

  if (!Array.isArray(data.tags)) {
    throw new Error('As tags devem ser informadas em formato de lista.')
  }
}

function normalizeCourse(data: CourseInput) {
  return {
    title: data.title.trim(),
    description: data.description.trim(),
    image: data.image?.trim() || '',
    imageFileId: data.imageFileId || '',
    imageFilePath: data.imageFilePath || '',
    badge: data.badge?.trim() || '',
    tags: data.tags.map(tag => tag.trim()).filter(Boolean),
    link: data.link?.trim() || '',
    order: Number(data.order),
    published: Boolean(data.published)
  }
}

function toISO(value: unknown): string | undefined {
  return value instanceof Timestamp ? value.toDate().toISOString() : undefined
}

// LISTAR
export async function getCourses(): Promise<Course[]> {
  await checkAdmin()

  const snapshot = await db.collection(COLLECTION).get()

  return snapshot.docs
    .map(doc => {
      const data = doc.data()

      return {
        id: doc.id,
        ...data,
        createdAt: toISO(data.createdAt),
        updatedAt: toISO(data.updatedAt)
      } as Course
    })
    .sort((a, b) => a.order - b.order)
}

// CRIAR
export async function createCourse(data: CourseInput) {
  await checkAdmin()
  validateCourse(data)

  const docRef = await db.collection(COLLECTION).add({
    ...normalizeCourse(data),
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  })

  revalidatePath('/admin/dashboard/cursos')
  revalidatePath('/')

  return { success: true, id: docRef.id }
}

// EDITAR
export async function updateCourse(id: string, data: CourseInput) {
  await checkAdmin()
  validateCourse(data)

  if (!id?.trim()) {
    throw new Error('ID inválido.')
  }

  const docRef = db.collection(COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    throw new Error('Curso não encontrado.')
  }

  await docRef.update({
    ...normalizeCourse(data),
    updatedAt: FieldValue.serverTimestamp()
  })

  const oldData = doc.data()

  if (oldData?.imageFileId && oldData.imageFileId !== data.imageFileId) {
    await deleteImageKitFile(oldData.imageFileId, 'cursos')
  }

  revalidatePath('/admin/dashboard/cursos')
  revalidatePath('/')

  return { success: true }
}

// EXCLUIR
export async function deleteCourse(id: string) {
  await checkAdmin()

  if (!id?.trim()) {
    throw new Error('ID inválido.')
  }

  const docRef = db.collection(COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    throw new Error('Curso não encontrado.')
  }

  await docRef.delete()

  const oldData = doc.data()

  if (oldData?.imageFileId) {
    await deleteImageKitFile(oldData.imageFileId, 'cursos')
  }

  revalidatePath('/admin/dashboard/cursos')
  revalidatePath('/')

  return { success: true }
}

// PUBLICAR / DESPUBLICAR
export async function toggleCourseStatus(id: string, published: boolean) {
  await checkAdmin()

  if (!id?.trim()) {
    throw new Error('ID inválido.')
  }

  const docRef = db.collection(COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    throw new Error('Curso não encontrado.')
  }

  await docRef.update({
    published: Boolean(published),
    updatedAt: FieldValue.serverTimestamp()
  })

  revalidatePath('/admin/dashboard/cursos')
  revalidatePath('/')

  return { success: true }
}
