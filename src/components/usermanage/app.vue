<template scoped>
    <div class="container-fluid" id="all">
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
                        <span id="un">{{userInfo.userDesc}}님</span>
                        <button id="log" @click="logout()">로그아웃</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="wholee" id="cols">
            <div class="row" id="rows">
                <div class="col col-3" id="use">
                    <div class="ti">사용자</div>
                    <table class="table table-hover">
                        <tbody>
                            <tr class="else">
                                <td class="three">사용자 ID</td>
                                <td class="four">사용자명</td>
                            </tr>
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
                    <div class="explain">
                        <div class="tle">
                            사용자 정보
                        </div>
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
        //store: 어플리케이션에서 관리하는 데이터 저장소
    },
    methods:{
        valueTrans(T, ty){
            let value = T;
            if(!value || value === "") return "-";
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
            //vue router: 웹 페이지간의 이동 방법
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
        }),
        ...mapState("user", ["userInfo"])
        // ...mapState: Vuex에 선언한 state 속성을 뷰 컴포넌트에 더 쉽게 연결해 주는 헬퍼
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
.explain{
    // border: solid 1px gray;
    padding-top: 20px;
    margin-bottom: 5px;
    height: 820px;
}
#use{
    // border: solid 1px gray;
    padding-top: 20px;
    height: 820px;
    background-color: white;
}
td{
    text-align: center;
    border-top: solid 0px;
    border-bottom: solid 1px rgb(209, 209, 209);
}
#howmany{
    text-align: center;
    padding: 15px 0px 0px 0px;
    color: gray;
    font-size: 12px;
}
#rows{
    margin-left: auto;
    margin-right: auto;
    margin-top: 20px;
    max-width: 1500px;
    padding-left: 20px;
    padding-right: 5px;
}
#replay{
    float: right;
}    
.col{
    height: 33px;
    padding-left: 20px;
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
}
#gam{
    width: 50%;
    height: 41px;
    background-color: white;
}
.up{
    margin: 20px 20px 10px 20px;
    padding-bottom: 10px;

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
    border: solid 1px rgb(39, 33, 116);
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
    background-color: rgb(39, 33, 116);
}
.form-control{
    background-color: #ffffff;
}
h3{
    font-weight: bold;
}
#h2{
    margin: 0px;
}
input:focus {
    outline:2px solid rgb(39, 33, 116);
}
.ti{
    text-align: center;
    font-weight: bold;
    font-size: 18px;
    padding-bottom: 5px;
    border-bottom: solid 1px black;
    margin-bottom: 10px;
}
.tle{
    text-align: center;
    font-weight: bold;
    font-size: 18px;
    padding-bottom: 5px;
    border-bottom: 1px solid black;
    margin-bottom: 10px;
}
.three{
    padding: 3px;
    // border-right: solid 1px black;
}
.four{
    padding: 3px;
}
.else{
    height: 33px;
    &:hover{
        background-color: white;
    }
}
</style>
