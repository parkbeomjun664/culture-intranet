<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">사용자 관리</h3>
            <input type="text" class="form-control ml-auto mr-1 col-3" id="gam"
                placeholder="사용자 ID로 검색하세요."
                v-model="searchStr">
            <button class="btn btn-primary" id="jo">
                조회
            </button>
            <div class="pro">
                <div class="area">
                    <div class="ic">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="info">
                        <span id="un">장차수 님</span>
                        <button id="log" @click="logout()">로그아웃</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="wholee" id="cols">
            <div class="row" id="rows">
                <div class="col col-3" id="use">
                    <table class="table table-hover">
                        <tbody>
                            <tr v-for="report in filteredReports" :key="report.reportId"
                                @click="selectedUser = report">
                                <td class="one">{{report.USER_ID}}</td>
                                <td class="two">{{report.USER_DESC}}</td>
                            </tr>
                        </tbody>
                    </table>
                    <div id="howmany">
                        {{reports.length}}명의 사용자가 있습니다.
                    </div>
                </div>
                <div class="col">
                    <div class="user">
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                사용자 ID
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.USER_ID">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                사용자명 
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.USER_DESC">
                            </div>
                        </div>
                    </div>
                    <div class="explain">
                        <div class="row my-2" v-for="todo in todos" :key="todo.id">
                            <div class="col col-3 pr-0">
                                {{todo.main}}
                            </div>
                            <div class="col">
                                <input :type="todo.type"
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="valueTrans(selectedUser[todo.selected], todo.type)">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
  <script src="https://unpkg.com/vue/dist/vue.js"></script>
  <script src="https://unpkg.com/vue-cookies@1.7.0/vue-cookies.js"></script>
<script>
import iziToast from 'izitoast';
import axios from '../../js/axios';
import { mapState } from 'vuex'
export default {
    name: "Usermanage",
    data(){
        return {
            searchStr: "",
            todos:[ 
                {id:1, main: "생일" , type: "date", selected: "BIRTHDAY"},
                {id:2, main: "나라" , type: "text", selected: "CHG_PASS_FLAG"},
                {id:3, main: "생성시간" , type: "text", selected: "CREATE_TIME"},
                {id:4, main: "생성자 ID" , type: "text", selected: "CREATE_USER_ID"},
                {id:5, main: "이메일 " , type: "text", selected: "EMAIL_ID"},
                {id:6, main: "입사일" , type: "date", selected: "ENTER_DATE"},
                {id:7, main: "공장" , type: "text", selected: "FACTORY"},
                {id:8, main: "집전화" , type: "text", selected: "PHONE_HOME"},
                {id:9, main: "핸드폰" , type: "text", selected: "PHONE_MOBILE"},
                {id:10, main: "사무실연락처" , type: "text", selected: "PHONE_OFFICE"},
                {id:11, main: "기타연락처" , type: "text", selected: "PHONE_OTHER"},
                {id:12, main: "퇴직날짜" , type: "date", selected: "RETIRE_DATE"},
                {id:13, main: "두 번째 그룹 ID" , type: "text", selected: "SEC_GRP_ID"},
                {id:14, main: "성별 플래그" , type: "text", selected: "SEX_FLAG"},
                {id:15, main: "업데이트 시간" , type: "date", selected: "UPDATE_TIME"},
                {id:16, main: "업데이트 ID" , type: "text", selected: "UPDATE_USER_ID"},
            ],
            selectedUser:{},
        }
    },
    mounted(){
        this.$store.dispatch("usermanage/list", {})
    },
    methods:{
        valueTrans(T, ty){
            let value = T;
            if(!value || value === "-") return "-";
            if(ty == "date"){
                return value.slice(0, 4)+ "-" + value.slice(4, 6) + "-" + value.slice(6);
            } else {
                return value;
            }
        },
        logout(){
            this.$cookies.remove("x-access-token")
                return this.$router.push({
                name: "login"
            })
        },
        deletes(){
            iziToast.question({
                timeout: 20000,
                close: false,
                overlay: true,
                displayMode: 'once',
                id: 'question',
                zindex: 999,
                title: '삭제',
                message: '위 사용자를 삭제하시겠습니까?',
                position: 'center',
                buttons: [
                    ['<button><b>YES</b></button>', function (instance, toast) {
            
                        instance.hide({ transitionOut: 'fadeOut' }, toast, 'button');
            
                    }, true],
                    ['<button>NO</button>', function (instance, toast) {
            
                        instance.hide({ transitionOut: 'fadeOut' }, toast, 'button');
            
                    }],
                ],
                onClosing: function(instance, toast, closedBy){
                    console.info('Closing | closedBy: ' + closedBy);
                },
                onClosed: function(instance, toast, closedBy){
                    console.info('Closed | closedBy: ' + closedBy);
                }
            });

        },
    },
    computed:{
        filteredReports(){
            return this.reports.filter(
                el => el.USER_ID.includes(this.searchStr)
            )
        },
        ...mapState("usermanage", {
            reports: "list"
        })
    }
}
</script>
<style lang="scss" scoped>
.col-100{
    flex-basis: 100px;
    flex-grow: 0;
}
.col-200{
    flex-basis: 200px;
    flex-grow: 0;
}
.form-control form-control-sm rounded-0 col-5{
    display: inline-block;
}
.input-group-text{
    height: 31px;
}
.explain,.user{
    border: solid 1px gray;
    padding: 10px 25px 3px 25px;
    margin-bottom: 5px;
}
#use{
    border: solid 1px gray;
    height: 796px;
}
td{
    text-align: center;
    border-bottom: solid 1px black;
}
#howmany{
    text-align: center;
    padding: 15px 0px 0px 0px;
    color: gray;
    font-size: 12px;
}
#rows{
    margin: 10px 0px 10px 0px;
}
#replay{
    float: right;
}
.user{
    height: 110px;
}
.explain{
    height: 681px;
}
.col{
    height: 30px;
}
#btns{
    margin: 10px 13px 0px 10px;
}
#small{
    height: 40px;
    margin: 0px 2px 0px 2px;
}
#smalls{
    height: 40px;
    margin: 0px 0px 0px 0px;
}
.up{
    margin: 0.5rem;
}
#gam{
    width: 50%;
    background-color: white;
}
.up{
    margin: 0.8rem;
    margin-bottom: 1.2rem;
}
#log{
    border-radius: 14px;
    font-size: 11px;
    color: #fff;
    cursor: pointer;
    padding: 6px 10px 6px 11px;
    text-decoration: none;
    border: none;
    background-color: #ccd0d4;
    line-height: 16px;

    &:hover{
        background-color: #9b9a9a;
    }
}
.area{
    display: flex;
    padding: 6px 0px 0px 0px;
}
.pro{
    padding: 0px 10px 0px 15px;
    background-color: #f7f9fa;
    border: solid 1px #dae1e6;
    margin: 0px 0px 0px 10px;
}
.one{
    padding: 8px 0px 3px 13px;
}
.two{
    padding: 8px 0px 3px 0px;
}
#un{
    padding: 0px 7px 0px 0px;
    font-weight: 700;
}
.ic{
    padding: 4px 10px 0px 2px;
}
.info{
    padding: 0px 0px 0px 10px;
}
#jo{
    margin: 0px 5px 0px 0px;
}
.form-control{
    background-color: #fafafa;
}
</style>
