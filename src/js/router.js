import Vue from 'vue';
//vue: 두 시스템 사에에서 정보를 주고받는 경계면을 만들기 위한 미래의 웹기술
import VueRouter from 'vue-router';
import store from '../store/index';

import login from '../components/login/app';
import Usermanage from '../components/usermanage/app';
import webreport from '../components/webreport/app';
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
        path:"/",
        redirect:{ name: "login" }
    },
    {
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
        name:"webreport",
        path:"/webreport",
        component: webreport,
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
        name:"dentist",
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
