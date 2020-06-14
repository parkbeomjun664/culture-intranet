import Vue from 'vue';
import Vuex from 'vuex';
import user from './module/user'
import usermanage from './module/usermanage'
import webreport from './module/webreport'

Vue.use(Vuex);

const store = new Vuex.Store({
    modules:{
        user,
        usermanage,
        webreport
    }
})

export default store