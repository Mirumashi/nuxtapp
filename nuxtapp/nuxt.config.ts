// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config';
import Aura from '@primeuix/themes/aura';
import tailwindcss from '@tailwindcss/vite';
export default defineNuxtConfig({
  app: {
    head: {
      script: [],
      link: [{
        href:"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css",
        rel:"stylesheet",
        
        },

      ],
   },
  },
  css:[
    '@/assets/main.css',
  ],
  modules: ["@primevue/nuxt-module"],
  primevue: {
        options: {
            ripple: true,
            inputVariant: 'filled',
            theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    darkModeSelector: './my-app-light',
                    cssLayer:{
                      order: "theme,base,primevue",
                    }
                },
            },
        },
    },
    runtimeConfig: {
      databaseUrl: process.env.DATABASE_URL,
      private: {
        databaseUrl: process.env.DATABASE_URL,
      },
      public: {
        PRIMEUI_LICENSE: process.env.NUXT_PUBLIC_PRIMEUI_LICENSE
      }
    },
    vite:{
      plugins:[tailwindcss()],
    },
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate:"2025-07-15",
  devtools: {
    enabled: true,
    disableAuthorization: true,
  },
})



