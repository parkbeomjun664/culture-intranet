<template>
    <nav role="sidenav">
        <ul>
            <li>
                <div class="whole"
                    :class="{
                        active: $route.name == 'usermanage'
                        //route.name이 usermange인 것을 active
                    }">
                    <router-link :to="{ name: 'usermanage' }" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="far fa-address-card"></i>
                            </div>
                            <div class="flex-grow-1">
                                사용자 현황
                            </div>
                        </div>
                    </router-link>
                </div>
            </li>
            <li>
                <div class="whole"
                    :class="{
                        active: $route.name == 'dormitorymt'
                    }">
                    <router-link :to="{ name: 'dormitorymt' }" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-hotel"></i>
                            </div>
                            <div class="flex-grow-1">
                                기숙사 마스터
                            </div>
                        </div>
                    </router-link>
                </div>
            </li>
             <li>
                <div class="whole"
                    :class="{
                        active: $route.name == 'freechart'
                    }">                
                    <router-link :to="{ name: 'freechart' }" style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-chart-bar"></i>
                            </div>
                            <div class="flex-grow-1">
                                CHART
                            </div>
                        </div>
                    </router-link>
                </div>
            </li>           
             <!-- <li>
                <div class="whole"
                    :class="{
                        active: $route.name == 'freechart'
                    }">                
                    <a style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-school"></i>
                            </div>
                            <div class="flex-grow-1">
                                한국어 교육 수강 현황(예정)
                            </div>
                        </div>
                    </a>
                </div>
            </li>     
             <li>
                <div class="whole"
                    :class="{
                        active: $route.name == 'freechart'
                    }">                
                    <a style="text-decoration: none">
                        <div class="d-flex">
                            <div class="icon">
                                <i class="fas fa-people-carry"></i>
                            </div>
                            <div class="flex-grow-1">
                                자원봉사 현황 관리(예정)
                            </div>
                        </div>
                    </a>
                </div>
            </li>                        -->
        </ul> 
    </nav>
</template>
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
    background-color: white;
    overflow-x: hidden;
    //내용이 넘칠때 내용이 잘림. 스크롤바가 나타나지 않음
    z-index: 100;
    //해당 엘리먼트의 z축 상의 위치를 나타내어 준다.
    &:hover{
        width: 240px;
    }
    ul{
        list-style: none;
        padding: 0;
        margin: 0;
    }
    li{
        width: 240px;
        word-break: keep-all;
        //줄이 넘어갈때 단어를 자르는 것
        list-style: none;
        cursor: pointer;
        .whole{
            padding: 1rem 0;
            &.active{
                background-color: rgb(39, 33, 116);
                font-weight: bold;
                a{
                color: white;
                }
            }
            .icon{
                width: 40px;
                flex-basis: 40px;
                text-align: center;
                font-size: 1.1rem;

                i{
                    line-height: 24px;
                }
            }
        }
    }
    li:hover{
        background-color: rgb(39, 33, 116);
        a{
            color: white;
        }
    }
}
a{
    color: black;
}
</style>