<template>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">기숙사마스터</h3>             
            <button class="btn btn-primary ml-auto" id="b">
                조회
            </button>
        </div>
        <div class="dor">
            <div class="first">
                <div class="font">
                    2층
                </div>
                <table class="table">
                    <tr v-for="(line, index) in computedRooms" :key="index">
                        <td v-for="room in line" :key="room.id" :class="{test: Calculation}">
                            {{room.LOC_ID}} ( {{room.CUR_LOT_CNT}} / {{room.LOC_CMF_1}} )
                        </td>
                    </tr>
                </table>
            </div>
            <div class="second">
                <div class="font">
                    3층
                </div>
                <table class="table">
                    <tr v-for="(line, index) in computedRoom" :key="index">
                        <td v-for="room in line" :key="room.id">
                            {{room.LOC_ID}}
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    </div>
</template>
<script>
import axios from '../../js/axios';
import { mapState } from 'vuex'

export default {
    name: "dormitorymt",
    data(){
        return{
        }
    },
    mounted(){
        this.$store.dispatch("master/list", {})
    },
    computed:{

        ...mapState("master", {
            reports: "list"
        }),


        getSecondReports(){
            let result = this.reports.filter(report => report.LOC_ID.substring(0, 1) === '2')
            console.log(result)
            return result
        },
        getThirdReports(){
            let result = this.reports.filter(report => report.LOC_ID.substring(0, 1) === '3')
            console.log(result)
            return result
        },


        computedRooms(){
            let re = [], sub = [];
            for(let i=0;i <this.getSecondReports.length; i++){
                if(i % 4 == 0) {
                    sub = [];
                    re.push(sub);
                }
                sub.push(this.getSecondReports[i]);
            }
            while(sub.length < 4){
                sub.push({})
            }
            return re;
        },
        computedRoom(){
            let a = [], b = [];
            for(let i=0;i <this.getThirdReports.length; i++){
                if(i % 4 == 0) {
                    b = [];
                    a.push(b);
                }
                b.push(this.getThirdReports[i]);
            }
            while(b.length < 4){
                b.push({}) 
            }
            return a;
        },


        Calculation(){
            if(this.getSecondReports.CUR_LOT_CNT < this.getSecondReports.LOC_CMF_1){
                false
            }else
            if(this.getSecondReports.CUR_LOT_CNT = this.getSecondReports.LOC_CMF_1){
                true
            }
        }
    },
}
</script>
<style lang="scss" scoped>
h3{
    font-weight: bold;
}
.up{
    margin: 0.8rem;
    margin-bottom: 1.2rem;
}
.form-control{
    width: 50%;
}
#qwer{
    height: 41px;
    background-color: white;
    border: 1px solid black;
    border-radius: 0px;
    margin-right: 20px;
    width: 300px;
}
#b{
    margin: 0px 5px 0px 0px;
    background-color: rgb(39, 33, 116);
}
.dor{
    margin: 20px;
    margin-top: 60px;
}
th{
    border-top: 0px;
}
table{
    text-align: center;
    border: 4px double black;
}
td{
    border-top: 0px;
    border-bottom: 1px solid #dee2e6;
    border-right: 1px solid #dee2e6;
    font-weight: bold;
}
.first{
    padding: 2px;
}
.second{
    padding: 2px;
    margin-top: 25px;
}
.font{
    font-size: 20px;
    padding-bottom: 10px;
}
.test{
    background-color: #ff5959;
}
</style>