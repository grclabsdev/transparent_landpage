'use client';

import { useState, useEffect } from 'react';
import {
  BookOpen,
  Diamond,
  Users,
  Wrench,
  History,
  Flag,
  User,
  Lightbulb,
  Zap,
  Eye,
  Brain,
  Shield,
  Code,
  CheckCircle,
  Gauge,
} from 'lucide-react';

export default function AboutUs() {
  const [activeSection, setActiveSection] = useState('historia');

  // Scroll spy para destacar seção ativa
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['historia', 'missao-valores', 'equipe', 'abordagem'];

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { id: 'historia', label: 'Nossa História', icon: BookOpen },
    { id: 'missao-valores', label: 'Missão e Valores', icon: Diamond },
    { id: 'equipe', label: 'Equipe GRCLabs', icon: Users },
    { id: 'abordagem', label: 'Nossa Abordagem', icon: Wrench },
  ];

  const values = [
    {
      icon: Zap,
      title: 'Velocidade e Eficiência',
      description:
        'Não toleramos lentidão. Nossos aplicativos são construídos para responder instantaneamente, respeitando o tempo valioso dos nossos usuários.',
    },
    {
      icon: Eye,
      title: 'Clareza Radical',
      description:
        'Eliminamos a complexidade desnecessária. Acreditamos em interfaces limpas onde a informação flui sem obstáculos.',
    },
    {
      icon: Brain,
      title: 'UX Intuitiva',
      description:
        'Design não é apenas como parece, é como funciona. Dedicamos horas obsessivas para garantir que cada clique seja intuitivo.',
    },
    {
      icon: Shield,
      title: 'Confiabilidade',
      description:
        'Construímos sistemas robustos. A estabilidade de nossas plataformas é a base da confiança que nossos clientes depositam em nós.',
    },
  ];

  return (
    <main className='max-w-[1280px] mx-auto flex flex-col lg:flex-row min-h-screen'>
      {/* Sidebar Navigation */}
      <aside className='w-full lg:w-72 lg:shrink-0 lg:border-r border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark lg:h-[calc(100vh-64px)] lg:sticky lg:top-16 overflow-y-auto py-8 lg:px-6 px-6'>
        <div className='mb-8'>
          <h2 className='text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4'>
            Navegação
          </h2>
          <nav className='space-y-1'>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 text-primary'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon
                    className={`h-[18px] w-[18px] ${
                      isActive
                        ? 'text-primary'
                        : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                    }`}
                  />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Content Area */}
      <div className='flex-1 py-12 px-6 lg:px-16 max-w-4xl mx-auto'>
        {/* Page Header */}
        <div className='mb-12 border-b border-slate-200 dark:border-slate-800 pb-8'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 mb-4'>
            <span className='w-1.5 h-1.5 rounded-full bg-primary'></span>
            Inovando desde 2025
          </div>
          <h1 className='text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4'>
            Sobre a GRCLabs
          </h1>
          <p className='text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl'>
            Nós criamos soluções digitais que simplificam a vida cotidiana, combinando design
            intuitivo com tecnologia robusta.
          </p>
        </div>

        {/* Content Sections */}
        <div className='space-y-16'>
          {/* Section 1 - Nossa História */}
          <section className='scroll-mt-24' id='historia'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                <History className='h-[18px] w-[18px]' />
              </span>
              Nossa História
            </h2>
            <div className='prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed'>
              <p className='mb-4'>
                A GRCLabs nasceu com uma premissa simples: a tecnologia deve trabalhar a favor das
                pessoas, não o contrário. Fundada por um grupo de desenvolvedores e designers
                apaixonados por eficiência, começamos nossa jornada focados em resolver pequenos
                atritos do dia a dia através de software.
              </p>
              <p>
                O que começou como um laboratório de experimentos digitais rapidamente evoluiu para
                uma casa de software dedicada à criação de aplicativos bonitos, responsivos e
                extremamente rápidos. Acreditamos que a beleza não é apenas estética, mas
                funcionalidade em sua forma mais pura.
              </p>
            </div>
          </section>

          {/* Section 2 - Missão e Valores */}
          <section className='scroll-mt-24' id='missao-valores'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                <Flag className='h-[18px] w-[18px]' />
              </span>
              Missão e Valores
            </h2>
            <div className='grid md:grid-cols-2 gap-6'>
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className='bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800'
                  >
                    <div className='flex items-center gap-3 mb-3'>
                      <Icon className='text-primary h-5 w-5' />
                      <h3 className='font-bold text-slate-900 dark:text-white'>{value.title}</h3>
                    </div>
                    <p className='text-sm text-slate-600 dark:text-slate-400'>
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3 - Equipe GRCLabs */}
          <section className='scroll-mt-24' id='equipe'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                <User className='h-[18px] w-[18px]' />
              </span>
              Equipe GRCLabs
            </h2>
            <div className='space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed'>
              <p>
                A GRCLabs é composta por uma equipe multidisciplinar de sonhadores pragmáticos.
                Somos engenheiros de software, designers de interface, especialistas em produto e
                entusiastas de resolução de problemas.
              </p>
              <div className='bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl border border-primary/20 flex flex-col md:flex-row gap-6 items-center'>
                <div className='shrink-0 bg-primary/10 rounded-full p-4'>
                  <Code className='text-primary h-10 w-10' />
                </div>
                <div>
                  <h3 className='font-bold text-slate-900 dark:text-white text-lg'>
                    Desenvolvimento Centrado no Humano
                  </h3>
                  <p className='text-sm text-slate-600 dark:text-slate-400 mt-2'>
                    Nossa equipe não escreve apenas código; escrevemos soluções para problemas
                    reais. Cada membro da GRCLabs é incentivado a pensar primeiro no usuário final,
                    garantindo que a tecnologia sirva como uma ponte, não uma barreira.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4 - Nossa Abordagem */}
          <section className='scroll-mt-24' id='abordagem'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                <Lightbulb className='h-[18px] w-[18px]' />
              </span>
              Por que criamos o Transparent?
            </h2>
            <div className='bg-linear-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800 p-8 rounded-xl shadow-sm'>
              <p className='text-slate-700 dark:text-slate-300 leading-relaxed mb-6'>
                O Transparent é a joia da coroa da nossa filosofia. Percebemos que o gerenciamento
                de projetos complexos — especialmente em áreas como construção civil e manutenção
                mecânica — sofria de um problema crônico: falta de clareza.
              </p>
              <div className='space-y-6'>
                <div className='flex gap-4'>
                  <div className='mt-1'>
                    <CheckCircle className='text-primary h-6 w-6' />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white text-lg'>
                      Trazendo Clareza ao Caos
                    </h4>
                    <p className='text-slate-600 dark:text-slate-400 mt-1'>
                      O Transparent foi desenvolvido para eliminar o "telefone sem fio" entre
                      prestadores de serviço e clientes. Ao centralizar orçamentos, aprovações e o
                      status do trabalho em uma interface cristalina, removemos a ansiedade e a
                      desconfiança das relações comerciais.
                    </p>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='mt-1'>
                    <Gauge className='text-primary h-6 w-6' />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white text-lg'>
                      Performance Robusta
                    </h4>
                    <p className='text-slate-600 dark:text-slate-400 mt-1'>
                      Sabemos que nossos usuários estão frequentemente em campo, usando dados
                      móveis. Por isso, o Transparent é otimizado para ser leve e rápido, garantindo
                      que você possa aprovar um orçamento ou fazer check-in em uma obra sem esperar
                      telas de carregamento intermináveis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
