<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">자원봉사 현황</h3>          
            <input type="text" class="form-control ml-auto mr-2" id="p"
                placeholder="사용자 코드로 검색하세요"
                v-model="searchStr"
                >      
            <button class="btn btn-primary">
                조회
            </button>
        </div>
        <div>
            <table id="report" class="table table-striped">
                <thead>
                    <tr class="table-Secondary">
                        <th scope="col"></th>
                        <th scope="col" @click="sort('code')">
                            자원봉사자 코드
                            <i v-if="sortKey == 'code'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                           
                        <th scope="col" @click="sort('name')">
                            이름
                            <i v-if="sortKey == 'name'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('school')">
                            학교
                            <i v-if="sortKey == 'school'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                            
                        <th scope="col" @click="sort('grade')">
                            학년
                            <i v-if="sortKey == 'grade'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>             
                        <th scope="col" @click="sort('volunteer')">
                            봉사 일시
                            <i v-if="sortKey == 'volunteer'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                             
                        <th scope="col" @click="sort('start')">
                            시작 시간
                            <i v-if="sortKey == 'start'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>  
                        <th scope="col" @click="sort('end')">
                            완료 시간
                            <i v-if="sortKey == 'end'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>  
                        <th scope="col" @click="sort('what')">
                            봉사 업수
                            <i v-if="sortKey == 'what'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>
                        <th scope="col" @click="sort('is')">
                            확인
                            <i v-if="sortKey == 'is'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('else')">
                            기타
                            <i v-if="sortKey == 'else'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                                 
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="report in filteredReports" :key="report.reportId">
                        <th scope="row" class="web">{{report.reportId}}</th>
                        <td class="q">{{report.code}}</td>
                        <td class="q">{{report.name}}</td>
                        <td class="q">{{report.school}}</td>
                        <td class="q">{{report.grade}}</td>
                        <td class="q">{{report.volunteer}}</td>
                        <td class="q">{{report.start}}</td>
                        <td class="q">{{report.end}}</td>
                        <td class="q">{{report.what}}</td>
                        <td class="q">{{report.is}}</td>
                        <td class="q">{{report.else}}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
<script>
import { mapState } from 'vuex';

export default {
    name: "volunteer",
    data(){
        return{ 
            searchStr: "",
            sortKey: 'idss',
            sortDirection: true,
            searchStr: "",
            reports: [{
                reportId: 1,
                code: "10001",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },{
                reportId: 2,
                code: "10002",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },{
                reportId: 3,
                code: "10003",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },{
                reportId: 4,
                code: "10004",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },{
                reportId: 5,
                code: "10005",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },{
                reportId: 6,
                code: "10006",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },{
                reportId: 7,
                code: "10007",
                name: "나나나",
                school: "해양중",
                grade: "3",
                volunteer: "2020-06-01",
                start: "10:00",
                end : "16:00",
                what : "급식 도우미",
                is: "Y",
                else: "X"
            },]
        }
    },
    mounted(){
        this.$store.dispatch("webreport/list");
    },
    computed:{
        filteredReports(){
            return this.reports.filter(
                el => el.code.includes(this.searchStr)
            ).sort((a, b)=>{
                if(this.sortDirection){
                    if(a[this.sortKey] < b[this.sortKey])
                        return -1;
                    else if(a[this.sortKey] == b[this.sortKey])
                        return 0;
                    else
                        return 1;
                } else{
                    if(a[this.sortKey] < b[this.sortKey])
                        return 1;
                    else if(a[this.sortKey] == b[this.sortKey])
                        return 0;
                    else
                        return -1;
                }
            })
        },
        // ...mapState("webreport", {
        //     reports: "list"
        // })
    },
    methods:{
        sort(key){
            if(this.sortKey == key){
                this.sortDirection = !this.sortDirection;
            } else{
                this.sortKey = key;
                this.sortDirection = true;
            }
        }
    }
}
</script>
<style lang="scss" scoped>
th{
    text-align: center;
}
.q{
    text-align: center;
}
.form-control{
    width: 50%;
}
.up{
    margin: 0.8rem;
    margin-bottom: 1.2rem;
}
td{
    font-size: 15px;
}
h3{
    font-weight: bold;
}
#p{
    height: 41px;
}
</style>

