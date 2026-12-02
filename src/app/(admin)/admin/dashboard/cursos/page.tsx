import { auth } from '@/src/auth'
import { redirect } from 'next/navigation'

import { getCourses } from '@/src/lib/actions/courses'
import { CoursesManager } from '../../components/CoursesManager'

export default async function CoursesPage() {
  const session = await auth()
  const adminEmail = process.env.ADMIN_EMAIL

  if (
    !session?.user?.email ||
    !adminEmail ||
    session.user.email.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    redirect('/admin')
  }

  const courses = await getCourses()

  return (
    <main className='w-full min-h-screen p-4 md:p-8'>
      <div className='w-full max-w-7xl mx-auto'>
        <CoursesManager initialCourses={courses} />
      </div>
    </main>
  )
}
