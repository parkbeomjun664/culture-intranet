import axios from '../../js/axios';

const state = {
    list: [],
    dates: [],
    countries: []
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
    // 날짜별 입소 현황 (날짜별 입소한 사람 수) line chart
    countByDate({ commit }, { fromDate, toDate }){
        return axios.get("/loc/status/count/date", {
            params: { fromDate, toDate }
        })
        .then((response)=>{
            if(response.status === 200){
                commit("dates", response.data.data);
                console.log(response.data.data)
            }
        })
    },
    // 국적별 입소 현황 (각 국적별 입소자 수) pie-chart
    countByCountry({ commit }){
        return axios.get("/loc/status/count/country")
        .then((response)=>{
            if(response.status === 200){
                commit("countries", response.data.data);
                console.log(response.data.data)
            }
        })
    },
}

const mutations = {
    list(state, list){
        state.list = list;
    },
    dates(state, list){
        state.dates = list;
    },
    countries(state, list){
        state.countries = list;
    }
}

export default {
    actions,
    mutations,
    state,
    namespaced: true
}