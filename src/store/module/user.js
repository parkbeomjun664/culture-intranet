import axios from '../../js/axios';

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
                alert("로그인 성공");
                console.log(response.headers)
            }
        }, ()=>{
            alert("로그인 실패");
        })
    },
    check({ commit }){
        return axios.get("/auth/check")
        .then((response)=>{
            if(response.status === 200){
                console.log(response.data)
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