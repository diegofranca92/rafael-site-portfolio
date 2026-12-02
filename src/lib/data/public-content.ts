import 'server-only'

import { db } from '@/src/lib/firebase/admin'
import { Timestamp } from 'firebase-admin/firestore'

import type { Course } from '@/src/types/course'
import type { Publication } from '@/src/types/publication'
import type { Testimonial } from '@/src/types/testimonial'

function toISO(value: unknown): string | undefined {
  return value instanceof Timestamp ? value.toDate().toISOString() : undefined
}

export async function getPublishedCourses(): Promise<Course[]> {
  const snapshot = await db
    .collection('cursos')
    .where('published', '==', true)
    .get()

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

export async function getPublishedPublications(): Promise<Publication[]> {
  const snapshot = await db
    .collection('publicacoes')
    .where('published', '==', true)
    .get()

  return snapshot.docs
    .map(doc => {
      const data = doc.data()

      return {
        id: doc.id,
        ...data,
        createdAt: toISO(data.createdAt),
        updatedAt: toISO(data.updatedAt)
      } as Publication
    })
    .sort((a, b) => a.order - b.order)
}

export async function getActiveTestimonials(): Promise<Testimonial[]> {
  const snapshot = await db
    .collection('depoimentos')
    .where('active', '==', true)
    .get()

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
