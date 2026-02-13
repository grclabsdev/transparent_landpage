import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import { ReducedLogo } from './ReducedLogo';
import { TextLogo } from './TextLogo';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import ThemeSwitcher from './ThemeSwitcher';

const navItems = [
  { label: 'Funcionalidades', href: '#features' },
  { label: 'Preços', href: '#pricing' },
  { label: 'Sobre', href: 'about' },
];

const navComponents = () => {
  return navItems.map((item) => (
    <Link
      className='relative px-4 py-2 text-sm font-medium transition-colors duration-300 text-muted-foreground hover:text-slate-900 dark:hover:text-white group'
      href={`/${item.href}`}
      key={item.href}
    >
      {item.label}
      <span className='absolute bottom-0 left-1/2 h-0.5 w-0 bg-linear-to-r from-sky-600 to-cyan-600 transition-all duration-300 group-hover:w-full group-hover:left-0' />
    </Link>
  ));
};

export function Header() {
  return (
    <header className='sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 transition-colors'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo */}
          <Link href='/' className='flex items-center gap-0' aria-label='Link para a home'>
            <div className='size-8'>
              <ReducedLogo />
            </div>
            <div className='w-38 hidden md:block -ml-1 dark:brightness-200'>
              <TextLogo />
            </div>
          </Link>

          {/* Nav links — só em lg+ */}
          <nav className='hidden lg:flex items-center gap-10'>{navComponents()}</nav>

          {/* Lado direito */}
          <div className='flex items-center'>
            {/* Botões — só aparecem em lg+ */}
            <div className='hidden lg:flex items-center gap-3 mr-4'>
              <Button
                variant='ghost'
                className='text-muted-foreground hover:text-slate-900 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent'
              >
                Log In
              </Button>
              <Button className='bg-sky-600 hover:bg-sky-700 text-white hover:text-white'>
                Começar agora
              </Button>
            </div>

            {/* Menu hamburguer — só em telas menores que lg */}
            <Sheet>
              <SheetTrigger className='lg:hidden' asChild>
                <Button
                  size='icon'
                  variant='outline'
                  type='button'
                  aria-label='menu button'
                  className='dark:border-slate-800'
                >
                  <Menu className='h-5 w-5' />
                </Button>
              </SheetTrigger>
              <SheetContent
                side='right'
                className='w-72 bg-white dark:bg-slate-950 border-l border-gray-200 dark:border-slate-800'
              >
                <SheetHeader>
                  <SheetTitle className='sr-only'>Side menu</SheetTitle>
                  <div className='flex items-center gap-2 mb-8'>
                    <div className='size-10'>
                      <ReducedLogo />
                    </div>
                    <span className='font-bold dark:text-white'>Menu</span>
                  </div>
                </SheetHeader>
                <nav className='flex flex-col gap-4 m-4'>
                  {navComponents()}
                  <hr className='border-gray-100 dark:border-slate-800 my-2' />
                  <Button className='w-full bg-sky-600 hover:bg-sky-700 text-white hover:text-white'>
                    Começar agora
                  </Button>
                  <Button variant='outline' className='w-full'>
                    Log In
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>

            {/* Divider + ThemeSwitcher sempre visíveis */}
            <div className='flex items-center gap-2 border-l border-gray-200 dark:border-slate-800 pl-4 ml-2'>
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
