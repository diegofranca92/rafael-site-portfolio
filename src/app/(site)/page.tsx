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
            <a
              href='https://wa.me/5521976994685'
              target='_blank'
              rel='noopener noreferrer'
              className='group relative mt-8 self-center inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#f5c26f] bg-[#f5c26f] px-5 py-3 text-sm font-semibold text-[#252525] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#ffd27f] hover:shadow-[0_8px_24px_rgba(245,194,111,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c26f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#252525]'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                fill='currentColor'
                className='w-5 h-5 shrink-0'
                aria-hidden='true'>
                <path d='M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.473 1.331 4.985L2 22l5.188-1.361a9.927 9.927 0 0 0 4.843 1.258h.004c5.515 0 9.968-4.453 9.968-9.969 0-2.663-1.037-5.167-2.92-7.05A9.903 9.903 0 0 0 12.031 2zm5.817 14.252c-.245.69-1.425 1.319-1.976 1.402-.505.076-1.144.108-1.848-.116-.428-.136-.977-.318-1.679-.621-2.952-1.275-4.88-4.248-5.028-4.445-.147-.197-1.201-1.598-1.201-3.048 0-1.451.76-2.164 1.03-2.459.27-.295.589-.369.786-.369.196 0 .393.002.565.01.181.009.424-.069.663.506.245.59.834 2.038.908 2.185.073.148.122.32.024.516-.098.197-.147.32-.294.492-.148.172-.31.385-.442.517-.147.147-.301.307-.129.602.172.295.764 1.261 1.641 2.043 1.128 1.006 2.079 1.318 2.374 1.465.295.148.467.123.639-.074.172-.197.737-.86.933-1.155.197-.295.393-.246.663-.148.27.099 1.719.811 2.014.959.295.147.491.221.565.344.073.123.073.713-.172 1.403z' />
              </svg>

              <span>Vamos conversar</span>
            </a>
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
