<template>
    <nav role="sidenav">
        <ul>
            <li>
                <div class="whole">
                    <a href="http://127.0.0.1:5500/dist/#/usermanage" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="far fa-address-card"></i>
                            </div>
                            <div class="flex-grow-1">
                                사용자 관리
                            </div>
                        </div>
                    </a>
                </div>
            </li>
            <li>
                <div class="whole">
                    <a href="http://127.0.0.1:5500/dist/#/webreport" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-th-list"></i>
                            </div>
                            <div class="flex-grow-1">
                                사용자 현황 리스트
                            </div>
                        </div>
                    </a>
                </div>
            </li>
            <li>
                <div class="whole">
                    <a href="http://127.0.0.1:5500/dist/#/dormitorymt" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-hotel"></i>
                            </div>
                            <div class="flex-grow-1">
                                기숙사마스터
                            </div>
                        </div>
                    </a>
                </div>
            </li>
             <li>
                <div class="whole">
                    <a href="http://127.0.0.1:5500/dist/#/dormitory" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-door-open"></i>
                            </div>
                            <div class="flex-grow-1">
                                기숙사 입주 현황 리스트
                            </div>
                        </div>
                    </a>
                </div>
            </li>
             <li>
                <div class="whole">
                    <a href="http://127.0.0.1:5500/dist/#/freechart" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-chart-bar"></i>
                            </div>
                            <div class="flex-grow-1">
                                무료버전 MS-CHART
                            </div>
                        </div>
                    </a>
                </div>
            </li>
             <li>
                <div class="whole">
                    <a href="http://127.0.0.1:5500/dist/#/dentist" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-tooth"></i>
                            </div>
                            <div class="flex-grow-1">
                                치과 치료 현황
                            </div>
                        </div>
                    </a>
                </div>
            </li>
            <li>
                <div class="whole" >
                    <a href="http://127.0.0.1:5500/dist/#/volunteer" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-people-carry"></i>
                            </div>
                            <div class="flex-grow-1">
                                자원봉사 현황
                            </div>
                        </div>
                    </a>
                </div>
            </li>
            <li>
                <div class="whole" >
                    <a href="http://127.0.0.1:5500/dist/#/shelter" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-book-reader"></i>
                            </div>
                            <div class="flex-grow-1">
                                쉼터 교육 이수 현황
                            </div>
                        </div>
                    </a>
                </div>
            </li>            
        </ul> 
    </nav>
</template>
<script src="https://kit.fontawesome.com/cd82cdc07c.js" crossorigin="anonymous"></script>
<script>
export default {
    name: "SideNav",
    methods:{

    }
}
</script>

<style lang="scss" scoped>
nav[role=sidenav]{
    width: 40px;
    position: fixed;
    left: 0; top: 0; bottom: 0;
    transition: width 0.3s ease;
    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
    background-color: ghostwhite;
    overflow-x: hidden;
    //내용이 넘칠때 내용이 잘림. 스크롤바가 나타나지 않음
    z-index: 100;
    //해당 엘리먼트의 z축 상의 위치를 나타내어 준다.
    &:hover{
        width: 200px;
    }
    ul{
        list-style: none;
        padding: 0;
        margin: 0;
    }
    li{
        width: 160px;
        word-break: keep-all;
        //줄이 넘어갈때 단어를 자르는 것
        padding: 15px 0;
        list-style: none;
        cursor: pointer;
    }
    li:hover{
        .whole{
            background-color: rgba(170, 169, 169, 0.1);
        }
    }
    .icon{
        width: 40px;
        flex-basis: 40px;
        text-align: center;
        font-size: 1.1rem;
        padding: 15px;
    }
}
a{
    color: black;
}
.usmg{
    padding: 10px;
}
.whole{
    display: flex;
}
.flex-grow-1{
    padding: 10px;
}
div{
    font-size: 14px;
}
</style>