import { employees } from './data/dummyData'

if (!localStorage.getItem('employees')) {
  localStorage.setItem('employees', JSON.stringify(employees))
}

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/app.css'


createApp(App)
  .use(router)
  .mount('#app')
