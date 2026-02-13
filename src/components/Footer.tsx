import Link from 'next/link';
import { ReducedLogo } from './ReducedLogo';
import { TextLogo } from './TextLogo';
import { Separator } from './ui/separator';

export function Footer() {
  return (
    <footer className='bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 pt-16 pb-8 transition-colors'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12'>
          <div className='col-span-2 lg:col-span-2'>
            <div className='flex items-center gap-0 mb-4'>
              <div className='size-10'>
                <ReducedLogo />
              </div>
              <div className='w-42 hidden md:block dark:brightness-200 transition-all'>
                <TextLogo />
              </div>
            </div>
            <p className='text-gray-600 dark:text-slate-400 text-sm max-w-xs mb-6'>
              A plataforma definitiva para conectar prestadores e clientes com clareza e eficiência.
            </p>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-wider mb-4 text-slate-900 dark:text-slate-100'>
              Produto
            </h3>
            <ul className='space-y-3'>
              <li>
                <a
                  href='#features'
                  className='text-gray-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 text-sm transition-colors'
                >
                  Funcionalidades
                </a>
              </li>
              <li>
                <a
                  href='#pricing'
                  className='text-gray-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 text-sm transition-colors'
                >
                  Preços
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-wider mb-4 text-slate-900 dark:text-slate-100'>
              Empresa
            </h3>
            <ul className='space-y-3'>
              <li>
                <Link
                  href='/about'
                  className='text-gray-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 text-sm transition-colors'
                >
                  Sobre Nós
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-wider mb-4 text-slate-900 dark:text-slate-100'>
              Legal
            </h3>
            <ul className='space-y-3'>
              <li>
                <Link
                  href='/privacy'
                  className='text-gray-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 text-sm transition-colors'
                >
                  Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href='/terms'
                  className='text-gray-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 text-sm transition-colors'
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className='mb-8 bg-gray-100 dark:bg-slate-800' />

        <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-gray-500 dark:text-slate-500 text-sm'>
            © {new Date().getFullYear()} Transparent. Todos os direitos reservados.
          </p>
          <div className='flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800'>
            <span className='relative flex size-2'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75'></span>
              <span className='relative inline-flex size-2 rounded-full bg-green-500'></span>
            </span>
            <span className='text-xs text-gray-600 dark:text-slate-400 font-medium'>
              Sistemas operacionais
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
