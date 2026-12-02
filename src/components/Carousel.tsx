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
    <section className='w-full flex flex-col items-center gap-6 py-12 md:py-16 overflow-hidden'>
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        className='flex w-full max-w-[100vw] overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden'>
        {publications.map(item => (
          <div
            key={item.id}
            id={`slide-${item.id}`}
            className='w-full max-w-[100vw] shrink-0 snap-center px-6 sm:px-10 box-border'>
            <div className='w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12'>
              <div className='w-full md:w-5/12 flex justify-center shrink-0'>
                <div className='relative w-44 sm:w-56 md:w-full md:max-w-95 aspect-3/4'>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    unoptimized={item.image.startsWith('http')}
                    sizes='(max-width: 640px) 176px, (max-width: 768px) 224px, 380px'
                    className='object-contain rounded-2xl'
                  />
                </div>
              </div>

              <div className='w-full min-w-0 max-w-full md:w-7/12 flex flex-col items-start text-left gap-3 md:gap-4'>
                <span className='badge badge-outline badge-sm sm:badge-md md:badge-lg whitespace-normal h-auto py-1'>
                  {item.category}
                </span>

                <h3 className='w-full max-w-full text-lg sm:text-2xl md:text-3xl font-bold leading-snug whitespace-normal wrap-break-word'>
                  {item.title}
                </h3>

                <p className='w-full max-w-full text-sm sm:text-base md:text-lg leading-relaxed opacity-85 whitespace-normal wrap-break-word'>
                  {item.description}
                </p>

                <p className='w-full max-w-full text-xs sm:text-sm font-semibold opacity-70 whitespace-normal wrap-break-word'>
                  {item.institution}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn btn-primary btn-sm md:btn-md mt-1'>
                    Acessar publicação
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
            className='btn btn-circle btn-sm md:btn-md btn-outline bg-amber-50 hover:bg-amber-500 hover:border-amber-500 hover:text-white'
            aria-label='Publicação anterior'>
            ❮
          </button>

          <span className='text-sm font-medium tabular-nums min-w-11.25 text-center opacity-75'>
            {currentIndex + 1} / {publications.length}
          </span>

          <button
            type='button'
            onClick={() => goToSlide(currentIndex + 1)}
            className='btn btn-circle btn-sm md:btn-md btn-outline bg-amber-50 hover:bg-amber-500 hover:border-amber-500 hover:text-white'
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
                  ? 'w-6 bg-amber-500'
                  : 'w-2.5 bg-gray-300 hover:bg-amber-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
