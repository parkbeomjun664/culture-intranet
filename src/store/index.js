import Vue from 'vue';
import Vuex from 'vuex';

import user from './module/user'
import usermanage from './module/usermanage'
import webreport from './module/webreport'
import master from './module/master'
import status from './module/status'
//작성한 모듈을 가져온다
import VueCookies from 'vue-cookies'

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