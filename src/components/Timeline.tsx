'use client'

import { useRef } from 'react'

export function Timeline() {
  const modalRef = useRef<HTMLDialogElement>(null)

  const rawEntries = [
    {
      year: '2005',
      title: 'Primeiros passos',
      text: 'Começo a trabalhar como voluntário no PECEP, pré-vestibular social localizado no Rio de Janeiro. Anos depois, ajudei a co-fundar oficialmente o projeto e ainda faço parte do Conselho de Membros.'
    },
    {
      year: '2012',
      title: 'Reconhecimento',
      text: 'Reconhecido pela Fundação Estudar e Revista Veja como um dos 50 “Jovens Inspiradores” brasileiros.'
    },
    {
      year: '2013',
      title: 'Acelerando a carreira',
      text: 'Após concluir meu Mestrado em História Social da Cultura pela PUC - Rio, inicio minha trajetória em sala de aula no Colégio Gaylussac, em Niterói, e no SENAC Rio ministrando cursos voltados para guias de turismo e turismólogos.'
    },
    {
      year: '2017',
      title: 'Consolidação',
      text: 'Início uma trajetória de 8 anos e meio na Our Lady of Mercy School, onde ministrei aulas de Brazilian Social Studies para alunos do High School e coordenei dois anos o projeto HSNMUN (High School National Model United Nation).'
    },
    {
      year: '2020',
      title: 'Cursos e treinamentos',
      text: 'Em meio a pandemia, decido transformar em aprendizado coletivo meus conhecimentos de educação das relações étnico-raciais, me aprofundando em estudos e construindo minhas primeiras palestras e cursos de formação.'
    },
    {
      year: '2024',
      title: 'Gerente, Equidade e Inclusão',
      text: 'Assumo a posição na OLM, cargo voltado para promoção de Diversidade, desenvolvimento, formação de colaboradores e inclusão escolar.'
    },
    {
      year: '2024',
      title: 'Ensino Superior',
      text: 'Passo a dar aulas no curso de “Diversidade e Inclusão nas organizações” e MBA de “Impacto Social” da PUC - Rio.'
    },
    {
      year: '2025',
      title: 'Direção Escolar e publicações',
      text: 'Assumo o cargo de Diretor escolar da Cubo Global School, unidade Barra Golf, ao mesmo tempo em que publico a coleção didática, "Entre Mundos – Raízes e Identidades" pela Editora Saber, meu primeiro livro autoral “Biu e o caminho de Sankofa” e textos para o Nexo Jornal, O Globo e Portal Porvir.'
    },
    {
      year: '2026',
      title: 'Reconhecimento',
      text: 'Eleito a “30ª voz mais influente em Educação” no World’s 200 Top Voices in Education e membro da ForbesBLK, comunidade internacional de profissionais negros de relevância e impacto social.'
    }
  ]

  const entries = [...rawEntries].reverse()
  const visibleEntries = entries.slice(0, 5)
  const hiddenEntries = entries.slice(5)

  return (
    <div className='w-full flex flex-col items-start'>
      <div className='w-full mt-6'>
        {visibleEntries.map((entry, index) => (
          <article
            key={`${entry.year}-${entry.title}`}
            className='relative pl-8 sm:pl-10 pb-7 last:pb-0'>
            {index !== visibleEntries.length - 1 && (
              <span
                aria-hidden='true'
                className='absolute left-[7px] top-5 bottom-0 w-px bg-white/15'
              />
            )}

            <span
              aria-hidden='true'
              className='absolute left-0 top-1.5 w-4 h-4 rounded-full bg-[#252525] border-[3px] border-[#f5c26f] ring-4 ring-[#f5c26f]/10'
            />

            <div className='rounded-xl bg-[#2d2d2d] p-4 sm:p-5 transition-colors duration-300 hover:bg-[#333333]'>
              <div className='flex flex-wrap items-center gap-x-3 gap-y-2 mb-2'>
                <span className='text-sm font-bold text-[#f5c26f] tabular-nums'>
                  {entry.year}
                </span>

                <span className='w-1 h-1 rounded-full bg-gray-500' />

                <h4 className='text-xs sm:text-sm font-bold uppercase tracking-wide text-gray-100 leading-snug'>
                  {entry.title}
                </h4>
              </div>

              <p className='text-xs sm:text-sm text-gray-400 leading-relaxed'>
                {entry.text}
              </p>
            </div>
          </article>
        ))}
      </div>

      {hiddenEntries.length > 0 && (
        <button
          type='button'
          onClick={() => modalRef.current?.showModal()}
          className='mt-7 inline-flex items-center gap-3 rounded-full border border-[#f5c26f]/70 px-5 py-3 text-sm font-semibold text-[#f5c26f] transition-all duration-300 hover:bg-[#f5c26f] hover:text-[#252525] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c26f]'>
          Ver trajetória completa
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='w-4 h-4'
            aria-hidden='true'>
            <path d='M12 5v14M5 12h14' />
          </svg>
        </button>
      )}

      <dialog ref={modalRef} className='modal modal-bottom sm:modal-middle'>
        <div className='modal-box w-11/12 max-w-3xl max-h-[85vh] bg-[#252525] text-gray-100 p-5 sm:p-8'>
          <div className='flex items-start justify-between gap-4 border-b border-white/10 pb-5'>
            <div>
              <span className='text-xs uppercase tracking-[0.2em] text-[#f5c26f] font-semibold'>
                Trajetória profissional
              </span>

              <h3 className='text-xl sm:text-2xl font-bold mt-2'>
                Histórico completo
              </h3>
            </div>

            <form method='dialog'>
              <button
                type='submit'
                aria-label='Fechar histórico'
                className='btn btn-circle btn-sm btn-ghost text-gray-300'>
                ✕
              </button>
            </form>
          </div>

          <div className='max-h-[60vh] overflow-y-auto pr-1 sm:pr-3 mt-6'>
            <div className='relative'>
              {entries.map((entry, index) => (
                <article
                  key={`modal-${entry.year}-${entry.title}`}
                  className='relative pl-7 sm:pl-9 pb-6 last:pb-0'>
                  {index !== entries.length - 1 && (
                    <span
                      aria-hidden='true'
                      className='absolute left-[6px] top-4 bottom-0 w-px bg-white/15'
                    />
                  )}

                  <span
                    aria-hidden='true'
                    className='absolute left-0 top-1 w-3.5 h-3.5 rounded-full bg-[#252525] border-2 border-[#f5c26f]'
                  />

                  <div className='rounded-xl bg-[#303030] p-4'>
                    <div className='flex flex-wrap items-center gap-2 mb-2'>
                      <span className='text-sm font-bold text-[#f5c26f]'>
                        {entry.year}
                      </span>

                      <span className='text-gray-500'>/</span>

                      <h4 className='text-xs sm:text-sm font-bold uppercase text-gray-100'>
                        {entry.title}
                      </h4>
                    </div>

                    <p className='text-xs sm:text-sm text-gray-400 leading-relaxed'>
                      {entry.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className='modal-action mt-6'>
            <form method='dialog'>
              <button className='btn btn-sm sm:btn-md bg-[#f5c26f] border-[#f5c26f] text-[#252525] hover:bg-[#e5ad50]'>
                Fechar
              </button>
            </form>
          </div>
        </div>

        <form method='dialog' className='modal-backdrop'>
          <button aria-label='Fechar modal'>Fechar</button>
        </form>
      </dialog>
    </div>
  )
}
