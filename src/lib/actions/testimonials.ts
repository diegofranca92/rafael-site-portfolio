'use server'

import { auth } from '@/src/auth'
import { db } from '@/src/lib/firebase/admin'
import type { Testimonial, TestimonialInput } from '@/src/types/testimonial'

import { FieldValue, Timestamp } from 'firebase-admin/firestore'

import { revalidatePath } from 'next/cache'
import { deleteImageKitFile } from '../imagekit/delete'

const COLLECTION = 'depoimentos'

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

function validateTestimonial(data: TestimonialInput) {
  if (!data || typeof data !== 'object') {
    throw new Error('Dados inválidos.')
  }

  if (!data.name?.trim()) {
    throw new Error('O nome é obrigatório.')
  }

  if (!data.role?.trim()) {
    throw new Error('O cargo é obrigatório.')
  }

  if (!data.text?.trim()) {
    throw new Error('O texto do depoimento é obrigatório.')
  }

  if (data.image?.trim() && !/^https?:\/\/.+/i.test(data.image)) {
    throw new Error('A foto deve possuir uma URL válida.')
  }

  if (data.linkedin?.trim() && !/^https?:\/\/.+/i.test(data.linkedin)) {
    throw new Error('O LinkedIn deve possuir uma URL válida.')
  }

  if (!Number.isFinite(Number(data.order)) || Number(data.order) < 0) {
    throw new Error('A ordem deve ser um número igual ou maior que zero.')
  }
}

function normalizeTestimonial(data: TestimonialInput) {
  return {
    name: data.name.trim(),
    role: data.role.trim(),
    text: data.text.trim(),
    image: data.image?.trim() || '',
    imageFileId: data.imageFileId || '',
    imageFilePath: data.imageFilePath || '',
    linkedin: data.linkedin?.trim() || '',
    order: Number(data.order),
    active: Boolean(data.active)
  }
}

function toISO(value: unknown): string | undefined {
  return value instanceof Timestamp ? value.toDate().toISOString() : undefined
}

// LISTAR
export async function getTestimonials(): Promise<Testimonial[]> {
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
      } as Testimonial
    })
    .sort((a, b) => a.order - b.order)
}

// CRIAR
export async function createTestimonial(data: TestimonialInput) {
  await checkAdmin()
  validateTestimonial(data)

  const docRef = await db.collection(COLLECTION).add({
    ...normalizeTestimonial(data),
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  })

  revalidatePath('/admin/dashboard/depoimentos')
  revalidatePath('/')

  return { success: true, id: docRef.id }
}

// EDITAR
export async function updateTestimonial(id: string, data: TestimonialInput) {
  await checkAdmin()
  validateTestimonial(data)

  if (!id?.trim()) {
    throw new Error('ID inválido.')
  }

  const docRef = db.collection(COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    throw new Error('Depoimento não encontrado.')
  }

  await docRef.update({
    ...normalizeTestimonial(data),
    updatedAt: FieldValue.serverTimestamp()
  })

  const oldData = doc.data()

  if (oldData?.imageFileId && oldData.imageFileId !== data.imageFileId) {
    await deleteImageKitFile(oldData.imageFileId, 'depoimentos')
  }

  revalidatePath('/admin/dashboard/depoimentos')
  revalidatePath('/')

  return { success: true }
}

// EXCLUIR
export async function deleteTestimonial(id: string) {
  await checkAdmin()

  if (!id?.trim()) {
    throw new Error('ID inválido.')
  }

  const docRef = db.collection(COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    throw new Error('Depoimento não encontrado.')
  }

  await docRef.delete()

  const oldData = doc.data()

  if (oldData?.imageFileId) {
    await deleteImageKitFile(oldData.imageFileId, 'depoimentos')
  }

  revalidatePath('/admin/dashboard/depoimentos')
  revalidatePath('/')

  return { success: true }
}

// ATIVAR / DESATIVAR
export async function toggleTestimonialStatus(id: string, active: boolean) {
  await checkAdmin()

  if (!id?.trim()) {
    throw new Error('ID inválido.')
  }

  const docRef = db.collection(COLLECTION).doc(id)
  const doc = await docRef.get()

  if (!doc.exists) {
    throw new Error('Depoimento não encontrado.')
  }

  await docRef.update({
    active: Boolean(active),
    updatedAt: FieldValue.serverTimestamp()
  })

  revalidatePath('/admin/dashboard/depoimentos')
  revalidatePath('/')

  return { success: true }
}
