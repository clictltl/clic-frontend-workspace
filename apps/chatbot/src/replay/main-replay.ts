import { createApp } from 'vue';
import { createPinia } from 'pinia';
import ReplayApp from './ReplayApp.vue';
import { initMatomo, i18n } from '@clic/shared';

import '@clic/shared/src/styles/base.css';
import '@vue-flow/core/dist/style.css';
import '@vue-flow/core/dist/theme-default.css';
import '../shared/richText/richText.css';
import '../editor/styles/properties.css';

// Pinia SEM o plugin de histórico: aplicar o replay não abre sessão nem gera telemetria
const app = createApp(ReplayApp);
const pinia = createPinia();

initMatomo({ app: 'Chatbot', context: 'Replay' });

app.use(pinia);
app.use(i18n);
app.mount('#app');
