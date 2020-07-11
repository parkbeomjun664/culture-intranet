import Vue from 'vue';
import Vuex from 'vuex';
import user from './module/user'
import usermanage from './module/usermanage'
import webreport from './module/webreport'
import master from './module/master'
import VueCookies from 'vue-cookies'
import status from './module/status'

Vue.use(VueCookies)
Vue.use(Vuex);

const store = new Vuex.Store({
    modules:{
        user,
        usermanage,
        webreport,
        master,
        status,
    }
})

export default store