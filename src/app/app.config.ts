import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const IsolaPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50:  '{indigo.50}',
      100: '{indigo.100}',
      200: '{indigo.200}',
      300: '#6b8de8',
      400: '#4a6bb8',
      500: '#1b368c',
      600: '#213277',
      700: '#172a6b',
      800: '#12225a',
      900: '#0d1a47',
      950: '#08113a',
    },
    colorScheme: {
      light: {
        primary: {
          color:        '#1b368c',
          inverseColor: '#ffffff',
          hoverColor:   '#213277',
          activeColor:  '#172a6b',
        },
        surface: {
          0:   '#ffffff',
          50:  '#f4f6fa',
          100: '#e2e8f0',
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#475569',
          600: '#334155',
          700: '#1e293b',
          800: '#0f172a',
          900: '#020617',
          950: '#010309',
        },
      },
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: IsolaPreset,
        options: { darkModeSelector: '.dark-mode', cssLayer: false },
      },
    }),
  ],
};
