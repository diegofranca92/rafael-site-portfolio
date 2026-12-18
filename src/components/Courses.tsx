'use client'

import Image from 'next/image'
import { useRef } from 'react'

import type { Course } from '@/src/types/course'

type CoursesProps = {
  courses: Course[]
}

export function Courses({ courses }: CoursesProps) {
  const carouselRef = useRef<HTMLDivElement>(null)

  const goToCourse = (courseIndex: number) => {
    const carousel = carouselRef.current
    if (!carousel) return

    const slide = carousel.children[courseIndex] as HTMLElement | undefined
    if (!slide) return

    carousel.scrollTo({
      left: slide.offsetLeft,
      behavior: 'smooth'
    })
  }

  if (courses.length === 0) return null

  return (
    <section
      id='cursos'
      className='w-full flex flex-col items-center gap-5 mt-8 px-4 py-12 md:py-16'>
      <div className='text-center max-w-3xl'>
        <span className='text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-amber-400'>
          Formação e conhecimento
        </span>

        <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold mt-3 text-white'>
          Cursos
        </h2>

        <p className='text-sm sm:text-base text-gray-400 mt-3 leading-relaxed'>
          Aqui você encontrará formações e cursos realizados.
        </p>
      </div>

      <div className='w-full max-w-6xl mt-3'>
        <div
          ref={carouselRef}
          className='carousel w-full scroll-smooth snap-x snap-mandatory'>
          {courses.map((course, index) => {
            const previousCourse = index === 0 ? courses.length - 1 : index - 1

            const nextCourse = index === courses.length - 1 ? 0 : index + 1

            const imageSrc =
              course.image ||
              'https://placehold.co/600x800/252525/f5c26f?text=Curso'

            return (
              <div
                key={course.id}
                className='carousel-item w-full shrink-0 snap-center px-1 sm:px-2'>
                <article className='w-full min-w-0 flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-10 rounded-2xl bg-[#303030] p-5 sm:p-7 md:p-8 shadow-lg'>
                  <div className='w-full md:w-[38%] flex justify-center shrink-0'>
                    <div className='relative w-full max-w-[220px] sm:max-w-[250px] md:max-w-[280px] aspect-[3/4]'>
                      <Image
                        src={imageSrc}
                        alt={
                          course.image
                            ? course.title
                            : `Imagem ilustrativa de ${course.title}`
                        }
                        fill
                        unoptimized
                        sizes='(max-width: 640px) 220px, (max-width: 768px) 250px, 280px'
                        className='object-contain'
                      />
                    </div>
                  </div>

                  <div className='w-full min-w-0 md:flex-1 flex flex-col justify-center'>
                    <div className='flex flex-wrap items-center gap-2 mb-3'>
                      <span className='text-xs font-semibold uppercase tracking-wider text-amber-400'>
                        Curso
                      </span>

                      {course.badge && (
                        <span className='rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300'>
                          {course.badge}
                        </span>
                      )}
                    </div>

                    <h3 className='text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug wrap-break-word'>
                      {course.title}
                    </h3>

                    <p className='text-sm sm:text-base leading-relaxed text-gray-300 mt-3 whitespace-pre-line wrap-break-word'>
                      {course.description}
                    </p>

                    {course.tags.length > 0 && (
                      <div className='flex flex-wrap gap-2 mt-4'>
                        {course.tags.map(tag => (
                          <span
                            key={tag}
                            className='rounded-full bg-[#252525] px-3 py-1.5 text-xs text-gray-300'>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className='flex flex-col border-t border-white/10 mt-8'>
                      {course.link && (
                        <div className='mt-5'>
                          <a
                            href={course.link}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='btn btn-sm border-0 bg-amber-400 text-[#252525] hover:bg-amber-300'>
                            Quero uma formação como esta
                          </a>
                        </div>
                      )}
                      <div className='flex items-center gap-3 mt-6 pt-4'>
                        <button
                          type='button'
                          onClick={() => goToCourse(previousCourse)}
                          className='btn btn-circle btn-sm border-0 bg-[#252525] text-white hover:bg-amber-400 hover:text-[#252525]'
                          aria-label='Curso anterior'>
                          ❮
                        </button>

                        <button
                          type='button'
                          onClick={() => goToCourse(nextCourse)}
                          className='btn btn-circle btn-sm border-0 bg-[#252525] text-white hover:bg-amber-400 hover:text-[#252525]'
                          aria-label='Próximo curso'>
                          ❯
                        </button>

                        <span className='text-xs text-gray-400 ml-1 tabular-nums'>
                          {String(index + 1).padStart(2, '0')} /{' '}
                          {String(courses.length).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            )
          })}
        </div>

        <div className='flex justify-center flex-wrap gap-2 mt-6'>
          {courses.map((course, index) => (
            <button
              key={`indicator-${course.id}`}
              type='button'
              onClick={() => goToCourse(index)}
              aria-label={`Ir para ${course.title}`}
              aria-current={undefined}
              className='w-8 h-8 rounded-full bg-[#303030] text-xs text-gray-300 hover:bg-amber-400 hover:text-[#252525] transition-colors'>
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
