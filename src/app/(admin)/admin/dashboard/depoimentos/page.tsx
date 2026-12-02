import { auth } from '@/src/auth'
import { redirect } from 'next/navigation'

import { getTestimonials } from '@/src/lib/actions/testimonials'
import { TestimonialsManager } from '../../components/TestimonialsManager'

export default async function TestimonialsPage() {
  const session = await auth()
  const adminEmail = process.env.ADMIN_EMAIL

  if (
    !session?.user?.email ||
    !adminEmail ||
    session.user.email.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    redirect('/admin')
  }

  const testimonials = await getTestimonials()

  return (
    <main className='w-full min-h-screen p-4 md:p-8'>
      <div className='w-full max-w-7xl mx-auto'>
        <TestimonialsManager initialTestimonials={testimonials} />
      </div>
    </main>
  )
}
