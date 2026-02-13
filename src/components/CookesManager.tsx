'use client';

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

export function CookieManager() {
  const [showBanner, setShowBanner] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true, // Sempre true (obrigatório)
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Verifica se já aceitou cookies
    const consent = Cookies.get('cookie_consent');
    if (!consent) {
      setShowBanner(true);
    } else {
      // Carrega preferências salvas
      const saved = JSON.parse(consent);
      setPreferences(saved);
      loadCookies(saved);
    }
  }, []);

  const loadCookies = (prefs: typeof preferences) => {
    // Cookies essenciais (sempre carregados)
    Cookies.set('theme', 'light', { expires: 365, sameSite: 'lax' });

    // Analytics (apenas se permitido)
    if (prefs.analytics) {
      // Carrega Google Analytics
      window.gtag?.('config', 'GA_MEASUREMENT_ID');
    }

    // Marketing (apenas se permitido)
    if (prefs.marketing) {
      // Carrega Facebook Pixel
      window.fbq?.('init', 'PIXEL_ID');
      // Carrega Google Ads
      window.gtag?.('config', 'AW-CONVERSION_ID');
    }
  };

  const acceptAll = () => {
    const allPrefs = {
      essential: true,
      analytics: true,
      marketing: true,
    };
    Cookies.set('cookie_consent', JSON.stringify(allPrefs), {
      expires: 365,
      sameSite: 'strict',
    });
    setPreferences(allPrefs);
    loadCookies(allPrefs);
    setShowBanner(false);
  };

  const acceptSelected = () => {
    Cookies.set('cookie_consent', JSON.stringify(preferences), {
      expires: 365,
      sameSite: 'strict',
    });
    loadCookies(preferences);
    setShowBanner(false);
  };

  const rejectAll = () => {
    const essentialOnly = {
      essential: true,
      analytics: false,
      marketing: false,
    };
    Cookies.set('cookie_consent', JSON.stringify(essentialOnly), {
      expires: 365,
      sameSite: 'strict',
    });
    setPreferences(essentialOnly);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className='fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-6 shadow-2xl z-50'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col md:flex-row gap-6 items-start md:items-center justify-between'>
          <div className='flex-1'>
            <h3 className='font-bold text-lg mb-2'>🍪 Usamos Cookies</h3>
            <p className='text-sm text-slate-600 dark:text-slate-400'>
              Utilizamos cookies para melhorar sua experiência, analisar o tráfego e personalizar
              conteúdo. Você pode escolher quais cookies aceitar.
            </p>

            {/* Opções detalhadas */}
            <div className='mt-4 space-y-2'>
              <label className='flex items-center gap-2 text-sm'>
                <input
                  type='checkbox'
                  checked={preferences.essential}
                  disabled
                  className='rounded'
                />
                <span className='font-medium'>Essenciais</span>
                <span className='text-slate-500'>(obrigatórios)</span>
              </label>

              <label className='flex items-center gap-2 text-sm cursor-pointer'>
                <input
                  type='checkbox'
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                  className='rounded'
                />
                <span className='font-medium'>Analytics</span>
                <span className='text-slate-500'>(Google Analytics, Hotjar)</span>
              </label>

              <label className='flex items-center gap-2 text-sm cursor-pointer'>
                <input
                  type='checkbox'
                  checked={preferences.marketing}
                  onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                  className='rounded'
                />
                <span className='font-medium'>Marketing</span>
                <span className='text-slate-500'>(Facebook Pixel, Google Ads)</span>
              </label>
            </div>
          </div>

          <div className='flex flex-col sm:flex-row gap-3'>
            <button
              onClick={rejectAll}
              className='px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            >
              Rejeitar Tudo
            </button>
            <button
              onClick={acceptSelected}
              className='px-4 py-2 text-sm font-medium border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800'
            >
              Salvar Preferências
            </button>
            <button
              onClick={acceptAll}
              className='px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-dark'
            >
              Aceitar Tudo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
