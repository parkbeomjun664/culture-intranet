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
                    <colgroup>
                        <col width="25%">
                        <col width="25%">
                        <col width="25%">
                        <col width="25%">
                    </colgroup>
                    <tr v-for="(line, index) in computedRooms" :key="index">
                        <td v-for="room in line" :key="room.id" @click="selectedUser = room"
                            :class="{
                                'red': room.CUR_LOT_CNT-room.LOC_CMF_1 == 0 ? true : false ,
                                'green' : room.CUR_LOT_CNT-room.LOC_CMF_1 !== 0 ? true : false,
                                'gray' : room.LOC_STS == 'N' ? true : false,
                            }"
                        >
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
                    <colgroup>
                        <col width="25%">
                        <col width="25%">
                        <col width="25%">
                        <col width="25%">
                    </colgroup>
                    <tr v-for="(line, index) in computedRoom" :key="index">
                        <td v-for="room in line" :key="room.id"  @click="selectedUser = room"
                            :class="{
                                'red': room.CUR_LOT_CNT-room.LOC_CMF_1 == 0 ? true : false,
                                'green' : room.CUR_LOT_CNT-room.LOC_CMF_1 !== 0 ? true : false,
                                'gray' : room.LOC_STS == 'N' ? true : false
                            }"                        
                        >
                            {{room.LOC_ID}} ( {{room.CUR_LOT_CNT}} / {{room.LOC_CMF_1}} )
                        </td>
                    </tr>
                </table>
            </div>
        </div>
        <nav role="sidenav">
            <div class="qw">
                <div v-for="todo in todos" :key="todo.id">
                    <div class="dataTitle">
                        {{todo.main}} 
                    </div>
                    <div class="data">
                        :{{selectedUser[todo.selected]}}
                    </div>
                </div>
            </div>
        </nav>
    </div>
</template>
<script>
import axios from '../../js/axios';
import { mapState } from 'vuex'

export default {
    name: "dormitorymt",
    data(){
        return{
            todos:[
                {id:1, main: "생성시간" , type: "text", selected: "CREATE_TIME"},
                {id:2, main: "생성자 아이디" , type: "text", selected: "CREATE_USER_ID"},
                {id:3, main: "인원수" , type: "text", selected: "CUR_LOT_CNT"},
                {id:4, main: "공장 " , type: "text", selected: "FACTORY"},
                {id:5, main: "기숙사 " , type: "text", selected: "LOC_DESC"}
            ],
            selectedUser:{},
            isClicked: null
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
            return result
        },
        getThirdReports(){
            let result = this.reports.filter(report => report.LOC_ID.substring(0, 1) === '3')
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
    border-bottom: 1px solid #c3c6c9;
    border-right: 1px solid #c3c6c9;
    font-weight: bold;
}
.first{
    padding: 2px;
}
.second{
    padding: 2px;
    margin-top: 30px;
}
.font{
    font-size: 20px;
    padding-bottom: 10px;
}
.red{
    background-color: #991309;
    color: gainsboro;
}
.green{
    background-color: white;
}
.gray{
    background-color: #c0c0c0;
}
nav[role=sidenav]{
    width: 420px;
    position: fixed;
    right: 0; top: 0; bottom: 0;
    transition: transform 0.3s ease;
    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
    background-color: white;
    overflow-x: hidden;
    z-index: 100;
    // transform: translate(400px);
}
.qw{
    margin: 25px;
}
.dataTitle{
    padding: 3px;
}
.data{
    padding: 3px;
}
</style>
