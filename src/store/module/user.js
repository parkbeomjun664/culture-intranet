import axios from '../../js/axios'; //axios: 현재 가장 성공적인 HTTP 클라이언트 라이브러리 
import iziToast from 'izitoast';

//vue : 싱글 페이지 내에서 여러 페이지를 만들수 있도록 도와주는 것
//vuex: 여러 컴포넌트들 사이에서 데이터 이동을 도와주는 것
const state = {
    userInfo: null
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
            }//auth/login 에 post가 성공했을때
        }, (err)=>{
            throw err;
        })//오류 처리
    },
    
    check({ commit }){
        return axios.get("/auth/check")
        .then((response)=>{
            if(response.status === 200){
                commit("userInfo", response.data.data)
                return response.data;
            }
        })
    },
    //promise: 어떤 작업이 성공했을 때(resolve), promise 객체의 then() 함수에 넘겨진 파라미터(함수)를 단 한번만 호출하겠다는 약속
    //commit: mutation 그룹에 속한 메소드를 실행

    // loogout({ commit }){
    //     return axios.get("/auth/logout")
    //     .then((response)=>{
    //         if(response.status === 200){
    //             return response.data;
    //         }
    //     })
    // },
    
}

const mutations = { 
    userInfo(state, userInfo){
        state.userInfo = userInfo;
    }
}

export default {
    actions,
    mutations,
    state,
    namespaced: true
}