import { CircleCheckBig, Clock, File, Play, Siren } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function Hero() {
  return (
    <section className='relative pt-16 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-white dark:bg-slate-950 transition-colors'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='flex flex-col lg:flex-row gap-12 items-center'>
          <div className='flex-1 text-center lg:text-left'>
            <div className='mb-6'>
              <Badge
                variant='outline'
                className='bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800 p-4 px-6 text-sm rounded-xl'
              >
                <Siren className='w-4 h-4 mr-2' />
                Beta aberto: Comece grátis hoje
              </Badge>
            </div>

            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-slate-900 dark:text-white'>
              Transparência total em cada etapa do seu{' '}
              <span className='bg-linear-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent'>
                projeto
              </span>
            </h1>

            <p className='text-lg text-gray-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed'>
              Conecte prestadores de serviço e clientes com orçamentos claros, cronogramas
              interativos e aprovações em tempo real. Elimine conflitos e ganhe confiança.
            </p>

            <div className='flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8'>
              <Button className='h-12 px-6 text-base bg-sky-600 hover:bg-sky-700 text-white'>
                Começar agora grátis
              </Button>
              <Button
                variant='outline'
                className='h-12 px-6 text-base border-slate-200 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900'
              >
                <Play className='w-4 h-4 mr-2 fill-current' />
                Ver demonstração
              </Button>
            </div>

            <div className='flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-600 dark:text-slate-400'>
              <div className='flex items-center gap-2'>
                <CircleCheckBig className='w-4 h-4 text-green-500' />
                Sem cartão de crédito
              </div>
              <div className='flex items-center gap-2'>
                <CircleCheckBig className='w-4 h-4 text-green-500' />
                Setup em 2 minutos
              </div>
            </div>
          </div>

          {/* Interface Mockup */}
          <div className='flex-1 w-full max-w-[600px] lg:max-w-none'>
            <div className='rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden bg-white dark:bg-slate-900 transition-colors'>
              {/* Browser Bar */}
              <div className='h-10 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center px-4 gap-2'>
                <div className='w-3 h-3 rounded-full bg-red-400/80'></div>
                <div className='w-3 h-3 rounded-full bg-yellow-400/80'></div>
                <div className='w-3 h-3 rounded-full bg-green-400/80'></div>
              </div>

              <div className='p-6'>
                <div className='flex justify-between items-center mb-6'>
                  <h2 className='font-bold text-lg text-slate-900 dark:text-slate-100'>
                    Residencial Villa Lobos - Reforma
                  </h2>
                  <Badge className='bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-none'>
                    Em andamento
                  </Badge>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
                  <Card className='p-4 shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-800/50'>
                    <p className='text-xs text-gray-500 dark:text-slate-400 mb-1'>
                      Orçamento Total
                    </p>
                    <p className='text-lg font-bold text-slate-900 dark:text-white'>R$ 45.200,00</p>
                  </Card>
                  <Card className='p-4 shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-800/50'>
                    <p className='text-xs text-gray-500 dark:text-slate-400 mb-1'>Prazo Estimado</p>
                    <p className='text-lg font-bold text-slate-900 dark:text-white'>24 Dias</p>
                  </Card>
                  <Card className='p-4 shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-800/50'>
                    <p className='text-xs text-gray-500 dark:text-slate-400 mb-1'>Progresso</p>
                    <div className='w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-2 overflow-hidden'>
                      <div className='bg-sky-500 h-2 rounded-full w-[65%]'></div>
                    </div>
                  </Card>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <Card className='p-4 h-32 shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-800/50'>
                    <div className='flex items-center gap-2 mb-3'>
                      <File className='text-blue-500 w-4 h-4' />
                      <span className='text-sm font-semibold text-slate-900 dark:text-slate-100'>
                        Últimos Itens
                      </span>
                    </div>
                    <div className='space-y-2'>
                      <div className='h-2 w-3/4 bg-slate-100 dark:bg-slate-700 rounded'></div>
                      <div className='h-2 w-1/2 bg-slate-100 dark:bg-slate-700 rounded'></div>
                      <div className='h-2 w-5/6 bg-slate-100 dark:bg-slate-700 rounded'></div>
                    </div>
                  </Card>

                  <Card className='p-4 h-32 shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-800/50'>
                    <div className='flex items-center gap-2 mb-3'>
                      <Clock className='text-orange-500 w-4 h-4' />
                      <span className='text-sm font-semibold text-slate-900 dark:text-slate-100'>
                        Aprovações
                      </span>
                    </div>
                    <div className='flex items-center justify-between p-2 rounded border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900'>
                      <span className='text-xs text-slate-600 dark:text-slate-400'>
                        Pintura Extra
                      </span>
                      <Button
                        size='sm'
                        className='text-[10px] h-6 px-2 bg-sky-600 hover:bg-sky-700'
                      >
                        Aprovar
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
