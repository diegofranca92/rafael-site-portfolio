export interface Course {
  id: string
  title: string
  description: string
  image: string
  imageFileId?: string
  imageFilePath?: string
  badge: string
  tags: string[]
  link?: string
  order: number
  published: boolean
  createdAt?: string
  updatedAt?: string
}

export type CourseInput = Omit<Course, 'id' | 'createdAt' | 'updatedAt'>
