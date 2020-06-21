import Vue from 'vue';
import VueRouter from 'vue-router';
import store from '../store/index';

import login from '../components/login/app';
import Usermanage from '../components/usermanage/app';
import Modify from '../components/usermanage/modify';
import webreport from '../components/webreport/app';
import enrollment from '../components/usermanage/enrollment';
import freechart from '../components/freechart/app';
import dormitory from '../components/dormitory/app';
import dentist from '../components/dentist/app';
import volunteer from '../components/volunteer/app';
import photo from '../components/photo/app';
import dormitorymt from '../components/dormitorymt/app';
import shelter from '../components/shelter/app';

const beforeEnter = (to, from, next) => {
    store.dispatch("user/check")
    .then((result)=>{
        next();
    })
    .catch((err)=>{
        if(to.name == "login")
            next();
        else
            next({
                name: "login"
            })
    })
}

Vue.use(VueRouter);
const router = new VueRouter({
    routes:[{
        name:"login",
        path:"/login",
        component:login,
        beforeEnter,
        meta: {isFullPage: true}
    },
    {   
        name:"usermanage",
        path:"/usermanage",
        component: Usermanage,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"modify",
        path:"/modify",
        component: Modify,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"webreport",
        path:"/webreport",
        component: webreport,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"enrollment",
        path:"/enrollment",
        component: enrollment,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"freechart",
        path:"/freechart",
        component: freechart,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"dormitory",
        path:"/dormitory",
        component: dormitory,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"dendist",
        path:"/dentist",
        component: dentist,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"volunteer",
        path:"/volunteer",
        component: volunteer,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"photo",
        path:"/photo",
        component: photo,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"dormitorymt",
        path:"/dormitorymt",
        component: dormitorymt,
        beforeEnter,
        meta: {isFullPage: false}
    },
    {   
        name:"shelter",
        path:"/shelter",
        component: shelter,
        beforeEnter,
        meta: {isFullPage: false}
    }]
})

export default router;
