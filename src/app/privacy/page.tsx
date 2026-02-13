'use client';

import { useState, useEffect } from 'react';
import {
  Info,
  Database,
  Settings,
  Shield,
  Scale,
  Cookie,
  Mail,
  Lock,
  Cloud,
  BadgeCheck,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('introduction');

  // Scroll spy para destacar seção ativa
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'introduction',
        'information-we-collect',
        'how-we-use',
        'data-security',
        'your-rights',
        'cookies',
        'contact-us',
      ];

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
    { id: 'introduction', label: 'Introdução', icon: Info },
    { id: 'information-we-collect', label: 'Informações que Coletamos', icon: Database },
    { id: 'how-we-use', label: 'Como Usamos Seus Dados', icon: Settings },
    { id: 'data-security', label: 'Segurança de Dados', icon: Shield },
    { id: 'your-rights', label: 'Seus Direitos', icon: Scale },
    { id: 'cookies', label: 'Cookies e Rastreamento', icon: Cookie },
    { id: 'contact-us', label: 'Entre em Contato', icon: Mail },
  ];

  return (
    <main className='max-w-[1280px] mx-auto flex flex-col lg:flex-row min-h-screen'>
      {/* Sidebar Navigation (Sticky on Desktop) */}
      <aside className='w-full lg:w-72 lg:shrink-0 lg:border-r border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark lg:h-[calc(100vh-64px)] lg:sticky lg:top-16 overflow-y-auto py-8 lg:px-6 px-6'>
        <div className='mb-8'>
          <h2 className='text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4'>
            Conteúdo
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

        <div className='bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border border-primary/10'>
          <p className='text-xs font-semibold text-primary mb-2'>Precisa de Ajuda?</p>
          <p className='text-xs text-slate-600 dark:text-slate-400 mb-3'>
            Nossa equipe de suporte está disponível para responder suas dúvidas sobre privacidade.
          </p>
          <a
            className='text-xs font-bold text-primary hover:underline'
            href={`mailto:grclab.dev@gmail.com`}
          >
            Contatar Suporte →
          </a>
        </div>
      </aside>

      {/* Content Area */}
      <div className='flex-1 py-12 px-6 lg:px-16 max-w-4xl mx-auto'>
        {/* Page Header */}
        <div className='mb-12 border-b border-slate-200 dark:border-slate-800 pb-8'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 mb-4'>
            <span className='w-1.5 h-1.5 rounded-full bg-green-500'></span>
            Última atualização: 06 de Fevereiro de 2026
          </div>
          <h1 className='text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4'>
            Política de Privacidade
          </h1>
          <p className='text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl'>
            Como o Transparent protege os dados do seu projeto, informações pessoais e mantém a
            integridade de suas operações.
          </p>
        </div>

        {/* Legal Content Sections */}
        <div className='space-y-16'>
          {/* Section 1 - Introdução */}
          <section className='scroll-mt-24' id='introduction'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                1
              </span>
              Introdução
            </h2>
            <div className='prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed'>
              <p className='mb-4'>
                No Transparent, estamos comprometidos em manter a confiança de nossos visitantes e
                assinantes do aplicativo. Nesta Política de Privacidade, fornecemos informações
                detalhadas sobre quando e por que coletamos suas informações pessoais, como as
                usamos, as condições limitadas sob as quais podemos divulgá-las a terceiros e como
                as mantemos seguras.
              </p>
              <p>
                Entendemos que, como plataforma de gestão de projetos para construção e mecânica,
                você nos confia projetos sensíveis, registros de orçamento e dados de stakeholders.
                Tratamos essa responsabilidade com a mais alta prioridade.
              </p>
            </div>
          </section>

          {/* Section 2 - Informações que Coletamos */}
          <section className='scroll-mt-24' id='information-we-collect'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                2
              </span>
              Informações que Coletamos
            </h2>
            <p className='text-slate-600 dark:text-slate-300 mb-6 leading-relaxed'>
              Para fornecer nossos serviços, podemos coletar os seguintes tipos de informação:
            </p>
            <div className='grid md:grid-cols-2 gap-6'>
              <div className='bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-3 mb-3'>
                  <Database className='text-primary h-5 w-5' />
                  <h3 className='font-bold text-slate-900 dark:text-white'>Informações da Conta</h3>
                </div>
                <ul className='list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400'>
                  <li>Nome e cargo</li>
                  <li>Endereço de e-mail e telefone</li>
                  <li>Detalhes da empresa e endereço de cobrança</li>
                  <li>Fotos de perfil (opcional)</li>
                </ul>
              </div>

              <div className='bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-3 mb-3'>
                  <Database className='text-primary h-5 w-5' />
                  <h3 className='font-bold text-slate-900 dark:text-white'>Dados do Projeto</h3>
                </div>
                <ul className='list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400'>
                  <li>Plantas e esquemas do projeto</li>
                  <li>Registros de orçamento e estimativas financeiras</li>
                  <li>Contratos de fornecedores e subcontratados</li>
                  <li>Dados de cronograma e marcos</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3 - Como Usamos Seus Dados */}
          <section className='scroll-mt-24' id='how-we-use'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                3
              </span>
              Como Usamos Seus Dados
            </h2>
            <div className='space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed'>
              <p>
                Usamos as informações que coletamos para operar, manter e melhorar nossos serviços.
                Especificamente:
              </p>
              <ul className='space-y-3 pl-2'>
                <li className='flex items-start gap-3'>
                  <CheckCircle2 className='text-green-500 shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    Para facilitar a colaboração do projeto entre os membros da sua equipe,
                    empreiteiros e clientes.
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <CheckCircle2 className='text-green-500 shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    Para processar transações e enviar informações relacionadas, incluindo
                    confirmações e faturas.
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <CheckCircle2 className='text-green-500 shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    Para enviar avisos técnicos, atualizações, alertas de segurança e mensagens de
                    suporte e administrativas.
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <CheckCircle2 className='text-green-500 shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    Para monitorar e analisar tendências, uso e atividades relacionadas aos nossos
                    Serviços.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4 - Segurança de Dados */}
          <section className='scroll-mt-24' id='data-security'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                4
              </span>
              Segurança de Dados
            </h2>
            <div className='bg-blue-50 dark:bg-blue-900/10 border-l-4 border-primary p-6 rounded-r-xl'>
              <p className='text-slate-700 dark:text-slate-300 leading-relaxed'>
                Implementamos medidas técnicas e organizacionais apropriadas para proteger os dados
                pessoais que coletamos e processamos. As medidas que usamos são projetadas para
                fornecer um nível de segurança apropriado ao risco de processar seus dados pessoais.
              </p>
              <div className='mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div className='flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200'>
                  <Lock className='text-primary h-5 w-5' />
                  Criptografia AES-256
                </div>
                <div className='flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200'>
                  <Cloud className='text-primary h-5 w-5' />
                  Backups Regulares
                </div>
                <div className='flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200'>
                  <BadgeCheck className='text-primary h-5 w-5' />
                  Controle de Acesso Baseado em Função
                </div>
                <div className='flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200'>
                  <ShieldCheck className='text-primary h-5 w-5' />
                  Data Centers Compatíveis com SOC 2
                </div>
              </div>
            </div>
          </section>

          {/* Section 5 - Seus Direitos */}
          <section className='scroll-mt-24' id='your-rights'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                5
              </span>
              Seus Direitos
            </h2>
            <p className='text-slate-600 dark:text-slate-300 mb-6 leading-relaxed'>
              Você tem certos direitos em relação aos seus dados pessoais, sujeitos às leis locais
              de proteção de dados. Estes podem incluir o direito de:
            </p>
            <div className='space-y-4'>
              <div className='flex gap-4'>
                <div className='mt-1'>
                  <div className='w-2 h-2 rounded-full bg-primary'></div>
                </div>
                <div>
                  <h4 className='font-bold text-slate-900 dark:text-white text-sm'>Acesso</h4>
                  <p className='text-sm text-slate-600 dark:text-slate-400'>
                    Solicitar uma cópia dos dados pessoais que mantemos sobre você.
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-1'>
                  <div className='w-2 h-2 rounded-full bg-primary'></div>
                </div>
                <div>
                  <h4 className='font-bold text-slate-900 dark:text-white text-sm'>Correção</h4>
                  <p className='text-sm text-slate-600 dark:text-slate-400'>
                    Solicitar que corrijamos quaisquer dados imprecisos ou incompletos.
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-1'>
                  <div className='w-2 h-2 rounded-full bg-primary'></div>
                </div>
                <div>
                  <h4 className='font-bold text-slate-900 dark:text-white text-sm'>Exclusão</h4>
                  <p className='text-sm text-slate-600 dark:text-slate-400'>
                    Solicitar que excluamos seus dados pessoais (o "direito ao esquecimento").
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-1'>
                  <div className='w-2 h-2 rounded-full bg-primary'></div>
                </div>
                <div>
                  <h4 className='font-bold text-slate-900 dark:text-white text-sm'>
                    Portabilidade
                  </h4>
                  <p className='text-sm text-slate-600 dark:text-slate-400'>
                    Receber seus dados em um formato estruturado, comumente usado e legível por
                    máquina.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6 - Cookies e Rastreamento */}
          <section className='scroll-mt-24' id='cookies'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                6
              </span>
              Cookies e Rastreamento
            </h2>
            <p className='text-slate-600 dark:text-slate-300 leading-relaxed mb-4'>
              O Transparent usa cookies e tecnologias similares para fornecer, proteger e melhorar
              nosso Serviço. Isso inclui manter sua sessão de login, lembrar suas preferências e
              entender como você usa nosso aplicativo.
            </p>
            <p className='text-slate-600 dark:text-slate-300 leading-relaxed'>
              Você pode controlar ou redefinir seus cookies através do seu navegador, o que
              permitirá personalizar suas preferências de cookies e recusar todos os cookies ou
              indicar quando um cookie está sendo enviado. No entanto, alguns recursos do Serviço
              podem não funcionar adequadamente se a capacidade de aceitar cookies estiver
              desabilitada.
            </p>
          </section>

          {/* Section 7 - Entre em Contato */}
          <section className='scroll-mt-24' id='contact-us'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                7
              </span>
              Entre em Contato
            </h2>
            <div className='bg-slate-100 dark:bg-slate-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6'>
              <div>
                <h3 className='text-lg font-bold text-slate-900 dark:text-white mb-2'>
                  Tem dúvidas sobre privacidade?
                </h3>
                <p className='text-slate-600 dark:text-slate-400 text-sm max-w-md'>
                  Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato
                  diretamente com nosso Encarregado de Proteção de Dados.
                </p>
              </div>
              <a
                className='whitespace-nowrap bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-bold py-3 px-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600 transition-colors'
                href='mailto:privacy@transparent.app'
              >
                Email para Privacidade
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
