'use client';

import { useState } from 'react';
import { Check, CircleCheck } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  // Preços
  const monthlyPrice = 49.9;
  const annualPrice = monthlyPrice * 0.8; // 20% de desconto
  const annualTotal = annualPrice * 12;

  const displayPrice = isAnnual ? annualPrice.toFixed(2) : monthlyPrice.toFixed(2);

  return (
    <section
      className='py-20 lg:py-28 bg-gray-50 dark:bg-slate-950 border-y border-gray-200 dark:border-slate-800 transition-colors'
      id='pricing'
    >
      <div className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-4'>
            Escolha o plano ideal para você
          </h2>
          <p className='text-slate-600 dark:text-slate-400 text-lg mb-8'>
            Comece gratuitamente e evolua conforme a sua demanda de projetos aumenta.
          </p>

          {/* Toggle Mensal/Anual */}
          <div className='flex items-center justify-center gap-4'>
            <span
              className={`text-sm font-bold transition-colors ${
                !isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-500'
              }`}
            >
              Mensal
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className='data-[state=checked]:bg-sky-600'
              type='button'
              aria-label='Troque o tipo de cobrança'
            />
            <span
              className={`text-sm font-bold transition-colors ${
                isAnnual ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-500'
              }`}
            >
              Anual{' '}
              <span className='text-sky-600 dark:text-sky-400 text-xs ml-1 font-normal bg-sky-100 dark:bg-sky-900/30 px-2 py-0.5 rounded-full'>
                -20% OFF
              </span>
            </span>
          </div>
        </div>

        <div className='grid md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
          {/* Plano Grátis */}
          <Card className='bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 flex flex-col relative hover:shadow-lg transition-all duration-300'>
            <div className='mb-6'>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-2'>
                Plano Grátis
              </h3>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Para quem está começando</p>
            </div>

            <div className='mb-8'>
              <span className='text-4xl font-extrabold text-slate-900 dark:text-white'>R$ 0</span>
              <span className='text-slate-500 dark:text-slate-400 ml-1'>/mês</span>
            </div>

            <ul className='space-y-4 mb-8 flex-1'>
              {[
                '3 orçamentos por mês',
                '1 projeto ativo',
                'Cronograma básico',
                'Suporte por email',
              ].map((feature) => (
                <li
                  key={feature}
                  className='flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300'
                >
                  <Check className='text-green-500 h-4 w-4 shrink-0' />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              variant='outline'
              className='w-full rounded-lg border-2 font-semibold dark:border-slate-700 dark:hover:bg-slate-800'
            >
              Começar Grátis
            </Button>
          </Card>

          {/* Plano Pro */}
          <Card className='bg-white dark:bg-slate-900 rounded-2xl shadow-xl border-2 border-sky-600 p-8 flex flex-col relative transform lg:scale-105 z-10'>
            <div className='absolute -top-1 right-6 bg-sky-600 text-white text-xs font-bold px-4 py-1 rounded-b-xl shadow-lg tracking-wide'>
              MAIS POPULAR
            </div>

            <div className='mb-6'>
              <h3 className='text-xl font-bold text-slate-900 dark:text-white mb-2'>Plano Pro</h3>
              <p className='text-sm text-slate-500 dark:text-slate-400'>Tudo Ilimitado</p>
            </div>

            <div className='mb-2'>
              <span className='text-4xl font-extrabold text-slate-900 dark:text-white'>
                R${' '}
                <span className='transition-all duration-300'>
                  {displayPrice.replace('.', ',')}
                </span>
              </span>
              <span className='text-slate-500 dark:text-slate-400 ml-1'>/mês</span>
            </div>

            <p
              className={`text-xs text-slate-500 mb-6 h-4 transition-opacity duration-300 ${
                isAnnual ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Faturado anualmente (R$ {annualTotal.toFixed(2).replace('.', ',')})
            </p>

            <ul className='space-y-4 mb-8 flex-1'>
              {[
                { text: 'Orçamentos ilimitados', bold: true },
                { text: 'Projetos ativos ilimitados', bold: true },
                { text: 'Cronograma interativo completo', bold: false },
                { text: 'Gestão de mudanças avançada', bold: false },
                { text: 'Suporte prioritário via WhatsApp', bold: false },
              ].map((feature, i) => (
                <li
                  key={i}
                  className='flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300'
                >
                  <CircleCheck className='text-sky-600 dark:text-sky-400 h-4 w-4 shrink-0' />
                  <span className={feature.bold ? 'font-bold' : ''}>{feature.text}</span>
                </li>
              ))}
            </ul>

            <Button className='w-full py-6 rounded-lg bg-sky-600 hover:bg-sky-700 text-white shadow-lg shadow-sky-600/20'>
              Assinar Agora
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
