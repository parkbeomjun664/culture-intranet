<template scoped>
    <div class="container-fluid" id="all">
        <div class="up d-flex">
            <h3 id="h2">사용자 현황</h3>
            <button class="btn btn-primary ml-auto" id="jo">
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
                <div class="col-4" id="use">
                    <div class="ti">사용자</div>
                        <input type="text" id="gam" class="form-control"
                            placeholder="사용자 ID로 검색하세요."
                            v-model="searchStr" @keyup.enter="code">                    
                    <div class="oq">
                        <table class="table table-hover">
                            <thead>
                                <tr class="te">
                                    <th class="three">사용자 ID</th>
                                    <th class="four">사용자명</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="report in filteredReports" :key="report.reportId"
                                    @click="selectedUser = report" class="user">
                                    <td class="one">{{report.USER_ID}}</td>
                                    <td class="two">{{report.USER_DESC}}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div id="howmany">
                        {{reports.length}}명의 사용자가 있습니다.
                    </div>
                </div>
                <div class="col">
                    <div class="explain">
                        <div class="tle">
                            사용자 정보
                        </div>
                        <div class="row my-2" v-for="todo in todos" :key="todo.id">
                            <div class="col col-4 pr-0">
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
import { mapActions, mapState } from 'vuex'

export default {
    name: "Usermanage",
    data(){
        return {
            searchStr: "",
            todos:[ 
                {id:1, main: "조직부서" , type: "text", selected: "FACTORY"},
                {id:2, main: "사용자 ID" , type: "text", selected: "USER_ID"},
                {id:3, main: "사용자명" , type: "text", selected: "USER_DESC"},
                {id:4, main: "암호변경권한 " , type: "text", selected: "CHG_PASS_FLAG"},
                {id:5, main: "국적" , type: "text", selected: "USER_GRP_1"},
                {id:6, main: "비자" , type: "text", selected: "USER_GRP_2"},
                {id:7, main: "여권번호" , type: "text", selected: "USER_CMF_1"},
                {id:8, main: "임시정의 필드2" , type: "text", selected: "USER_CMF_2"},
                {id:9, main: "사용자 권한그룹" , type: "text", selected: "SEC_GRP_ID"},
                {id:10, main: "주소" , type: "text", selected: "PHONE_OFFICE"},
                {id:11, main: "핸드폰" , type: "text", selected: "PHONE_MOBILE"},
                {id:12, main: "집전화" , type: "text", selected: "PHONE_HOME"},
                {id:13, main: "기타연락처" , type: "text", selected: "PHONE_OTHER"},
                {id:14, main: "등록일" , type: "date", selected: "SEX_FLAG"},
                {id:15, main: "퇴사일" , type: "date", selected: "ENTER_DATE"},
                {id:16, main: "이메일" , type: "text", selected: "EMAIL_ID"},
                {id:17, main: "생일" , type: "text", selected: "BIRTHDAY"},
                {id:18, main: "성별" , type: "text", selected: "SEX_FLAG"},
            ],
            selectedUser:{},
        }
    },
    mounted(){
        this.$store.dispatch("usermanage/list", {})
        //store: 어플리케이션에서 관리하는 데이터 저장소
        // actions 를 호출할 때는 아래와 같이 dispatch() 를 이용한다. 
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
        code(e){
            if(e.code == "Enter"){
                let tr = document.querySelector("tr.user")
                if(tr != null){
                    tr.click()
                }
            }
        }, 
    },
    computed:{
        filteredReports(){
            return this.reports.filter(
                el => el.USER_ID.includes(this.searchStr)
            )
        },
        //filter 함수: 조건에 일치하는 것만 추출해 배열을 새로 생성하는 기능
        //ㄴ 인자에는 현재 순환하는 배열의 값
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

#howmany{
    text-align: center;
    padding: 15px 0px 0px 0px;
    color: gray;
    font-size: 12px;
}
#rows{
    margin-top: 15px;
    padding-left: 20px;
    padding-right: 20px;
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
    height: 41px;
    background-color: white;
    margin-top: 15px;
    margin-bottom: 10px;
    border: 1px solid black;
    border-radius: 0px;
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
    border: solid 1px #c9c9c9;
    margin: 0px 0px 0px 10px;
}
.one{
    padding: 8px 0px 3px 13px;
    text-align: center;
    border-top: solid 0px;
    border-bottom: solid 1px rgb(209, 209, 209);
}
.two{
    padding: 8px 0px 3px 0px;
    text-align: center;
    border-top: solid 0px;
    border-bottom: solid 1px rgb(209, 209, 209);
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
    background-color: #f9f9f9;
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
    padding-bottom: 10px;
    border-bottom: solid 2px black;
}
.tle{
    text-align: center;
    font-weight: bold;
    font-size: 18px;
    padding-bottom: 5px;
    border-bottom: 2px solid black;
    margin-bottom: 15px;
    padding-bottom: 10px;
}
.three{
    border-bottom: solid 1px black;
    border-top: solid 1px white;
}
.four{
    border-bottom: solid 1px black;
    border-top: solid 1px white;
}
.else{
    height: 33px;
    &:hover{
        background-color: white;
    }
}
.oq{
    max-height: 70vh; 
    overflow-y: auto;
    border: 1px solid white;
}
.te{
    text-align: center;
}
td{
    cursor: pointer;
}
::-webkit-scrollbar {
   width: 10px;
}
::-webkit-scrollbar-track {
  background: #f1f1f1; 
}
::-webkit-scrollbar-thumb {
  background: #888; 
  border-radius: 4.5px;
}
::-webkit-scrollbar-thumb:hover {
  background: #555; 
}
</style>
