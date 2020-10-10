import axios from '../../js/axios';  
import iziToast from 'izitoast';    

//axios: 현재 가장 성공적인 HTTP 클라이언트 라이브러리
//http: 인터넷에서 데이터를 주고받을 수 있는 프로토콜
//프로토콜 : 데이터들을의 통신을 원활하게 해주는데 필요한 통신 규약
//vue : 싱글 페이지 내에서 여러 페이지를 만들수 있도록 도와주는 것
//vuex: 여러 컴포넌트들 사이에서 데이터 이동을 도와주는 것
//자바스크립트: 객체 기반의 스크립트 프로그래밍 언어
//html:  웹을 이루는 가장 기초적인 구성 요소입니다
//css: HTML 요소들이 각종 미디어에서 어떻게 보이는가를 정의하는 데 사용되는 스타일 시트 언어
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