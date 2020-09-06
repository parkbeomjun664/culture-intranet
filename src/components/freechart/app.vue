<template>
    <div class="container-fluid d-flex flex-column" style="min-height: 100vh">
        <div class="up">
            <h3 id="h2">MS-CHART</h3>             
        </div>
        <div class="chart flex-grow-1" id="whole">
            <div class="one">
                <div class="title">
                    날짜별 입소 현황
                </div>
                <div class="Line">
                    <line-chart :datacollection2="datacollection2" :options2="options2"/>
                </div>
            </div>
            <div class="two">
                <div class="title">
                    국적별 입소 현황
                </div>
                <div class="circle">
                    <circle-chart :datacollection1="datacollection1" :options1="options1"/>
                </div>  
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
                            suggestedMax: 16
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
            n.sort((a,b)=>{
                return a-b;
            })
            return n
        },
        
        datacollection1(){
            let result = {
                labels: this.getCountry,
                datasets: [
                    { 
                        backgroundColor: this.colors,
                        data: this.count,
                    }
                ]
            }
            console.log(this.colors)
            console.log('result: ', result)
            return result
        },
        colors(){
            let color = []
            for(let i = 0; i<this.getCountry.length; i++){
                let random1 = Math.floor(Math.random()*256)
                let random2 = Math.floor(Math.random()*256)
                let random3 = Math.floor(Math.random()*256)
                let str = `rgb(${random1}, ${random2}, ${random3})`
                color.push(str)
            }
            return color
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
    align-items: center;
}
.up{
    margin: 0.8rem;
    margin-bottom: 1.4rem;
}
.one,.two{
    border-top: 0px;
    width: 50%;
    margin: 15px;
}
.title{
    text-align: center;
    font-weight: bold;
    font-size: 20px;
    padding-bottom: 5px;
    border-bottom: 2px solid black;
    margin-bottom: 15px;
    padding-bottom: 10px;
}
#whole{
    margin-left: 10px;
    margin-right: 10px;
}
</style>