'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

import type { Publication } from '@/src/types/publication'

type PublicationsCarouselProps = {
  publications: Publication[]
}

export default function PublicationsCarousel({
  publications
}: PublicationsCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToSlide = (index: number) => {
    const carousel = carouselRef.current
    if (!carousel || publications.length === 0) return

    const normalizedIndex = (index + publications.length) % publications.length

    const slide = carousel.children[normalizedIndex] as HTMLElement | undefined
    if (!slide) return

    carousel.scrollTo({
      left: slide.offsetLeft,
      behavior: 'smooth'
    })

    setCurrentIndex(normalizedIndex)
  }

  const handleScroll = () => {
    const carousel = carouselRef.current
    if (!carousel) return

    const slideWidth = carousel.clientWidth
    if (slideWidth === 0) return

    const newIndex = Math.round(carousel.scrollLeft / slideWidth)

    if (
      newIndex !== currentIndex &&
      newIndex >= 0 &&
      newIndex < publications.length
    ) {
      setCurrentIndex(newIndex)
    }
  }

  if (publications.length === 0) return null

  return (
    <section className='w-full flex flex-col items-center gap-6 py-10 md:py-14 overflow-hidden'>
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        className='flex w-full max-w-[100vw] overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden'>
        {publications.map(item => (
          <div
            key={item.id}
            id={`slide-${item.id}`}
            className='w-full max-w-[100vw] shrink-0 snap-center px-4 sm:px-8 md:px-10 box-border'>
            <div className='w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-10 lg:gap-14 rounded-2xl border border-white/10 bg-[#303030] p-5 sm:p-7 md:p-9 shadow-xl'>
              <div className='w-full md:w-5/12 flex justify-center items-center shrink-0'>
                <div className='relative w-full max-w-[220px] sm:max-w-[260px] md:max-w-none aspect-[4/5] overflow-hidden rounded-xl bg-[#252525]'>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    unoptimized={item.image.startsWith('http')}
                    sizes='(max-width: 640px) 220px, (max-width: 768px) 260px, 400px'
                    className='object-contain p-2 sm:p-3'
                  />
                </div>
              </div>

              <div className='w-full min-w-0 md:w-7/12 flex flex-col items-start justify-center text-left gap-3 md:gap-4'>
                <span className='inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs sm:text-sm font-semibold text-amber-300'>
                  {item.category}
                </span>

                <h3 className='w-full text-lg sm:text-2xl md:text-3xl font-bold leading-snug text-white wrap-break-word'>
                  {item.title}
                </h3>

                <p className='w-full text-sm sm:text-base md:text-lg leading-relaxed text-gray-300 wrap-break-word'>
                  {item.description}
                </p>

                <p className='w-full text-xs sm:text-sm font-semibold text-gray-400 wrap-break-word'>
                  {item.institution}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn btn-sm md:btn-md mt-2 border-0 bg-amber-400 text-[#252525] hover:bg-amber-300'>
                    {item.link && item.category.includes('Livro')
                      ? 'Compre aqui'
                      : 'Acessar publicação'}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-col items-center gap-4 mt-2 px-4'>
        <div className='flex items-center gap-4'>
          <button
            type='button'
            onClick={() => goToSlide(currentIndex - 1)}
            className='btn btn-circle btn-sm md:btn-md border border-white/20 bg-[#303030] text-white hover:border-amber-400 hover:bg-amber-400 hover:text-[#252525]'
            aria-label='Publicação anterior'>
            ❮
          </button>

          <span className='text-sm font-medium tabular-nums min-w-11 text-center text-gray-300'>
            {currentIndex + 1} / {publications.length}
          </span>

          <button
            type='button'
            onClick={() => goToSlide(currentIndex + 1)}
            className='btn btn-circle btn-sm md:btn-md border border-white/20 bg-[#303030] text-white hover:border-amber-400 hover:bg-amber-400 hover:text-[#252525]'
            aria-label='Próxima publicação'>
            ❯
          </button>
        </div>

        <div className='flex flex-wrap justify-center gap-2'>
          {publications.map((item, index) => (
            <button
              key={`indicator-${item.id}`}
              type='button'
              onClick={() => goToSlide(index)}
              aria-label={`Ir para publicação ${index + 1}`}
              aria-current={currentIndex === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === index
                  ? 'w-6 bg-amber-400'
                  : 'w-2.5 bg-gray-600 hover:bg-amber-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
