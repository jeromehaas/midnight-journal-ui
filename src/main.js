// IMPORTS
import './styles/main.scss';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

// CREATE APP
const app = createApp(App);

// SETUP STORE AND ROUTER
app.use(createPinia());
app.use(router);

// MOUNT APP
app.mount('#app');

