import Image from 'next/image'

export function Services() {
  const audiences = [
    {
      title: 'PARA SUA ESCOLA',
      subtitle: 'Estratégias pedagógicas e de gestão antirracista',
      graphic: '/assets/grafismos/Grafismo20.png',
      services: [
        {
          title: 'Consultoria pedagógica',
          description:
            'Do que sua escola precisa para adotar uma educação antirracista transversal e intencional? Faço análise de currículo, curadoria de livros, conteúdos programáticos e ferramentas de implementação da educação das relações étnico-raciais da educação infantil ao Ensino Médio.'
        },
        {
          title: 'Palestras e treinamento',
          description:
            'A grande lacuna atual para implementação da educação antirracista é a formação docente, já executei mais de 40 palestras, workshops e trilhas de conhecimento (longas ou curtas, online e presenciais) para educadores.'
        },
        {
          title: 'Cartilhas e protocolos antirracistas',
          description:
            'Não sabe como agir em caso de racismo na sua escola? Qual a obrigação da escola e o que fazer para produzir letramento na comunidade escolar? Meus protocolos alcançaram mais de 50 mil estudantes'
        }
      ]
    },
    {
      title: 'PARA SUA EMPRESA',
      subtitle: 'Inclusão e Diversidade de impacto',
      graphic: '/assets/grafismos/Grafismo9.png',
      services: [
        {
          title: 'Consultoria',
          description:
            'O que sua empresa precisa agora para ir ao próximo degrau da agenda de Diversidade? Fazer um diagnóstico ou um Censo de Diversidade? Elaborar ou implementar uma estratégia de equidade e inclusão? Em parceria com parceiros estratégicos, implemento consultorias sob medida para sua empresa.'
        },
        {
          title: 'Treinamentos e palestras',
          description:
            'Informação é a base para a evolução da agenda de Diversidade, equidade racial e de gênero em qualquer empresa, minhas palestras já impactaram mais de 30 mil pessoas com NPS superior a 90. Agende já!'
        },
        {
          title: 'Gestão de Grupos de Afinidade e Mentoria de Liderança',
          description:
            'Estruturo grupos de afinidade para que deixem de ser apenas espaços de convivência e tornem-se instâncias estratégicas de mudança definindo governança, planos de ação e letramento dos integrantes. Mentoria especializada em lideranças que buscam promover diversidade, inclusão e pertencimento em suas equipes.'
        }
      ]
    },
    {
      title: 'PARA SUA SECRETARIA DE EDUCAÇÃO',
      subtitle: 'Gestão estratégica e formação docente',
      graphic: '/assets/grafismos/Grafismo15.png',
      services: [
        {
          title: 'Consultoria em Gestão Estratégica VAAR/Fundeb',
          description:
            'Construo a busca pelas condicionalidades do VAAR em uma estratégia de transformação real para a rede. Apoio técnico para o desenho e implementação de políticas antirracistas, estruturação de planos de ação baseados em evidências, criação de protocolos de equidade e formação continuada para a melhoria efetiva dos processos pedagógicos e dos resultados de aprendizagem de alunos não brancos.'
        },
        {
          title: 'Cursos, workshops e palestras',
          description:
            'A grande lacuna atual para implementação da educação antirracista é a formação docente, já executei mais de 40 palestras, workshops e trilhas de conhecimento (longas ou curtas, online e presenciais) para educadores. Atualmente, 3 secretarias já possuem cursos meus online de 20h e 30h voltadas exclusivamente para as dores e realidades locais.'
        }
      ]
    },
    {
      title: 'PARA VOCÊ',
      subtitle: 'Mentoria de carreira para pessoas negras',
      graphic: '/assets/grafismos/Grafismo7.png',
      services: [
        {
          title: 'Mentoria de carreira para pessoas negras',
          description:
            'Ser a única pessoa negra na sala não precisa significar caminhar só. Esta mentoria é um espaço de fortalecimento e estratégia para você ocupar lugares de decisão com segurança, reconhecer o valor da sua trajetória e seguir crescendo sem se apagar para caber.'
        },
        {
          title: 'Mentoria para lideranças',
          description:
            'Como liderar equipes diversas, decidir com letramento racial e agir com firmeza diante do racismo? Em encontros individuais, construo com você um plano de desenvolvimento para uma liderança inclusiva, coerente e capaz de gerar pertencimento real no dia a dia do seu time.'
        }
      ]
    }
  ]

  return (
    <section className='w-full py-8 md:py-12'>
      <div className='max-w-4xl mx-auto mb-10 md:mb-14 flex flex-col sm:flex-row items-center sm:items-start gap-5'>
        <div className='shrink-0'>
          <Image
            src='/assets/grafismos/Grafismo7.png'
            alt=''
            width={76}
            height={76}
            className='w-16 h-16 md:w-20 md:h-20 object-contain'
          />
        </div>

        <div className='text-center sm:text-left'>
          <span className='text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-[#f5c26f]'>
            Como posso contribuir
          </span>

          <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mt-2'>
            SERVIÇOS PARA
            <br />
            <span className='text-[#f5c26f]'>DIFERENTES PÚBLICOS</span>
          </h2>

          <p className='text-sm sm:text-base text-gray-400 mt-3 max-w-2xl leading-relaxed'>
            Soluções construídas de acordo com os desafios de escolas, empresas
            e redes públicas de ensino.
          </p>
        </div>
      </div>

      <div className='max-w-5xl mx-auto flex flex-col gap-4'>
        {audiences.map((audience, index) => (
          <details
            key={audience.title}
            open={index === 0}
            className='collapse collapse-arrow rounded-2xl border border-white/10 bg-[#2d2d2d] transition-colors duration-300 hover:border-[#f5c26f]/40 group'>
            <summary className='collapse-title min-h-0 py-5 pr-12 cursor-pointer list-none'>
              <div className='flex items-center gap-4 sm:gap-5'>
                <div className='w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-white/5 flex items-center justify-center p-2'>
                  <Image
                    src={audience.graphic}
                    alt=''
                    width={60}
                    height={60}
                    className='w-full h-full object-contain'
                  />
                </div>

                <div className='min-w-0'>
                  <h3 className='font-bold text-sm sm:text-base md:text-lg uppercase leading-snug text-gray-100'>
                    {audience.title}
                  </h3>

                  <p className='text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed'>
                    {audience.subtitle}
                  </p>
                </div>
              </div>
            </summary>

            <div className='collapse-content'>
              <div className='pt-2 pb-3'>
                <div className='h-px bg-white/10 mb-5' />

                <div className='flex flex-col md:flex-row flex-wrap gap-3'>
                  {audience.services.map((service, serviceIndex) => (
                    <article
                      key={service.title}
                      className='flex-1 min-w-0 md:basis-[calc(50%-0.5rem)] rounded-xl bg-[#252525] p-4 sm:p-5'>
                      <div className='flex items-start gap-3'>
                        <span className='text-xs font-bold text-[#f5c26f] mt-1 tabular-nums'>
                          {String(serviceIndex + 1).padStart(2, '0')}
                        </span>

                        <div className='min-w-0'>
                          <h4 className='font-bold text-sm sm:text-base text-[#f5c26f] leading-snug'>
                            {service.title}
                          </h4>

                          <p className='mt-3 text-sm text-gray-300 leading-relaxed'>
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
