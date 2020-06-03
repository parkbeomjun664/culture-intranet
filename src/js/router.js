import VueRouter from 'vue-router' ;
import LoginApp from '../components/login/app';
import Usermanage from '../components/usermanage/app';
import Modify from '../components/usermanage/modify';
import webreport from '../components/webreport/app';
import Vue from 'vue';
import enrollment from '../components/usermanage/enrollment';
import freechart from '../components/freechart/app';
import dormitory from '../components/dormitory/app';
import dentist from '../components/dentist/app';

Vue.use(VueRouter);
const router = new VueRouter({
    routes:[{
        name:"",
        path:"/",
        component:LoginApp,
        meta: {isFullPage: true}
    },
    {   
        name:"usermanage",
        path:"/usermanage",
        component: Usermanage,
        meta: {isFullPage: false}
    },
    {   
        name:"modify",
        path:"/modify",
        component: Modify,
        meta: {isFullPage: false}
    },
    {   
        name:"webreport",
        path:"/webreport",
        component: webreport,
        meta: {isFullPage: false}
    },
    {   
        name:"enrollment",
        path:"/enrollment",
        component: enrollment,
        meta: {isFullPage: false}
    },
    {   
        name:"freechart",
        path:"/freechart",
        component: freechart,
        meta: {isFullPage: false}
    },
    {   
        name:"dormitory",
        path:"/dormitory",
        component: dormitory,
        meta: {isFullPage: false}
    },
    {   
        name:"dendist",
        path:"/dentist",
        component: dentist,
        meta: {isFullPage: false}
    },]
})

export default router;
