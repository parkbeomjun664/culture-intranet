<template>
    <div class="container-fluid d-flex flex-column">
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
                <div class="day">
                    <div class="dates">
                        <input type="date" id="start" v-model="startDate">
                    </div>
                    <div class="dates">
                        <input type="date" id="end" v-model="endDate">
                    </div>
                    <button @click="changeDate" class="jo">조회</button>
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
            search: "",
            chartdata: {},
            options2:{
                    scales: {
                    yAxes: [{
                        ticks: {
                            min: this.min,
                            max: this.max 
                        }
                    }]
                },
                responsive: true,
                maintainAspectRatio: false
            },
            options1: {
                responsive: true,
                maintainAspectRatio: false
            },
            startDate: null,
            endDate: null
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
            let arr = ['red', 'orange', 'yellow', 'green', 'blue', 'navy', 'purple', 'lightgreen', 'brown', 'dodgerblue']
            arr.sort((a, b) => {
                return 0.5 - Math.random()
            })
            return arr
        },

        filteredReports(){
            return this.date.filter(
                el => el.date.includes(this.searchStr)
            )
        },
        getcount(){
            let ar = []
            this.date.forEach(co =>{
                ar.push(co.count)
            })
            console.log(ar)
            return ar
        },
        max(){
            console.log(ar)
            return (Math.max.apply(null, ar) + 3)
        },
        min(){
            console.log(Math.min.apply(null ,ar))
            return Math.min.apply(null ,ar)
        },
        getdates(){
            let arr = []
            this.date.forEach(con =>{
                arr.push(con.date)
            })
            console.log(arr)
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
                        borderColor: ["black"],
                        pointRadius: 4,
                        pointBackgroundColor: 'black',
                        
                    }
                ]
            }
            console.log('re: ', re)
            return re
        },

        start(){
            let opdate = []
            opdate.push(document.getElementById('start').value) 
            return opdate
            console.log(opdate)
            },
        // end(){
        //     let end = document.getElementById('end').value
        // }
    },
    methods:{
        changeDate(){
            if(this.startDate === null || this.endDate === null) return
            console.log(this.startDate, this.endDate)
            // data 형식을 바꾸기
            this.$store.dispatch("status/countByDate", {
                fromDate: this.startDate,
                toDate: this.endDate
            })
        }
    },
    mounted(){
        this.endDate = new Date().toISOString().substring(0, 10);
        let fromDate = new Date();
        fromDate.setMonth(fromDate.getMonth() -4)
        this.$store.dispatch("status/countByDate", {
            fromDate,
            toDate: new Date()
        }),
        this.$store.dispatch("status/countByCountry", {})
    },

}
</script>
<style lang="scss" scoped>
h3{
    font-weight: bold;
}
.chart{
    display: flex;
}
.up{
    margin: 0.8rem;
    margin-bottom: 10%;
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
.dates{
    float: left;
    margin-right: 5px;
}
#else{
    margin-right: 5px;
}
.day{
    float: right;
    margin-top: 20px;
}
.jo{
    background-color: rgb(39, 33, 116);
    color: white;
    transition: transform 0.2s ease;
}
</style>