<template>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">MS-CHART</h3>             
        </div>
        <div class="chart">
            <div class="line">
                <line-chart :datacollection2="datacollection2" :options2="options2"/>
            </div>
            <div class="circle">
                <circle-chart :datacollection1="datacollection1" :options1="options1"/>
            </div>     
        </div>
    </div>
</template>
<script>
import LineChart from './LineChart'
import CircleChart from './CircleChart'
import { mapState } from 'vuex'
import axios from '../../js/axios';

export default {
    name: 'app',
    components: {
        LineChart,
        CircleChart
    },
    data(){
        return{
            chartdata: {},
            options2:{
                    scales: {
                    yAxes: [{
                        ticks: {
                            suggestedMin: 0,
                            suggestedMax: 10
                        }
                    }]
                },
                responsive: true,
                maintainAspectRatio: false
            },
            options1: {
                responsive: true,
                maintainAspectRatio: false
            }
        }    
    },
    computed:{
        ...mapState("status", {
            country: "countries",
            date: "dates"
        }),
        getCountry(){
            let new_arr = []
            this.country.forEach(con => {
                new_arr.push(con.country)
            })
            return new_arr
        },      
        count(){
            let n = []
            this.country.forEach(con => {
                n.push(con.count)
            })
            return n
        },
        datacollection1(){
            let result = {
                labels: this.getCountry,
                datasets: [
                    { 
                        label: '국적별 입소 현황',
                        backgroundColor: ["red","#ff7785","blue", "purple", "black", "gray", "pink", "balck", "yellow", "green"],
                        data: this.count
                    }
                ]
            }
            console.log('result: ', result)
            return result
        },

        getcount(){
            let ar = []
            this.date.forEach(co =>{
                ar.push(co.count)
            })
            return ar
        },
        getdates(){
            let arr = []
            this.date.forEach(con =>{
                arr.push(con.date)
            })
            return arr
        },
        datacollection2(){
            let re = {
                labels: this.getdates,
                datasets: [
                    { 
                        label: '입소자 수',
                        backgroundColor: [],
                        data: this.getcount,
                        fill:"",
                        borderColor: ["rgb(39, 33, 116)"],
                        max: 20
                    }
                ]
            }
            console.log('re: ', re)
            return re
        },
    },

    mounted(){
        let fromDate = new Date();
        fromDate.setMonth(fromDate.getMonth() - 4)
        this.$store.dispatch("status/countByDate", {
            fromDate,
            toDate: new Date()
        }),
        this.$store.dispatch("status/countByCountry", {})
    },
    methods:{

    }
}
</script>
<style lang="scss" scoped>
h3{
    font-weight: bold;
}
.chart{
    display: flex;
    margin-top: 70px;
}
.up{
    margin: 0.8rem;
    margin-bottom: 1.4rem;
}
.line{
    flex-grow: 1;
    width: 50%;
}
.circle{
    flex-grow: 1;
    width: 50%;
}
</style>