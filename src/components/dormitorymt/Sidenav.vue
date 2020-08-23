<template>
    <div class="form" :class="{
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
    </div>
</template>
<script>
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
    methods: {
        foo(room){
            console.log('Room: ', room)
            this.selectedRoom = room
        }
    }
}
</script>
<style lang="scss" scoped>
.form{
    width: 40%;
    position: fixed;
    right: 0; top: 0; bottom: 0;
    transition: transform 0.3s ease;
    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
    background-color: white;
    z-index: 100;
    transform: translateX(100%);
}
.show{
    transform: translateX(0);
}
.qw{
    margin: 25px;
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
</style>