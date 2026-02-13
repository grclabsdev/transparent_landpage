import { Button } from './ui/button';

export function CTA() {
  return (
    <section className='py-20 bg-white dark:bg-slate-950 transition-colors' id='cta'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='bg-linear-to-br from-sky-600 to-cyan-500 dark:from-sky-700 dark:to-cyan-600 rounded-3xl p-10 sm:p-16 text-center shadow-2xl dark:shadow-sky-900/20 relative overflow-hidden'>
          {/* Brilho sutil de fundo apenas para o Dark Mode */}
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)] pointer-events-none'></div>

          <div className='relative z-10'>
            <h2 className='text-3xl sm:text-4xl font-extrabold text-white mb-6 tracking-tight'>
              Pronto para profissionalizar seus projetos?
            </h2>
            <p className='text-sky-50 dark:text-sky-100 text-lg mb-8 max-w-2xl mx-auto opacity-90'>
              Experimente o Transparent gratuitamente por 14 dias. Sem compromisso, sem necessidade
              de cartão de crédito.
            </p>

            <div className='flex flex-col sm:flex-row justify-center gap-4'>
              <Button className='bg-white text-sky-600 hover:bg-sky-50 dark:bg-slate-100 dark:hover:bg-white px-8 py-4 h-auto text-base font-bold shadow-xl transition-all active:scale-95'>
                Criar conta grátis
              </Button>
              <Button
                variant='outline'
                className='bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 h-auto text-base font-semibold transition-all'
              >
                Falar com especialista
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
