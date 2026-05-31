import { createApp } from 'vue'
//import './style.css'
import App from './App.vue'
import router from './router'
import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config';
import AutoComplete from 'primevue/autocomplete'
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import Tooltip from 'primevue/tooltip';
import Tag from 'primevue/tag';
import vUppercase from './directives/v-uppercase';
import { ability } from './ability';
import { abilitiesPlugin } from '@casl/vue';
import { fetchUser } from './api/auth' // <-- tu función
//import 'primeicons/primeicons.css'
//import Calendar from 'primevue/calendar';



//import 'primevue/resources/themes/saga-blue/theme.css';  // Tema de PrimeVue
// Base CSS de PrimeVue
//import 'primevue/resources/primevue.css'  // CSS base
//import 'primeicons/primeicons.css';

import '@/assets/styles.scss';

async function bootstrap() {
    try {
        // ✅ Carga permisos antes de montar el frontend
        await fetchUser();
    } catch (e) {
        console.warn("Usuario no autenticado");
    }

    //createApp(App).mount('#app')
    const app = createApp(App);

    app.use(router);
    app.use(PrimeVue, {
        theme: {
            preset: Aura,
            options: {
                darkModeSelector: '.app-dark'
            }
        }
    });
    app.use(ToastService);
    app.use(ConfirmationService);
    app.directive('tooltip', Tooltip);
    app.component('Tag', Tag);
    app.directive('uppercase', vUppercase);
    app.component('AutoComplete', AutoComplete);
    //app.component('Calendar', Calendar);
    app.use(abilitiesPlugin, ability, {
        useGlobalProperties: true // 👈 esto habilita $can en templates
    })


    app.mount('#app');
}

bootstrap();