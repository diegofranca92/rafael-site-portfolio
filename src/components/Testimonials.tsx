'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import type { Testimonial } from '@/src/types/testimonial'

type TestimonialsProps = {
  testimonials: Testimonial[]
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const carouselRef = useRef<HTMLDivElement>(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const goToSlide = (index: number) => {
    const carousel = carouselRef.current

    if (!carousel || testimonials.length === 0) return

    const nextIndex = (index + testimonials.length) % testimonials.length

    carousel.scrollTo({
      left: nextIndex * carousel.clientWidth,
      behavior: 'smooth'
    })

    setCurrentIndex(nextIndex)
  }

  const handleScroll = () => {
    const carousel = carouselRef.current

    if (!carousel || carousel.clientWidth === 0) return

    const index = Math.round(carousel.scrollLeft / carousel.clientWidth)

    setCurrentIndex(Math.min(Math.max(index, 0), testimonials.length - 1))
  }

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return

    const interval = window.setInterval(() => {
      setCurrentIndex(current => {
        const nextIndex = (current + 1) % testimonials.length

        const carousel = carouselRef.current

        if (carousel) {
          carousel.scrollTo({
            left: nextIndex * carousel.clientWidth,
            behavior: 'smooth'
          })
        }

        return nextIndex
      })
    }, 15000)

    return () => window.clearInterval(interval)
  }, [isPaused, testimonials.length])

  if (testimonials.length === 0) return null

  return (
    <section
      id='depoimentos'
      className='w-full flex flex-col items-center gap-6 px-4 md:px-8 py-12 md:py-16'>
      <div className='text-center max-w-2xl'>
        <span className='text-xs font-semibold uppercase tracking-[0.2em] text-amber-400'>
          Reconhecimento
        </span>

        <h2 className='text-2xl sm:text-3xl font-bold mt-2 text-white'>
          O que dizem sobre meu trabalho
        </h2>

        <p className='text-xs sm:text-sm text-gray-400 mt-3 leading-relaxed'>
          Experiências de pessoas que já caminharam comigo em projetos,
          formações e iniciativas de transformação.
        </p>
      </div>

      <div
        className='w-full max-w-4xl'
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false)
          }
        }}>
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className='carousel w-full scroll-smooth snap-x snap-mandatory rounded-xl scrollbar-none [&::-webkit-scrollbar]:hidden'>
          {testimonials.map(testimonial => {
            const imageSrc =
              testimonial.image ||
              'https://placehold.co/120x120/252525/f5c26f?text=Foto'

            return (
              <div
                key={testimonial.id}
                className='carousel-item w-full shrink-0 snap-center px-1'>
                <article className='w-full min-w-0 rounded-xl bg-[#303030] shadow-lg p-5 sm:p-6 md:p-7 flex flex-col'>
                  <div className='flex items-center justify-between gap-3'>
                    <span className='text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-amber-400'>
                      Depoimento
                    </span>

                    <span
                      aria-hidden='true'
                      className='text-4xl leading-none font-serif text-amber-400/80'>
                      “
                    </span>
                  </div>

                  <p className='text-gray-200 text-sm sm:text-base leading-relaxed whitespace-pre-line mt-1 wrap-break-word'>
                    {testimonial.text}
                  </p>

                  <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-4 mt-5'>
                    <div className='flex items-center gap-3 min-w-0'>
                      <div className='relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 bg-[#252525]'>
                        <Image
                          src={imageSrc}
                          alt={
                            testimonial.image
                              ? `Foto de ${testimonial.name}`
                              : `Imagem ilustrativa de ${testimonial.name}`
                          }
                          fill
                          sizes='48px'
                          unoptimized
                          className='object-cover'
                        />
                      </div>

                      <div className='min-w-0'>
                        <h3 className='font-bold text-white text-sm wrap-break-word'>
                          {testimonial.name}
                        </h3>

                        <p className='text-xs text-gray-400 mt-0.5 wrap-break-word'>
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    {testimonial.linkedin && (
                      <a
                        href={testimonial.linkedin}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center justify-center gap-2 rounded-lg bg-[#252525] px-3 py-2 text-xs font-semibold text-gray-300 hover:text-amber-300 transition-colors shrink-0'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className='w-4 h-4'
                          aria-hidden='true'>
                          <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.555 20.452h3.564V9H3.555v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
                        </svg>
                        Ver perfil
                      </a>
                    )}
                  </div>
                </article>
              </div>
            )
          })}
        </div>

        <div className='flex flex-col sm:flex-row items-center justify-between gap-4 mt-5'>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => goToSlide(currentIndex - 1)}
              className='btn btn-circle btn-sm border-0 bg-[#303030] text-white hover:bg-amber-400 hover:text-[#252525]'
              aria-label='Depoimento anterior'>
              ❮
            </button>

            <button
              type='button'
              onClick={() => goToSlide(currentIndex + 1)}
              className='btn btn-circle btn-sm border-0 bg-[#303030] text-white hover:bg-amber-400 hover:text-[#252525]'
              aria-label='Próximo depoimento'>
              ❯
            </button>
          </div>

          <div className='flex items-center justify-center gap-2'>
            {testimonials.map((testimonial, index) => (
              <button
                key={`indicator-${testimonial.id}`}
                type='button'
                onClick={() => goToSlide(index)}
                aria-label={`Ir para o depoimento ${index + 1}`}
                aria-current={currentIndex === index ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'w-7 bg-amber-400'
                    : 'w-2 bg-gray-600 hover:bg-amber-300'
                }`}
              />
            ))}
          </div>

          <span className='text-xs text-gray-400 tabular-nums'>
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(testimonials.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  )
}
