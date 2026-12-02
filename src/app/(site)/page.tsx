import { Bio } from '@/src/components/Bio'
import { Contact } from '@/src/components/Contact'
import { Courses } from '@/src/components/Courses'
import { Newsletter } from '@/src/components/Newsletter'
import { PartnersCarousel } from '@/src/components/PartnersCarousel'
import PublicationsCarousel from '@/src/components/PublicationsCarousel'
import { Services } from '@/src/components/Services'
import { Testimonials } from '@/src/components/Testimonials'
import { Timeline } from '@/src/components/Timeline'
import { TypewriterText } from '@/src/components/TypewriterText'

import {
  getActiveTestimonials,
  getPublishedCourses,
  getPublishedPublications
} from '@/src/lib/data/public-content'

import { PageLoader } from './PageLoader'

export default async function Home() {
  const [publications, courses, testimonials] = await Promise.all([
    getPublishedPublications(),
    getPublishedCourses(),
    getActiveTestimonials()
  ])

  return (
    <div className='w-full min-w-0 overflow-x-hidden'>
      <PageLoader />

      {/* Header */}

      <section
        id='header'
        className='w-full min-h-[65vh] md:min-h-dvh flex flex-col justify-center px-6 py-16 md:py-24 text-white'>
        <div className='relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-start gap-4'>
          <div className='w-full md:w-[60%] lg:w-[50%]'>
            <h1 className='text-[clamp(1.6rem,5vw,3.75rem)] font-bold leading-[1.2] w-full wrap-break-word'>
              <TypewriterText
                text='Educação, gestão inclusiva e estratégia antirracista'
                speed={45}
                loopDelay={10000}
              />
            </h1>

            <p className='text-base sm:text-lg md:text-xl mt-4 text-gray-100 leading-relaxed'>
              Ajudo escolas, secretarias de educação e empresas a implementarem
              práticas de gestão, políticas e experiências educativas de
              letramento racial, equidade e inclusão.
            </p>
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section className='w-full max-w-7xl mx-auto px-4 py-8'>
        <div className='w-full'>
          <h2 className='text-center text-2xl font-bold mt-8 uppercase'>
            Quem já caminhou comigo
          </h2>

          <PartnersCarousel />
        </div>
      </section>

      <main className='w-full max-w-7xl mx-auto min-w-0 flex flex-col items-center gap-8 px-4 md:px-6'>
        {/* Serviços */}
        <section
          id='servicos'
          className='w-full flex flex-col items-center justify-center gap-4 min-h-dvh py-20'>
          <Services />
        </section>

        {/* Sobre */}
        <section
          id='sobre'
          className='w-full flex flex-col items-center justify-center gap-4 py-12'>
          <div className='w-full flex flex-col md:flex-row gap-8 justify-between'>
            <div className='w-full md:w-1/2 min-w-0'>
              <Bio />
            </div>

            <div className='w-full md:w-1/2 min-w-0 relative text-2xl'>
              <h3>
                COMO CHEGUEI <br />
                <span className='text-blue-700'>ATÉ AQUI</span>
              </h3>

              <Timeline />
            </div>
          </div>
        </section>

        {/* Publicações */}
        {publications.length > 0 && (
          <section
            id='publicacoes'
            className='w-full min-w-0 flex flex-col items-center justify-center gap-4 mt-8'>
            <h2 className='text-2xl font-bold'>Publicações</h2>

            <p className='text-lg text-center'>
              Aqui você encontrará minhas publicações mais recentes.
            </p>

            <PublicationsCarousel publications={publications} />
          </section>
        )}

        {/* Cursos */}
        <div className='w-full min-w-0'>
          <Courses courses={courses} />
        </div>

        {/* Depoimentos */}
        <div className='w-full min-w-0'>
          <Testimonials testimonials={testimonials} />
        </div>

        {/* Newsletter */}
        <div className='w-full min-w-0'>
          <Newsletter />
        </div>
      </main>
      {/* Contato */}
      <div className='w-full min-w-0'>
        <Contact />
      </div>
    </div>
  )
}
