import axios from '../../js/axios';
import iziToast from 'izitoast';

const state = {
    
}
const actions = {
    login({ commit }, { id, password }){
        return axios.post("/auth/login", {
            username: id,
            password: password
        })
        .then((response)=>{
            if(response.status === 200){
                iziToast.success({
                    timeout: '2500',
                    position: 'bottomLeft',
                    title: 'OK',
                    message: '로그인 성공',
                });            
            }
        }, (err)=>{
            throw err;
        })
    },
    
    check({ commit }){
        return axios.get("/auth/check")
        .then((response)=>{
            if(response.status === 200){
                return response.data;
            }
        })
    },

    loogout({ commit }){
        return axios.get("/auth/logout")
        .then((response)=>{
            if(response.status === 200){
                return response.data;
            }
        })
    },
    
}

const mutations = { 
    
}

export default {
    actions,
    mutations,
    state,
    namespaced: true
}