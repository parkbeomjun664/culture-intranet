<template>
    <div class="form scrollbar" :class="{
        'show': isClicked
    }">
        <div class="qw">
            <div class="dataType">
                {{selectedRoom.LOC_ID}}호 데이터
            </div>
            <div v-for="todo in todos" :key="todo.id">
                <div class="dataTitle col-6">
                    {{todo.main}}
                </div>
                <div class="data col">
                    {{selectedRoom[todo.selected]}}
                </div>
            </div>
        </div>
        <div class="qw">
            <div class="dataType">
               숙소 현 입주자 현황
            </div>
            <div class="people"  @wheel="move">
                <table class="table table-striped">
                    <thead class="title">
                        <th scope="col">회원번호</th>
                        <th scope="col">사용자명</th>
                        <th scope="col">입소 납부비용</th>
                        <th scope="col">입소일자</th>
                        <th scope="col">퇴소일자</th>
                        <th scope="col">생성작업자</th>
                        <th scope="col">생성시간</th>
                    </thead>
                    <tbody>
                        <tr v-for="user in filteredUser" :key="user.LOT_ID">
                            <th>{{user.LOT_ID}}</th>
                            <th>{{userNameMap[user.LOT_ID]}}</th>
                            <th>{{user.QTY_1}}원</th>
                            <th>{{user.LOC_CMF_1}}</th>
                            <th>{{user.LOC_CMF_2}}</th>
                            <th>{{user.LOT_IN_USER_ID}}</th>
                            <th>{{user.LOT_IN_TIME}}</th>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>
<script>
import { mapState } from 'vuex'
import axios from '../../js/axios';

export default {
    name: 'Sidenav',
    props: ["isClicked"],
    data(){
        return{
            selectedRoom: {},
            todos:[
                {id:1, main: "조직부서" , selected: "FACTORY"},
                {id:2, main: "숙소코드" , selected: "LOC_ID"},
                {id:3, main: "숙소명" , selected: "LOC_DESC"},
                {id:4, main: "숙소그룹" , selected: "LOC_GRP"},
                {id:5, main: "숙소상태" , selected: "LOC_STS"},
                {id:6, main: "입주인원" , selected: "CUR_LOT_CNT"},
                {id:7, main: "숙소정원" , selected: "LOC_CMF_1"},
                {id:8, main: "생성작업자" , selected: "CREATE_USER_ID"},
                {id:9, main: "생성시간" , selected: "CREATE_TIME"},
            ],
        }
    },
    computed:{
        ...mapState("status", {
            locStatusList: "list"
        }),
        ...mapState("usermanage", {
            userList: "list"
        }),
        filteredUser(){
            return this.locStatusList.filter(
                el => el.LOC_ID.includes(this.selectedRoom.LOC_ID)
            )
        },
        userNameMap(){
            let result = {};
            for(let user of this.userList){
                result[user.USER_ID] = user.USER_DESC
            }
            return result;
        }
    },
    mounted(){
        this.$store.dispatch("status/list", {})
    },
    methods: {
        foo(room){
            console.log('Room: ', room)
            this.selectedRoom = room
        },
        move(event){
            event.stopPropagation()
            event.preventDefault()
            console.log(event.currentTarget)
            event.currentTarget.scrollBy({
                top: 0,
                left: event.deltaY,
                behavior: 'smooth'
            })
        }
    },
}
</script>
<style lang="scss" scoped>
.form{
    width: 50%;
    position: fixed;
    right: 0; top: 0; bottom: 0;
    transition: transform 0.3s ease;
    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
    background-color: white;
    z-index: 100;
    transform: translateX(100%);
    overflow-y: auto;
}
.show{
    transform: translateX(0);
}
.qw{
    margin: 25px;
    margin-top: 35px;
}
.dataType{
    border-bottom: solid 2px black;
    text-align: center;
    padding-bottom: 5px;
    margin-bottom: 15px;
    font-weight: bold;
    font-size: 20px;
}
.dataTitle{
    float: left;
}

.dataTitle,.data{
    border-bottom: solid 1px rgb(209, 209, 209);
    padding: 0.5em;
}
table th{
    border-top: 0;
    font-weight: normal;
    text-align: center;
}

.people{
    overflow-x: auto;
}

</style>