'use client'

import { signOut } from 'next-auth/react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const menuItems = [
  {
    label: 'Visão geral',
    href: '/admin/dashboard',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'>
        <rect x='3' y='3' width='7' height='7' rx='1' />
        <rect x='14' y='3' width='7' height='7' rx='1' />
        <rect x='14' y='14' width='7' height='7' rx='1' />
        <rect x='3' y='14' width='7' height='7' rx='1' />
      </svg>
    )
  },
  {
    label: 'Publicações',
    href: '/admin/dashboard/publicacoes',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'>
        <path d='M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z' />
        <path d='M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20' />
        <path d='M8 7h8M8 10h8' />
      </svg>
    )
  },
  {
    label: 'Cursos',
    href: '/admin/dashboard/cursos',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'>
        <path d='m3 9 9-5 9 5-9 5z' />
        <path d='M7 11.2V16c3.2 2.4 6.8 2.4 10 0v-4.8' />
        <path d='M21 9v6' />
      </svg>
    )
  },
  {
    label: 'Depoimentos',
    href: '/admin/dashboard/depoimentos',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'>
        <path d='M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z' />
        <path d='M8 10h8M8 13h5' />
      </svg>
    )
  }
]

function MenuIcon({ type }: { type: 'menu' | 'close' }) {
  return type === 'menu' ? (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'>
      <path d='M4 6h16M4 12h16M4 18h16' />
    </svg>
  ) : (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'>
      <path d='m18 6-12 12M6 6l12 12' />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'>
      <path d='M10 17l5-5-5-5' />
      <path d='M15 12H3' />
      <path d='M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6' />
    </svg>
  )
}

function SidebarContent({
  onNavigate,
  onLogout
}: {
  onNavigate?: () => void
  onLogout: () => void
}) {
  const pathname = usePathname()

  return (
    <div className='flex h-full flex-col bg-[#191919] text-white'>
      {/* Identidade */}
      <div className='flex items-center justify-center border-b border-white/10 px-6 py-8'>
        <Link href='/admin/dashboard' onClick={onNavigate}>
          <Image
            src='/assets/logo.svg'
            alt='Rafael Silva'
            width={220}
            height={50}
            priority
            className='h-auto w-44 brightness-0 invert'
          />
        </Link>
      </div>

      {/* Identificação */}
      <div className='px-6 pt-7 pb-4'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-gray-500'>
          Administração
        </p>
        <p className='mt-2 text-sm text-gray-300'>
          Gerencie o conteúdo do site
        </p>
      </div>

      {/* Navegação */}
      <nav
        className='flex-1 space-y-2 px-4 py-4'
        aria-label='Menu administrativo'>
        {menuItems.map(item => {
          const isActive =
            item.href === '/admin/dashboard'
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`)

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              className={`
                group flex items-center gap-4 rounded-xl px-4 py-3
                text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-lg shadow-blue-950/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }
              `}>
              <span className='h-5 w-5 shrink-0'>{item.icon}</span>

              <span>{item.label}</span>

              {isActive && (
                <span className='ml-auto h-1.5 w-1.5 rounded-full bg-white' />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Rodapé */}
      <div className='border-t border-white/10 p-4'>
        <Link
          href='/'
          target='_blank'
          className='mb-3 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white'>
          <svg
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.8'
            className='h-5 w-5'>
            <path d='M14 3h7v7M10 14 21 3' />
            <path d='M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6' />
          </svg>
          Visualizar site
        </Link>

        <button
          type='button'
          onClick={onLogout}
          className='flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300'>
          <span className='h-5 w-5'>
            <LogoutIcon />
          </span>
          Sair da administração
        </button>

        <p className='mt-5 text-center text-[11px] text-gray-600'>
          Rafael Silva · Painel administrativo
        </p>
      </div>
    </div>
  )
}

export default function AdminSidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  async function handleLogout() {
    await signOut({ callbackUrl: '/admin' })
  }

  return (
    <>
      {/* Sidebar desktop */}
      <aside className='fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 xl:block'>
        <SidebarContent onLogout={handleLogout} />
      </aside>

      {/* Cabeçalho mobile */}
      <header className='fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-[#191919] px-4 text-white xl:hidden'>
        <Link href='/admin/dashboard' className='flex items-center'>
          <Image
            src='/assets/logo.svg'
            alt='Rafael Silva'
            width={160}
            height={40}
            priority
            className='h-auto w-36 brightness-0 invert'
          />
        </Link>

        <button
          type='button'
          onClick={() => setIsMobileMenuOpen(current => !current)}
          aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls='admin-mobile-menu'
          className='flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white transition hover:bg-white/10'>
          <span className='h-6 w-6'>
            <MenuIcon type={isMobileMenuOpen ? 'close' : 'menu'} />
          </span>
        </button>
      </header>

      {/* Drawer mobile */}
      {isMobileMenuOpen && (
        <div className='fixed inset-0 z-[60] xl:hidden'>
          <button
            type='button'
            aria-label='Fechar menu'
            onClick={() => setIsMobileMenuOpen(false)}
            className='absolute inset-0 bg-black/60'
          />

          <aside
            id='admin-mobile-menu'
            className='absolute inset-y-0 right-0 w-[min(320px,85vw)] shadow-2xl animate-in slide-in-from-right duration-300'>
            <SidebarContent
              onNavigate={() => setIsMobileMenuOpen(false)}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}
    </>
  )
}
