import { auth } from '@/src/auth'
import Link from 'next/link'
import { redirect } from 'next/navigation'

const sections = [
  {
    title: 'Cursos',
    description: 'Cadastre, edite e gerencie os cursos disponíveis no site.',
    icon: '📚',
    href: '/admin/dashboard/cursos'
  },
  {
    title: 'Publicações',
    description: 'Gerencie artigos, imagens e publicações do portfólio.',
    icon: '📰',
    href: '/admin/dashboard/publicacoes'
  },
  {
    title: 'Depoimentos',
    description: 'Adicione, edite e organize os depoimentos recebidos.',
    icon: '💬',
    href: '/admin/dashboard/depoimentos'
  }
]

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/admin')
  }

  return (
    <div className='w-full min-w-0 px-4 py-8 sm:px-6 lg:px-8 lg:py-10'>
      <div className='mx-auto w-full max-w-7xl'>
        {/* Cabeçalho */}
        <header className='mb-10'>
          <p className='text-sm font-semibold uppercase tracking-wider text-blue-700'>
            Painel administrativo
          </p>

          <h1 className='mt-2 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl'>
            Olá, {session.user.name || 'Administrador'}!
          </h1>

          <p className='mt-2 text-sm text-gray-500 sm:text-base'>
            Gerencie os conteúdos do site Rafael Silva.
          </p>
        </header>

        {/* Gerenciamento */}
        <section>
          <div className='mb-5'>
            <h2 className='text-xl font-bold text-gray-800'>
              Gerenciamento de conteúdo
            </h2>

            <p className='mt-1 text-sm text-gray-500'>
              Selecione uma área para administrar.
            </p>
          </div>

          <div className='flex flex-col gap-4 md:flex-row md:flex-wrap'>
            {sections.map(section => (
              <Link
                key={section.href}
                href={section.href}
                className='group flex min-w-0 flex-1 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg md:min-w-[250px]'>
                <span className='text-4xl' aria-hidden='true'>
                  {section.icon}
                </span>

                <h3 className='mt-5 text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-700'>
                  {section.title}
                </h3>

                <p className='mt-2 flex-1 text-sm leading-relaxed text-gray-500'>
                  {section.description}
                </p>

                <span className='mt-6 inline-flex items-center gap-2 font-semibold text-blue-700'>
                  Gerenciar
                  <span className='transition-transform group-hover:translate-x-1'>
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Informações */}
        <section className='mt-10 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6'>
          <div className='flex items-start gap-4'>
            <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl'>
              <span aria-hidden='true'>⚙️</span>
            </div>

            <div>
              <h2 className='text-lg font-bold text-gray-900'>
                Área administrativa
              </h2>

              <p className='mt-2 text-sm leading-relaxed text-gray-600'>
                Utilize os módulos acima para manter cursos, publicações e
                depoimentos atualizados. As alterações realizadas nas áreas
                administrativas são armazenadas no Firestore e utilizadas pelo
                site público conforme o status de publicação de cada conteúdo.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
