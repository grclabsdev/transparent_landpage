'use client';

import { useState, useEffect } from 'react';
import {
  Info,
  UserPlus,
  FileText,
  CheckSquare,
  CreditCard,
  XCircle,
  ShieldAlert,
  ArrowRight,
  DollarSign,
  MapPin,
  FileCheck,
} from 'lucide-react';

export default function TermsOfUse() {
  const [activeSection, setActiveSection] = useState('introduction');

  // Scroll spy para destacar seção ativa
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'introduction',
        'user-accounts',
        'service-catalog',
        'project-management',
        'payment-terms',
        'termination',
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
    { id: 'user-accounts', label: 'Contas de Usuário', icon: UserPlus },
    { id: 'service-catalog', label: 'Catálogo de Serviços e Orçamentos', icon: FileText },
    { id: 'project-management', label: 'Gestão de Projetos e Aprovações', icon: CheckSquare },
    { id: 'payment-terms', label: 'Termos de Pagamento', icon: CreditCard },
    { id: 'termination', label: 'Cancelamento', icon: XCircle },
  ];

  return (
    <main className='max-w-[1280px] mx-auto flex flex-col lg:flex-row min-h-screen'>
      {/* Sidebar Navigation */}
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
      </aside>

      {/* Content Area */}
      <div className='flex-1 py-12 px-6 lg:px-16 max-w-4xl mx-auto'>
        {/* Page Header */}
        <div className='mb-12 border-b border-slate-200 dark:border-slate-800 pb-8'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 mb-4'>
            <span className='w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse'></span>
            Última atualização: 02 de Fevereiro de 2026
          </div>
          <h1 className='text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4'>
            Termos de Uso
          </h1>
          <p className='text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl'>
            O acordo entre você e o Transparent sobre o uso de nossa plataforma de gestão de
            projetos, ferramentas de orçamento e serviços.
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
                Bem-vindo ao Transparent. Estes Termos de Uso ("Termos") regem seu acesso e uso de
                nosso site, aplicativo móvel e serviços de gestão de projetos (coletivamente, os
                "Serviços"). Ao acessar ou usar nossos Serviços, você concorda em estar vinculado a
                estes Termos e à nossa Política de Privacidade.
              </p>
              <p>
                O Transparent é uma plataforma projetada para facilitar projetos em múltiplas etapas
                em setores como construção e mecânica. Fornecemos ferramentas para que prestadores
                listem serviços e para que clientes aprovem orçamentos e acompanhem o progresso. Se
                você não concordar com estes Termos, não poderá usar nossos Serviços.
              </p>
            </div>
          </section>

          {/* Section 2 - Contas de Usuário */}
          <section className='scroll-mt-24' id='user-accounts'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                2
              </span>
              Contas de Usuário
            </h2>
            <p className='text-slate-600 dark:text-slate-300 mb-6 leading-relaxed'>
              Para acessar certos recursos do Serviço, você deve se registrar para uma conta. Você é
              responsável por manter a confidencialidade de suas credenciais de conta e por todas as
              atividades que ocorrem sob sua conta.
            </p>
            <div className='grid md:grid-cols-2 gap-6'>
              <div className='bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-3 mb-3'>
                  <UserPlus className='text-primary h-5 w-5' />
                  <h3 className='font-bold text-slate-900 dark:text-white'>Registro</h3>
                </div>
                <p className='text-sm text-slate-600 dark:text-slate-400'>
                  Você concorda em fornecer informações precisas, atuais e completas durante o
                  processo de registro e em atualizar essas informações para mantê-las precisas,
                  atuais e completas.
                </p>
              </div>

              <div className='bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800'>
                <div className='flex items-center gap-3 mb-3'>
                  <ShieldAlert className='text-primary h-5 w-5' />
                  <h3 className='font-bold text-slate-900 dark:text-white'>Segurança da Conta</h3>
                </div>
                <p className='text-sm text-slate-600 dark:text-slate-400'>
                  Você é responsável por proteger sua senha. Você concorda em não divulgar sua senha
                  a terceiros e em assumir total responsabilidade por quaisquer atividades ou ações
                  sob sua conta.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 - Catálogo de Serviços e Orçamentos */}
          <section className='scroll-mt-24' id='service-catalog'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                3
              </span>
              Catálogo de Serviços e Orçamentos
            </h2>
            <div className='space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed'>
              <p>
                Os prestadores usam o Transparent para criar catálogos de serviços e emitir
                orçamentos. Os usuários reconhecem que:
              </p>
              <ul className='space-y-3 pl-2'>
                <li className='flex items-start gap-3'>
                  <ArrowRight className='text-primary shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    <strong>Precisão do Catálogo:</strong> Os prestadores são responsáveis pela
                    precisão das descrições de serviços, preços e disponibilidade listados em seus
                    catálogos.
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <ArrowRight className='text-primary shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    <strong>Orçamentos Vinculativos:</strong> Uma vez que um orçamento é gerado e
                    enviado a um cliente através da plataforma, ele constitui uma oferta vinculante
                    para os serviços descritos, sujeito à aprovação do cliente.
                  </span>
                </li>
                <li className='flex items-start gap-3'>
                  <ArrowRight className='text-primary shrink-0 h-5 w-5 mt-0.5' />
                  <span>
                    <strong>Estimativas vs. Finais:</strong> A menos que seja explicitamente
                    declarado como preço fixo, os orçamentos podem estar sujeitos a alterações com
                    base nas condições reais do local, desde que tais alterações sejam comunicadas
                    por meio de uma Ordem de Mudança.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4 - Gestão de Projetos e Aprovações */}
          <section className='scroll-mt-24' id='project-management'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                4
              </span>
              Gestão de Projetos e Aprovações
            </h2>
            <div className='bg-blue-50 dark:bg-blue-900/10 border-l-4 border-primary p-6 rounded-r-xl'>
              <p className='text-slate-700 dark:text-slate-300 leading-relaxed mb-4'>
                O Transparent impõe um fluxo de trabalho rigoroso para garantir clareza entre
                prestadores e clientes. Ao usar o sistema, você concorda em aderir às seguintes
                regras operacionais:
              </p>
              <div className='space-y-4'>
                <div className='flex gap-4'>
                  <div className='mt-1'>
                    <DollarSign className='text-primary h-5 w-5' />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white text-sm'>
                      Aprovações de Orçamento
                    </h4>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>
                      Todos os orçamentos devem ser aprovados digitalmente pelo cliente dentro da
                      plataforma Transparent. Um acordo verbal não é considerado vinculante no
                      âmbito da resolução de disputas do nosso Serviço. Uma vez que um orçamento é
                      aprovado, ele bloqueia o escopo inicial do trabalho.
                    </p>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='mt-1'>
                    <FileCheck className='text-primary h-5 w-5' />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white text-sm'>
                      Ordens de Serviço (OS)
                    </h4>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>
                      Cada orçamento aprovado gera automaticamente uma Ordem de Serviço. O trabalho
                      não deve começar até que um número de OS seja atribuído pelo sistema. Qualquer
                      trabalho realizado fora de uma OS ativa é feito por conta e risco do
                      prestador.
                    </p>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='mt-1'>
                    <MapPin className='text-primary h-5 w-5' />
                  </div>
                  <div>
                    <h4 className='font-bold text-slate-900 dark:text-white text-sm'>
                      Processo de Check-in
                    </h4>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>
                      Para projetos que exigem presença no local (por exemplo, construção ou
                      mecânica), os prestadores devem usar o recurso 'Check-in' na chegada e saída.
                      Esses dados são usados para verificar horas de trabalho e resolver disputas de
                      cronograma.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5 - Termos de Pagamento */}
          <section className='scroll-mt-24' id='payment-terms'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                5
              </span>
              Termos de Pagamento
            </h2>
            <p className='text-slate-600 dark:text-slate-300 mb-6 leading-relaxed'>
              O Transparent cobra uma taxa de assinatura pelo uso de sua plataforma de software.
              Isso é separado dos pagamentos feitos entre clientes e prestadores pelo trabalho do
              projeto.
            </p>
            <div className='space-y-4'>
              <div className='flex gap-4'>
                <div className='mt-1'>
                  <div className='w-2 h-2 rounded-full bg-slate-400'></div>
                </div>
                <div>
                  <h4 className='font-bold text-slate-900 dark:text-white text-sm'>
                    Taxas de Assinatura
                  </h4>
                  <p className='text-sm text-slate-600 dark:text-slate-400'>
                    As taxas pelo nosso Serviço são cobradas antecipadamente mensalmente ou
                    anualmente e não são reembolsáveis. Não haverá reembolsos ou créditos por meses
                    parciais de serviço ou por períodos em que o Serviço não foi usado.
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-1'>
                  <div className='w-2 h-2 rounded-full bg-slate-400'></div>
                </div>
                <div>
                  <h4 className='font-bold text-slate-900 dark:text-white text-sm'>
                    Processamento de Transações
                  </h4>
                  <p className='text-sm text-slate-600 dark:text-slate-400'>
                    Se você usar o Transparent para processar pagamentos entre cliente e prestador,
                    uma taxa de processamento pode ser aplicada a cada transação. O Transparent não
                    é um banco e não retém fundos; utilizamos processadores de pagamento de
                    terceiros (por exemplo, Stripe) para facilitar essas transações.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6 - Cancelamento */}
          <section className='scroll-mt-24' id='termination'>
            <h2 className='text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3'>
              <span className='flex items-center justify-center w-8 h-8 rounded bg-primary/10 text-primary text-sm'>
                6
              </span>
              Cancelamento
            </h2>
            <div className='prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed'>
              <p className='mb-4'>
                Você pode cancelar sua conta a qualquer momento seguindo as instruções dentro do
                Serviço. Se você cancelar sua conta, seu acesso ao Serviço terminará imediatamente.
              </p>
              <p className='mb-4'>
                O Transparent se reserva o direito de suspender ou cancelar sua conta se você violar
                estes Termos, especificamente em relação a:
              </p>
              <ul className='list-disc list-inside space-y-2 mb-4'>
                <li>Falsificação de dados de check-in ou registros de projeto.</li>
                <li>Uso da plataforma para práticas fraudulentas de orçamento.</li>
                <li>Assédio de outros usuários ou da equipe de suporte do Transparent.</li>
              </ul>
              <p>
                Após o cancelamento, seu direito de usar o Serviço cessará imediatamente, e o
                Transparent poderá excluir seus dados de acordo com nossa política de retenção de
                dados.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
