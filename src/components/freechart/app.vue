<template>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">MS-CHART</h3>             
        </div>
        <div class="chart">
            <div class="line">
                <line-chart/>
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
            selectedRoom:{},
            options1: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    },
    computed:{
        ...mapState("status", {
            dates: "dates",
            country: "countries"
        }),
        getCountry(){
            let new_arr = []
            this.country.forEach(con => {
                new_arr.push(con.country)
            })
            return new_arr
        },
        datacollection1(){
            let result = {
                labels: this.getCountry,
                datasets: [
                    { 
                        label: 'Data One',
                        backgroundColor: ["red","#ff7785","blue", "purple", "white", "gray", "pink", "balck", "yellow", "green"],
                        data: this.data
                    }
                ]
            }
            console.log(result)
            return result
        },
        data(){
            return [30, 10, 20, 50, 23, 21, 56, 12, 10, 30]
        }
    },
    mounted(){
        this.$store.dispatch("status/countByDate", {}),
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
    margin-top: 30px;
}
.up{
    margin: 0.8rem;
    margin-bottom: 1.2rem;
}
.line{
    flex-grow: 1;
}
.circle{
    flex-grow: 1;
}
</style>