import VueRouter from 'vue-router' ;
import LoginApp from '../components/login/app';
import Usermanage from '../components/usermanage/app';
import Vue from 'vue';

Vue.use(VueRouter);
const router = new VueRouter({
    routes:[{
        name:"",
        path:"/",
        component:LoginApp,
        meta: { isFullPage: true }
    },
    {   
        name:"usermanage",
        path:"/usermanage",
        component: Usermanage,
        meta: { isFullPage: false }
    }]
})

export default router;
