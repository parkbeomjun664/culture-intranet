<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3>사용자 현황 리스트</h3> 
            <input type="text" class="form-control ml-auto mr-2 col-3"
                placeholder="사용자 ID로 검색하세요"
                v-model="searchStr"
                >      
            <button class="btn btn-primary">
                조회
            </button>
        </div>
        <div>
            <table id="report" class="table table-bordered">
                <thead>
                    <tr class="table-active">
                        <th scope="col"></th>
                        <th scope="col" @click="sort('idss')">
                            조직부서
                            <i v-if="sortKey == 'idss'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>
                        <th scope="col" @click="sort('explains')">
                            사용자 ID
                            <i v-if="sortKey == 'explains'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>
                        <th scope="col" @click="sort('passwords')">
                            사용자 명
                            <i v-if="sortKey == 'passwords'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>
                        <th scope="col" @click="sort('groups')">
                            암호
                            <i v-if="sortKey == 'groups'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>
                        <th scope="col" @click="sort('emails')">
                            암호변경권한
                            <i v-if="sortKey == 'emails'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>
                        <th scope="col" @click="sort('mans')">
                            사용자 권한그룹
                            <i v-if="sortKey == 'mans'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>  
                        <th scope="col" @click="sort('country')">
                            주소
                            <i v-if="sortKey == 'country'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>                          
                        <th scope="col" @click="sort('when')">
                            핸드폰 
                            <i v-if="sortKey == 'when'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>   
                        <th scope="col" @click="sort('numbers')">
                            집전화
                            <i v-if="sortKey == 'numbers'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>   
                        <th scope="col" @click="sort('passports')">
                            기타연락처
                            <i v-if="sortKey == 'passports'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>   
                        <th scope="col" @click="sort('births')">
                            입사일
                            <i v-if="sortKey == 'births'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>   
                        <th scope="col" @click="sort('eorg')">
                            퇴사일
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>
                        <th scope="col" @click="sort('eorg')">
                            이메일
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>  
                        <th scope="col" @click="sort('eorg')">
                            생일
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>  
                        <th scope="col" @click="sort('eorg')">
                            성별
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th> 
                        <th scope="col" @click="sort('eorg')">
                            생성자 ID
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>    
                        <th scope="col" @click="sort('eorg')">
                            생성시간
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        <th scope="col" @click="sort('eorg')">
                            업데이트 ID
                            <i v-if="sortKey == 'eorg'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                                }"></i>
                        </th>  
                        <th scope="col" @click="sort('eorg')">
                            업데이트 시간
                            <i v-if="sortKey == 'eorg'" class="fas"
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
                        <td class="q">{{report.idss}}</td>
                        <td class="q">{{report.explains}}</td>
                        <td class="q">{{report.passwords}}</td>
                        <td class="q">{{report.groups}}</td>
                        <td class="q">{{report.emails}}</td>
                        <td class="q">{{report.mans}}</td>
                        <td class="q">{{report.country}}</td>
                        <td class="q">{{report.when}}</td>
                        <td class="q">{{report.numbers}}</td>
                        <td class="q">{{report.passports}}</td>
                        <td class="q">{{report.births}}</td>
                        <td class="q">{{report.eorg}}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
<script>
import { mapState } from 'vuex';

export default {
    name: "webreport",
    data(){
        return{ 
            searchStr: "",
            sortKey: 'idss',
            sortDirection: true,
            reports: [
                {
                reportId: 1,
                idss: "1001",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-11",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "Y"
            },{
                reportId: 2,
                idss: "1002",
                explains: "X",
                passwords: "123512",
                groups: "qwerw",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-12",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "N"
            },{
                reportId: 3,
                idss: "1003",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-13",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "Y"
            },{
                reportId: 4,
                idss: "1004",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-14",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "Y"
            },{
                reportId: 6,
                idss: "1006",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-18",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "N"
            },{
                reportId: 7,
                idss: "1007",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-23",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "N"
            },{
                reportId: 8,
                idss: "1008",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-02",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "N"
            },{
                reportId: 9,
                idss: "1009",
                explains: "X",
                passwords: "123512",
                groups: "qwer",
                emails: "herobeomjun@gmail.com",
                mans: "남",
                country : "KOREA",
                when : "20202-12-02",
                numbers: "010-1234-1234",
                passports: "37283",
                births: "2010-12-12",
                eorg: "N"
            },
            ]
        }
    },
    mounted(){
        this.$store.dispatch("webreport/list");
    },
    computed:{
        filteredReports(){
            return this.reports.filter(
                el => el.idss.includes(this.searchStr)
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
th{
    font-size: 13px;
}
</style>

