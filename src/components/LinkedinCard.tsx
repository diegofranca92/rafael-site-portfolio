'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export function LinkedinCard() {
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTouchExpanded, setIsTouchExpanded] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY < 10) {
        setIsScrolledDown(false)
        lastScrollY.current = currentScrollY
        return
      }

      if (currentScrollY > lastScrollY.current) {
        setIsScrolledDown(true)
      } else {
        setIsScrolledDown(false)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isMinimized = isScrolledDown && !isHovered && !isTouchExpanded

  const handleCardClick = () => {
    setIsTouchExpanded(current => !current)
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      className={`
        fixed bottom-3 right-3 sm:bottom-4 sm:right-4
        z-40
        flex items-center overflow-hidden
        border-2 sm:border-3 border-blue-700
        bg-amber-50 shadow-2xl
        cursor-pointer
        transition-all duration-500 ease-in-out
        ${
          isMinimized
            ? 'w-16 h-16 sm:w-26 sm:h-26 gap-0 p-0 rounded-full'
            : 'w-[min(250px,calc(100vw-24px))] sm:w-100 gap-2 sm:gap-4 p-1 sm:p-4 rounded-full'
        }
      `}>
      {/* Imagem */}
      <div
        className={`
          relative shrink-0
          transition-all duration-500 ease-in-out
          ${
            isMinimized
              ? 'w-16 h-16 sm:w-26 sm:h-26'
              : 'w-12 h-12 sm:w-30 sm:h-30'
          }
        `}>
        <Image
          src='/assets/foto1.jpg'
          alt='Seguir no LinkedIn'
          fill
          sizes='(max-width: 640px) 64px, 120px'
          className='rounded-full object-cover'
        />
      </div>

      {/* Texto */}
      <div
        className={`
          min-w-0 flex flex-col justify-center
          transition-all duration-500 ease-in-out
          ${
            isMinimized
              ? 'w-0 opacity-0 scale-95 pointer-events-none'
              : 'flex-1 opacity-100 scale-100'
          }
        `}>
        <h2 className='text-sm sm:text-2xl font-bold text-blue-700 whitespace-nowrap'>
          Rafael Silva
        </h2>

        <p className='text-xs sm:text-base text-black whitespace-nowrap'>
          Professor/Palestrante
        </p>

        <a
          href='https://br.linkedin.com/in/edurafaelsilva'
          target='_blank'
          rel='noopener noreferrer'
          onClick={event => event.stopPropagation()}
          className='
            flex items-center justify-center gap-1 sm:gap-4
            w-fit mx-auto mt-1 sm:mt-4
            rounded-full bg-[#191919]
            px-3 sm:px-6 py-1.5 sm:py-2
            text-[11px] sm:text-base text-white
            whitespace-nowrap
            transition-transform hover:scale-105
            hover:underline
          '>
          <span>Seguir</span>

          <span className='rounded-full overflow-hidden'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='20'
              height='20'
              fill='currentColor'
              viewBox='0 0 16 16'>
              <path d='M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z' />
            </svg>
          </span>
        </a>
      </div>
    </div>
  )
}
