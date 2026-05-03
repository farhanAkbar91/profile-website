import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import './assets/style.css'
import App from './App.vue'

import en from './locales/en.json'
import id from './locales/id.json'
import ja from './locales/ja.json'
import es from './locales/es.json'
import de from './locales/de.json'

const getBrowserLocale = () => {
  const navigatorLocale = navigator.languages !== undefined
    ? navigator.languages[0]
    : navigator.language;
  if (!navigatorLocale) return 'en';
  const trimmedLocale = navigatorLocale.trim().split(/-|_/)[0];
  return trimmedLocale;
}

const savedLocale = localStorage.getItem('user-locale')
const defaultLocale = savedLocale || getBrowserLocale()
const supportedLocales = ['en', 'id', 'ja', 'es', 'de']
const locale = supportedLocales.includes(defaultLocale) ? defaultLocale : 'en'

const i18n = createI18n({
  legacy: false, // you must set `false`, to use Composition API
  locale: locale, 
  fallbackLocale: 'en',
  messages: {
    en, id, ja, es, de
  }
})

const app = createApp(App)
app.use(i18n)
app.mount('#app')
