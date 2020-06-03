import '@/scss/common.scss';
import './util';

import Vue from 'vue';
import router from './router';
import SideNav from '../components/common/sidebar';
import store from '../store/index';

new Vue({
    el: "#app",
    router,
    store,
    components: {
        SideNav
    },
    computed:{
        isFullPage(){
            return this.$route.meta.isFullPage;
        }
    }
})


