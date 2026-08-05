import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/style.css'
import './assets/styles/movie-card.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { faMagnifyingGlass, faHeart, faUser, faPlay, faExclamation, faAngleLeft, faAngleRight, faClock, faEye, faList, faExpand, faPlayCircle, faForwardStep, faBackwardStep, faCompress, faAngleDown} from '@fortawesome/free-solid-svg-icons'
import { faGithub, faFacebookF, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'

library.add(faMagnifyingGlass, faHeart, faUser, faPlay, faExclamation, faAngleLeft, faAngleRight, faClock, faEye, faList, faExpand, faPlayCircle, faForwardStep, faBackwardStep, faCompress, faAngleDown, faGithub, faFacebookF, faTwitter, faYoutube)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.use(ElementPlus)
app.mount('#app')


