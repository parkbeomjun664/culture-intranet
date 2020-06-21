<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">사용자 관리</h3>
            <input type="text" class="form-control ml-auto mr-2" id="gam"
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
                        <span id="un">~님</span>
                        <button id="log" @click="logout()">로그아웃</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="wholee" id="cols">
            <div class="row" id="rows">
                <div class="col col-2" id="use">
                    <table class="name">
                        <tr v-for="report in filteredReports" :key="report.reportId">
                            <td class="one">{{report.id}}</td>
                            <td class="two">{{report.name}}</td>
                        </tr>
                    </table>
                    <div id="howmany">
                        {{reports.length}}명의 사용자가 있습니다.
                    </div>
                </div>
                <div class="col">
                    <div class="user">
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                조직부서 
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.name">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                사용자 ID
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.id">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                사용자명 
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.name">
                            </div>
                        </div>
                    </div>

                    <div class="explain">
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                암호
                            </div>
                            <div class="col">
                                <input type="password"
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                         <div class="row my-2">
                            <div class="col col-3 pr-0">
                                암호변경권한
                            </div>
                            <div class="col">
                                <input type="text" 
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.group">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                사용자 권한그룹
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly" id="enday"
                                    :value="selectedUser.enterday">
                            </div>
                        </div>
                         <div class="row my-2">
                            <div class="col col-3 pr-0">
                                주소
                            </div>
                            <div class="col">
                                <input type="text"
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.country">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                핸드폰
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.registered">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                집전화
                            </div>
                            <div class="col">
                                <input type="text"
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.phonenb"
                                   >
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                기타연락처
                            </div>
                            <div class="col">
                                <input type="text" 
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.passport"
                                    >
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                입사일
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly"
                                    :value="selectedUser.birth">
                            </div>
                        </div>
                       <div class="row my-2">
                            <div class="col col-3 pr-0">
                                퇴사일 
                            </div>
                            <div class="col-5">
                               <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1">
                                    <label class="form-check-label" for="inlineCheckbox1">입주</label>
                                    </div>
                                </div>                          
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                이메일
                            </div>
                            <div class="col a">
                                <div class="input-group mb-3">
                                    <input type="text" class="form-control form-control-sm rounded-0 col-6 floa-left" readonly="readonly" :value="selectedUser.frontemail">
                                    <div class="input-group-prepend">
                                        <span class="input-group-text" id="basic-addon1">@</span>
                                    </div>
                                    <input type="text" class="form-control form-control-sm rounded-0 col-6" aria-label="Username" aria-describedby="basic-addon1" readonly="readonly" :value="selectedUser.behindemail">
                                </div>
                            </div>                            
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                생일
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly" id="enday"
                                    :value="selectedUser.enterday">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0" >
                                성별
                            </div>
                                <div class="col-5">
                                    <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" disabled>
                                    <label class="form-check-label" for="inlineRadio3">남성</label>
                                    </div>
                                </div>
                            <div>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" name="exampleRadios" id="exampleRadios1" value="option1" checked>
                                    <label class="form-check-label" for="exampleRadios1">
                                        여성
                                    </label>
                                </div>
                            </div>                           
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                생성자 ID
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly" id="enday"
                                    :value="selectedUser.enterday">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                생성시간
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly" id="enday"
                                    :value="selectedUser.enterday">
                            </div>
                        </div> 
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                업데이트 ID
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly" id="enday"
                                    :value="selectedUser.enterday">
                            </div>
                        </div> 
                        <div class="row my-2">
                            <div class="col col-3 pr-0">
                                업데이트 시간
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0" readonly="readonly" id="enday"
                                    :value="selectedUser.enterday">
                            </div>
                        </div>                                                                      
                    </div>
                </div>
            </div>
        </div>
            <div class="d-flex flex-row-reverse bd-highlight" id="btns">
                <button class="btn btn-primary btn-sm col-2" id="smalls">Exel</button>
                <button class="btn btn-primary btn-sm col-2" id="small" @click="newps()">등록</button>
                <button class="btn btn-primary btn-sm col-2" id="small" @click="user()">수정</button>
                <button class="btn btn-primary btn-sm col-2" id="small" @click="deletes()">삭제</button>
            </div>
    </div>
    
</template>
<script>
import iziToast from 'izitoast';
import axios from '../../js/axios';

export default {
    name: "Usermanage",
    data(){
        return {
            searchStr: "",
            reports: [{
                id: "1001",
                name: "박범준1"
            },{
                id: "1002",
                name: "박범준2"
            },{
                id: "1003",
                name: "박범준3"
            },{
                id: "1004",
                name: "박범준4"
            },{
                id: "1005",
                name: "박범준5"
            },{
                id: "1006",
                name: "박범준6"
            },{
                id: "1007",
                name: "박범준7"
            },
            ],
            selectedUser:{ 
                id: 1001,
                name: "박범준1",
                description: "누구누구",
                group: "해양",
                password: "parkbeomjun",
                frontemail: "herobeomjun",
                behindemail: "google.com",
                country: "South Korea",
                registered: "2020-05-30",
                phonenb: "010-2846-6470",
                passport: "12341234",
                birth: "2020-05-30",
                enterday: "2020-12-12"
            },

        }
    },
    mounted(){
        this.$store.dispatch("usermanage/list")
    },
    methods:{
        logout(){
            
            return this.$router.push({
                name: "login"
            })
        },
        newps(){
            return this.$router.push({
                name: "enrollment"
            })
        },

        user(){
            return this.$router.push({
                name: "modify"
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
                el => el.id.includes(this.searchStr)
            )
        }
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
    margin: 5px;
}
#cols{
    border: solid 1px gray;
    padding: 0px 0px 0px 0px;
    margin: 5px;
}
#use{
    border: solid 1px gray;
    margin: 5px 0px 5px 25px;
    height: 796px;
}
td{
    text-align: center;
    border-bottom: solid 1px gray;
    width: 150px;
}
#howmany{
    text-align: center;
    padding: 30px 0px 0px 0px;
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
    height: 150px;
}
.explain{
    height: 640px;
}
.col{
    height: 30px;
}
#btns{
    margin: 10px;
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
}
.area{
    display: flex;
}
.pro{
    padding: 0px 20px 0px 30px;
}
.info{
    padding: 0px 0px 0px 10px;
}
.one{
    padding: 5px 20px 5px 20px;
}
.two{
    padding: 5px 20px 5px 0px;
}
#un{
    padding: 0px 10px 0px 0px;
}
i{
    height: 20px;
    width: 20px;
}
</style>