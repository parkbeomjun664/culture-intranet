<template>
    <div class="container-fluid">
        <div>
            <h2>사용자 관리</h2>
        </div>
        <div class="wholee" id="cols">
            <div class="row" id="rows">
                <div class="col col-200 pr-0" id="use">
                    <table class="name">
                        <tr v-for="user in users" :key="user.id">
                            <td>{{user.id}}</td>
                            <td>{{user.name}}</td>
                        </tr>
                    </table>
                    <div id="howmany">
                        {{users.length}}명의 사용자가 있습니다.
                    </div>
                </div>
                
                <div class="col">
                    <div class="user">
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                사용자 ID
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.id">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                설명 
                            </div>
                            <div class="col">
                                <input type="text" readonly="readonly"
                                class="form-control form-control-sm rounded-0" :value="selectedUser.description">
                            </div>
                        </div>
                    </div>

                    <div class="explain">
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                비밀번호
                            </div>
                            <div class="col">
                                <input type="password"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                         <div class="row my-2">
                            <div class="col col-100 pr-0">
                                그룹
                            </div>
                            <div class="col">
                                <input type="text"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                이메일
                            </div>
                            <div class="col a">
                                <div class="input-group mb-3">
                                    <input type="text" class="form-control form-control-sm rounded-0 col-6 floa-left">
                                    <div class="input-group-prepend">
                                        <span class="input-group-text" id="basic-addon1">@</span>
                                    </div>
                                    <input type="text" class="form-control form-control-sm rounded-0 col-6" aria-label="Username" aria-describedby="basic-addon1">
                                </div>
                            </div>
                        </div>
                           <div class="row my-2">
                            <div class="col col-100 pr-0">
                                성별
                            </div>
                                <div class="col-5">
                                    <div class="form-check">
                                    <input class="form-check-input" type="radio" name="exampleRadios" id="exampleRadios1" value="option1" checked>
                                    <label class="form-check-label" for="exampleRadios1">
                                        남성
                                    </label>
                                </div>
                                </div>
                                <div>
                                    <div class="form-check">
                                    <input class="form-check-input" type="radio" name="exampleRadios" id="exampleRadios2" value="option2">
                                    <label class="form-check-label" for="exampleRadios2">
                                        여성
                                    </label>
                                    </div>
                                </div>                           
                            </div>
                         <div class="row my-2">
                            <div class="col col-100 pr-0">
                                국적
                            </div>
                            <div class="col">
                                <input type="text"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                등록 일자
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                핸드폰 번호
                            </div>
                            <div class="col">
                                <input type="text"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password"
                                   >
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                여권 번호
                            </div>
                            <div class="col">
                                <input type="text"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                        <div class="row my-2">
                            <div class="col col-100 pr-0">
                                생년 월 일
                            </div>
                            <div class="col">
                                <input type="date"
                                    class="form-control form-control-sm rounded-0"
                                    :value="selectedUser.password">
                            </div>
                        </div>
                       <div class="row my-2">
                            <div class="col col-100 pr-0">
                                쉼터 입주 
                            </div>
                                <div class="col-5">
                                    <div class="form-check">
                                        <input class="form-check-input position-static" type="checkbox" id="blankCheckbox" value="option1" aria-label="...">
                                        입주
                                    </div>
                                </div>                          
                            </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: "Usermanage",
    data(){
        return {
            users: [{
                id: 1001,
                name: "박범준1"
            },{
                id: 1002,
                name: "박범준2"
            },{
                id: 1003,
                name: "박범준3"
            },{
                id: 1004,
                name: "박범준4"
            },{
                id: 1005,
                name: "박범준5"
            },{
                id: 1006,
                name: "박범준6"
            },{
                id: 1007,
                name: "박범준7"
            },
            ],
            selectedUser:{
                id: 1003,
                name: "박범준2",
                description: "설명"
            },
            return(){
                onlyNumber: '';
            }
        }
    },
    methods:{

    },
    watch:{
        onlyNumber(){
            return this.onlyNumber = this.onlyNumber.replace(/[^0-9]/g, '');
        }
    }
}
</script>
<style lang="scss">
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
    padding: 30px;
    margin: 10px;
}
#cols{
    border: solid 1px gray;
    padding: 0px 0px 0px 0px;
    margin: 10px;
}
#use{
    border: solid 1px gray;
    margin: 10px 0px 10px 25px;
}
td{
    text-align: center;
    padding: 20px;
    border-bottom: solid 1px gray;
}
#howmany{
    text-align: center;
    padding: 30px 0px 0px 0px;
    color: gray;
    font-size: 12px;
}
#rows{
    margin: 20px 10px 20px 10px;
}
</style>