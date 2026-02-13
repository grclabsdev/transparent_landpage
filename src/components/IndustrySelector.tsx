import { Button } from './ui/button';
import { ButtonGroup } from './ui/button-group';

export function IndustrySelector() {
  return (
    <section className='py-12 border-y border-gray-200 dark:border-gray-800 bg-secondary/50 dark:bg-slate-950/50 transition-colors'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <p className='text-sm font-semibold text-gray-600 dark:text-gray-400 opacity-85 uppercase tracking-wider mb-6'>
          Feito sob medida para sua indústria
        </p>

        <div className='inline-flex p-1 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm'>
          <button className='px-6 py-2.5 text-sm font-semibold rounded-lg text-gray-700 dark:text-gray-300 hover:bg-sky-500 hover:text-white dark:hover:text-white hover:shadow-md transition-all active:scale-95'>
            Construção Civil
          </button>
          <button className='px-6 py-2.5 text-sm font-semibold rounded-lg text-gray-700 dark:text-gray-300 hover:bg-sky-500 hover:text-white dark:hover:text-white hover:shadow-md transition-all active:scale-95'>
            Oficinas Mecânicas
          </button>
          <button className='px-6 py-2.5 text-sm font-semibold rounded-lg text-gray-700 dark:text-gray-300 hover:bg-sky-500 hover:text-white dark:hover:text-white hover:shadow-md transition-all active:scale-95'>
            Prestadores de Serviço
          </button>
        </div>
      </div>
    </section>
  );
}
