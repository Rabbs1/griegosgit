import Vue from 'vue';
import messages from './assets/translations';

const state = Vue.observable({ _locale: 'en' });
const allowed = new Set(Object.keys(messages));

Object.defineProperty(state, 'locale', {
  get() { return state._locale || 'en'; },
  set(value) { state._locale = allowed.has(value) ? value : 'en'; }
});

Vue.prototype.$i18n = state;
Vue.prototype.$t = function (key) {
  const locale = allowed.has(state.locale) ? state.locale : 'en';
  const current = messages[locale] || {};
  const fallback = messages.en || {};
  return Object.prototype.hasOwnProperty.call(current, key) ? current[key] :
    Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key;
};

export default state;
