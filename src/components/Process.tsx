import { Check, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function Process() {
  return (
    <section
      className='py-20 lg:py-28 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors'
      id='features'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-20'>
          <h2 className='text-3xl lg:text-4xl font-extrabold mb-4'>Como funciona o processo</h2>
          <p className='text-gray-600 dark:text-gray-400 text-lg'>
            Deixe o caos das planilhas e mensagens de WhatsApp no passado. Um fluxo de trabalho
            profissional do início ao fim.
          </p>
        </div>

        {/* Passo 1 */}
        <div className='flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-24'>
          <div className='flex-1 order-2 lg:order-1'>
            <Card className='p-0 shadow-xl overflow-hidden border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'>
              <div className='p-6 border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50 flex justify-between items-center'>
                <span className='font-semibold text-sm text-opacity-85 uppercase'>
                  Novo Orçamento
                </span>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='text-gray-400'
                >
                  <circle cx='12' cy='12' r='1' />
                  <circle cx='19' cy='12' r='1' />
                  <circle cx='5' cy='12' r='1' />
                </svg>
              </div>

              <div className='p-4'>
                <div className='space-y-4'>
                  <div className='flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='20'
                          height='20'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        >
                          <path d='M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0' />
                          <path d='M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z' />
                        </svg>
                      </div>
                      <div>
                        <p className='font-semibold text-sm'>Pintura Interna</p>
                        <p className='text-xs text-gray-600 dark:text-gray-400'>
                          Mão de obra + Material
                        </p>
                      </div>
                    </div>
                    <p className='font-bold text-gray-700 dark:text-gray-300'>R$ 2.400,00</p>
                  </div>

                  <div className='flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='20'
                          height='20'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        >
                          <path d='m2 2 20 20' />
                          <path d='M8.35 2.69A10 10 0 0 1 21.3 15.65' />
                          <path d='M19.08 19.08A10 10 0 1 1 4.92 4.92' />
                        </svg>
                      </div>
                      <div>
                        <p className='font-semibold text-sm'>Instalação Elétrica</p>
                        <p className='text-xs text-gray-600 dark:text-gray-400'>
                          Troca de fiação completa
                        </p>
                      </div>
                    </div>
                    <p className='font-bold text-gray-700 dark:text-gray-300'>R$ 1.850,00</p>
                  </div>

                  <button className='w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-400 hover:text-primary hover:border-primary transition-colors text-sm font-semibold flex items-center justify-center gap-2'>
                    <Plus className='h-4 w-4' />
                    Adicionar Item
                  </button>
                </div>
              </div>
            </Card>
          </div>

          <div className='flex-1 order-1 lg:order-2'>
            <div className='flex items-center gap-4 mb-4'>
              <span className='flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-xl shadow-lg'>
                1
              </span>
              <span className='h-[2px] flex-1 bg-gray-200 dark:bg-gray-800'></span>
            </div>
            <h3 className='text-2xl lg:text-3xl font-bold mb-4'>Orçamentos Detalhados</h3>
            <p className='text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6'>
              Crie propostas claras com um construtor de orçamento detalhado. Cada item é
              transparente para o cliente.
            </p>
            <ul className='space-y-3'>
              {[
                'Catálogo de serviços pré-configurado',
                'Cálculo automático de margens',
                'Envio direto por e-mail ou WhatsApp',
              ].map((item) => (
                <li key={item} className='flex items-center gap-3'>
                  <Check className='h-4 w-4 text-primary' />
                  <span className='text-gray-700 dark:text-gray-300'>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Passo 2 */}
        <div className='flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-24'>
          <div className='flex-1'>
            <div className='flex items-center gap-4 mb-4'>
              <span className='flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-xl shadow-lg shadow-primary/25'>
                2
              </span>
              <span className='h-[2px] flex-1 bg-gray-200 dark:bg-gray-800'></span>
            </div>
            <h3 className='text-2xl lg:text-3xl font-bold mb-4'>Acompanhamento Visual</h3>
            <p className='text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6'>
              Mantenha todos na mesma página com uma linha do tempo interativa e check-ins com
              fotos.
            </p>
            <ul className='space-y-3'>
              {[
                'Cronograma Gantt interativo',
                'Upload de fotos de progresso',
                'Notificações automáticas',
              ].map((item) => (
                <li key={item} className='flex items-center gap-3'>
                  <Check className='h-4 w-4 text-primary' />
                  <span className='text-gray-700 dark:text-gray-300'>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className='flex-1'>
            <Card className='shadow-xl overflow-hidden p-0 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'>
              <div className='h-64 bg-linear-to-br from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-slate-900 relative flex items-end p-6'>
                <div className='absolute inset-0 bg-linear-to-t from-black/70 to-transparent'></div>
                <div className='text-white relative z-10'>
                  <p className='font-bold text-lg'>Semana 3: Acabamento</p>
                  <p className='text-sm opacity-90'>Atualizado há 2 horas por Marcos Silva</p>
                </div>
              </div>
              <div className='p-6'>
                <div className='flex gap-4 overflow-x-auto pb-2'>
                  <div className='shrink-0 w-24 h-24 rounded-lg bg-gray-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'></div>
                  <div className='shrink-0 w-24 h-24 rounded-lg bg-gray-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'></div>
                  <div className='shrink-0 w-24 h-24 rounded-lg bg-gray-100 dark:bg-gray-800/50 flex items-center justify-center text-sky-600 dark:text-sky-400 font-bold border border-dashed border-sky-300 dark:border-sky-800 cursor-pointer hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-colors'>
                    +5 Fotos
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Passo 3 */}
        <div className='flex flex-col lg:flex-row gap-12 lg:gap-20 items-center'>
          <div className='flex-1 order-2 lg:order-1'>
            <Card className='shadow-xl relative overflow-hidden p-0 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'>
              <div className='absolute top-0 left-0 w-full h-1 bg-linear-to-r from-red-500 to-orange-500'></div>
              <div className='p-4'>
                <div className='flex items-start gap-4 mb-6'>
                  <div className='w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      <path d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z' />
                      <path d='M12 9v4' />
                      <path d='M12 17h.01' />
                    </svg>
                  </div>
                  <div>
                    <h4 className='font-bold text-lg mb-1'>Imprevisto Detectado</h4>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>
                      Infiltração encontrada na parede.
                    </p>
                  </div>
                </div>
                <Card className='p-4 mb-6 bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'>
                  <div className='flex justify-between items-center mb-2'>
                    <span className='font-semibold text-sm'>Reparo Hidráulico Extra</span>
                    <span className='font-bold text-sky-600 dark:text-sky-400'>R$ 450,00</span>
                  </div>
                  <div className='h-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full'></div>
                </Card>
                <div className='flex gap-3'>
                  <Button className='flex-1' variant='outline'>
                    Rejeitar
                  </Button>
                  <Button className='flex-1'>Aprovar Custo</Button>
                </div>
              </div>
            </Card>
          </div>

          <div className='flex-1 order-1 lg:order-2'>
            <div className='flex items-center gap-4 mb-4'>
              <span className='flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-xl shadow-lg'>
                3
              </span>
              <span className='h-[2px] flex-1 bg-gray-200 dark:bg-gray-800'></span>
            </div>
            <h3 className='text-2xl lg:text-3xl font-bold mb-4'>Gestão de Mudanças</h3>
            <p className='text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6'>
              Imprevistos acontecem. Transforme problemas em ordens de serviço aprovadas
              digitalmente.
            </p>
            <ul className='space-y-3'>
              {[
                'Aprovação digital com um clique',
                'Histórico imutável',
                'Atualização instantânea',
              ].map((item) => (
                <li key={item} className='flex items-center gap-3'>
                  <Check className='h-4 w-4 text-primary' />
                  <span className='text-gray-700 dark:text-gray-300'>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
