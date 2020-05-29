import '@/scss/common.scss';
import './util';

import Vue from 'vue';
import router from './router';
import SideNav from '../components/common/sidebar';

new Vue({
    el: "#app",
    router,
    components: {
        SideNav
    },
    computed:{
        isFullPage(){
            return this.$route.meta.isFullPage;
        }
    }
})


