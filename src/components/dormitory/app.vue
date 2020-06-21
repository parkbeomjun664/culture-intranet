<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">기숙사 입주 현황</h3>          
            <input type="text" class="form-control ml-auto mr-2"
                placeholder="사용자 ID로 검색하세요"
                v-model="searchStr">      
            <button class="btn btn-primary">
                조회
            </button>
        </div>
        <div>
            <table id="report" class="table table-bordered">
                <thead>
                    <tr class="table-active">
                        <th scope="col"></th>
                        <th scope="col" @click="sort('edate')">
                            조직부서
                            <i v-if="sortKey == 'edate'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('countrys')">
                            입주자 ID
                            <i v-if="sortKey == 'countrys'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('ids')">
                            숙소코드
                            <i v-if="sortKey == 'ids'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('name')">
                            숙소코드
                            <i v-if="sortKey == 'name'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                         
                        <th scope="col" @click="sort('ho')">
                            최종 입출입 이력 SEQ
                            <i v-if="sortKey == 'ho'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                         <th scope="col" @click="sort('explain')">
                            여권번호
                            <i v-if="sortKey == 'explain'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('song')">
                            처리프로세스
                            <i v-if="sortKey == 'song'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('people')">
                            납부비용
                            <i v-if="sortKey == 'people'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('get')">
                            임시 비용
                            <i v-if="sortKey == 'get'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('passport')">
                            입주처리 담당자 ID
                            <i v-if="sortKey == 'passport'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('passport')">
                            생성시간
                            <i v-if="sortKey == 'passport'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('passport')">
                            입주 현황
                            <i v-if="sortKey == 'passport'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>     
                        <th scope="col" @click="sort('passport')">
                            작업자코드
                            <i v-if="sortKey == 'passport'" class="fas"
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
                        <td class="q">{{report.edate}}</td>
                        <td class="q">{{report.countrys}}</td>
                        <td class="q">{{report.ids}}</td>
                        <td class="q">{{report.name}}</td>
                        <td class="q">{{report.ho}}</td>
                        <td class="q">{{report.explain}}</td>
                        <td class="q">{{report.song}}</td>
                        <td class="q">{{report.people}}</td>
                        <td class="q">{{report.get}}</td>
                        <td class="q">{{report.passport}}</td>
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
            searchStr: "",
            sortKey: 'idss',
            sortDirection: true,
            searchStr: "",
            reports: [{
                reportId: 1,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "asdddd",
                name: "나나나",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 2,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "asaddddss",
                name: "다다다",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 3,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "asdfqw",
                name: "가가가",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 4,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "asdwe",
                name: "라라라",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 5,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "asdfqzxc",
                name: "마마마",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 6,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "asddqwe",
                name: "나나나",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 7,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "qwer",
                name: "나나나",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 8,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "vvfea",
                name: "나나나",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },{
                reportId: 9,
                edate: "2020-10-12",
                countrys: "KOREA",
                ids: "vqqvd",
                name: "나나나",
                ho: "1-1",
                explain: "X",
                song : "남",
                people : "12",
                get: "2020-12-12",
                passport: "123412"
            },]
        }
    },
    computed:{
        filteredReports(){
            return this.reports.filter(
                el => el.ids.includes(this.searchStr)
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
        }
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
.up{
    margin: 0.8rem;
    margin-bottom: 1.2rem;
}
.form-control{
    width: 50%;
}
</style>