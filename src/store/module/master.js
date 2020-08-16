import axios from '../../js/axios';

const state = {
    list: [
    ]
}
const actions = {
    list({ commit }){
        return axios.get("/loc/master/list")
        .then((response)=>{
            if(response.status === 200){
                commit("list", response.data.data);
                console.log(response.data.data);
            }
        })
    },
    id({ commit }){
        return axios.get("/loc/master/id")
        .then((response)=>{
            if(response.status === 200){
                commit("name", response.data.data);
            }
        })
    },
}

const mutations = {
    list(state, list){
        state.list = list;
    }
}

export default {
    actions,
    mutations,
    state,
    namespaced: true
}