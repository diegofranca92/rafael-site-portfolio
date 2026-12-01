export interface Testimonial {
  id: string
  name: string
  role: string
  text: string
  linkedin?: string
  image?: string
  imageFileId?: string
  imageFilePath?: string
  order: number
  active: boolean
  createdAt?: string
  updatedAt?: string
}

export type TestimonialInput = Omit<
  Testimonial,
  'id' | 'createdAt' | 'updatedAt'
>
