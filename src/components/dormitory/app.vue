
<template>
    <div class="container-fluid">
        <div class="up">
            <h3 id="h2">기숙사 입주 현황
                <input type="button" class="btn btn-primary col-1"
                value="조회" id="replay" onClick="history.go(0)">
            </h3>
        </div>
    <div>
        <table id="report" class="table table-bordered">
            <thead>
                <tr class="table-active">
                    <th scope="col"></th>
                    <th scope="col">입주 일자</th>
                    <th scope="col">국적</th>
                    <th scope="col">ID</th>
                    <th scope="col">이름</th>
                    <th scope="col">호실</th>
                    <th scope="col">호실 설명</th>
                    <th scope="col">성별</th>
                    <th scope="col">최대 정원 수</th>
                    <th scope="col">퇴실 예정일</th>                    
                    <th scope="col">여권 번호</th>
                    <th scope="col">입주 비용 납부</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="row" class="web" >1</th>
                    <td class="q" :value="usersifm.id">2020 01 01</td>
                    <td>KOREA</td>
                    <td>sks</td>
                    <td>나나</td>
                    <td>5-1</td>
                    <td>ㅂㅂ</td>
                    <td>남</td>
                    <td>12</td>
                    <td>2020-05-1</td>
                    <td>2356</td>
                    <td>Y</td>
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
                    <td>12</td>
                    <td>2020-05-1</td>
                    <td>2356</td>
                    <td>Y</td>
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
                    <td>12</td>
                    <td>2020-05-1</td>
                    <td>2356</td>
                    <td>Y</td>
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
                    <td>12</td>
                    <td>2020-05-1</td>
                    <td>2356</td>
                    <td>Y</td>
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
                    <td>12</td>
                    <td>2020-05-1</td>
                    <td>2356</td>
                    <td>Y</td>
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
                    <td>12</td>
                    <td>2020-05-1</td>
                    <td>2356</td>
                    <td>Y</td>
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
            {passportnumber : "125432"},
            {birth : "2020-01-21"},
            {shelter : "2020-01-10"},
            {day : "2020-01-03"},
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
