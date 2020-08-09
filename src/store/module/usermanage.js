import axios from '../../js/axios';

const state = {
    list: [
    ]
}
//state: 값을 저장하는 객체
const actions = {
    list({ commit }){
        return axios.get("/user/list")
        .then((response)=>{
            if(response.status === 200){
                commit("list", response.data.data);
                console.log(response.data.data)
            }
        })
    },
}
//actions: mustations에 값 보내는 함수
//commit(): state를 변경하기 위해 mutations를 동작시킬 때 인자(payload)를 전달할 수 있다.
const mutations = {
    list(state, list){
        state.list = list;
    }
}
//mutations: state의 값 변경하는 함수
//mutations으로 state를 변경하는 이유
//: 여러개의 component 에서 state값을 변경하면 추적하기가 어렵다.
export default {
    actions,
    mutations,
    state,
    namespaced: true
} 