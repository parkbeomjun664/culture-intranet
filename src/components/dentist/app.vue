
<template>
    <div class="container-fluid">
        <div class="up">
            <h3 id="h2">치과 치료 현황
                <input type="button" class="btn btn-primary col-1"
                value="조회" id="replay" onClick="history.go(0)">
            </h3>
        </div>
    <div>
        <table id="report" class="table table-bordered">
            <thead>
                <tr class="table-active">
                    <th scope="col"></th>
                    <th scope="col">사용자 ID</th>
                    <th scope="col">사용자명</th>
                    <th scope="col">치료일</th>
                    <th scope="col">진료코드</th>
                    <th scope="col">진료내용</th>
                    <th scope="col">진료예정일</th>
                    <th scope="col">참조</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="row" class="web" >1</th>
                    <td class="q"></td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                </tr>
                <tr>
                    <th scope="row" class="web" >2</th>
                    <td>2020 01 01</td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                </tr>
                <tr>
                    <th scope="row" class="web" >3</th>
                    <td>2020 01 01</td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                </tr>
                <tr>
                    <th scope="row" class="web" >4</th>
                    <td>2020 01 01</td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                </tr>
                <tr>
                    <th scope="row" class="web" >5</th>
                    <td>2020 01 01</td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                </tr>
                <tr>
                    <th scope="row" class="web" >6</th>
                    <td>2020 01 01</td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                </tr>
            </tbody>
        </table>
    </div>
    </div>
</template>
<script>
export default {
    name: "dormitory",
    data(){
        return{ 
        usersifm:[
            {id : "qwer"},
            {explain : "qqq"},
            {password : "sks"},
            {group : "해양"},
            {email : "herobeomjun@gmail.com"},
            {morw : "남"},
            {counrty : "South Korea"},
            {enter : "2020-01-01"},
            {number : "010-1234-1234"},
            ]
        }
    },
    methods:{

    }
}
</script>
<style lang="scss">
th{
    text-align: center;
}
</style>
