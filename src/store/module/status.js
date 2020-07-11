import axios from '../../js/axios';

const state = {
    list: [
    ]
}
const actions = {
    list({ commit }){
        return axios.get("/loc/status/list")
        .then((response)=>{
            if(response.status === 200){
                commit("list", response.data.data);
                console.log(response.data.data)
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