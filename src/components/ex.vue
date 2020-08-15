<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">기숙사마스터</h3>          
            <input type="text" class="form-control ml-auto mr-2" id="qwer"
                placeholder="사용자 ID로 검색하세요"
                v-model="searchStr">      
            <button class="btn btn-primary">
                조회
            </button>
        </div>
        <div>
            <table id="report" class="table table-striped">
                <thead>
                    <tr class="table-Secondary">
                        <th scope="col"></th>
                        <th scope="col" @click="sort('CREATE_TIME')">
                            생성시간
                            <i v-if="sortKey == 'CREATE_TIME'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('CREATE_USER_ID')">
                            생성자 ID
                            <i v-if="sortKey == 'CREATE_USER_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('CUR_LOT_CNT')">
                            CUR_LOT_CNT
                            <i v-if="sortKey == 'CUR_LOT_CNT'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('공장')">
                            공장
                            <i v-if="sortKey == '공장'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                         
                        <th scope="col" @click="sort('LOC_CMF_1')">
                            LOC_CMF_1
                            <i v-if="sortKey == 'LOC_CMF_1'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                         <th scope="col" @click="sort('LOC_CMF_2')">
                            LOC_CMF_2
                            <i v-if="sortKey == 'LOC_CMF_2'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('LOC_CMF_3')">
                            LOC_CMF_3
                            <i v-if="sortKey == 'LOC_CMF_3'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('LOC_CMF_4')">
                           LOC_CMF_4
                            <i v-if="sortKey == 'LOC_CMF_4'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('LOC_CMF_5')">
                            LOC_CMF_5
                            <i v-if="sortKey == 'LOC_CMF_5'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('LOC_CMF_6')">
                            LOC_CMF_6
                            <i v-if="sortKey == 'LOC_CMF_6'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('LOC_CMF_6')">
                            LOC_CMF_7
                            <i v-if="sortKey == 'LOC_CMF_6'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('LOC_CMF_6')">
                            LOC_CMF_8
                            <i v-if="sortKey == 'LOC_CMF_6'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('LOC_CMF_6')">
                            LOC_CMF_9
                            <i v-if="sortKey == 'LOC_CMF_6'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('LOC_CMF_6')">
                            LOC_CMF_10
                            <i v-if="sortKey == 'LOC_CMF_6'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>      
                        <th scope="col" @click="sort('LOC_DESC')">
                            LOC_DESC
                            <i v-if="sortKey == 'LOC_DESC'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>              
                        <th scope="col" @click="sort('LOC_GRP')">
                            LOC_GRP
                            <i v-if="sortKey == 'LOC_GRP'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>       
                        <th scope="col" @click="sort('LOC_ID')">
                            LOC_ID
                            <i v-if="sortKey == 'LOC_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>     
                        <th scope="col" @click="sort('LOC_STS')">
                            LOC_STS
                            <i v-if="sortKey == 'LOC_STS'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>              
                        <th scope="col" @click="sort('UPDATE_TIME')">
                            업데이트 시간
                            <i v-if="sortKey == 'UPDATE_TIME'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>   
                        <th scope="col" @click="sort('UPDATE_USER_ID')">
                            업데이트자 ID
                            <i v-if="sortKey == 'UPDATE_USER_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                                                                                                                                                                                                                                                                                                                        
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(report, index) in filteredReports" :key="report.reportId">
                        <th scope="row" class="web">{{index + 1}}</th>
                        <td class="q">{{report.CREATE_TIME}}</td>
                        <td class="q">{{report.CREATE_USER_ID}}</td>
                        <td class="q">{{report.CUR_LOT_CNT}}</td>
                        <td class="q">{{report.FACTORY}}</td>
                        <td class="q">{{report.LOC_CMF_1}}</td>
                        <td class="q">{{report.LOC_CMF_2}}</td>
                        <td class="q">{{report.LOC_CMF_3}}</td>
                        <td class="q">{{report.LOC_CMF_4}}</td>
                        <td class="q">{{report.LOC_CMF_5}}</td>
                        <td class="q">{{report.LOC_CMF_6}}</td>
                        <td class="q">{{report.LOC_CMF_7}}</td>
                        <td class="q">{{report.LOC_CMF_8}}</td>
                        <td class="q">{{report.LOC_CMF_9}}</td>
                        <td class="q">{{report.LOC_CMF_10}}</td>
                        <td class="q">{{report.LOC_DESC}}</td>
                        <td class="q">{{report.LOC_GRP}}</td>
                        <td class="q">{{report.LOC_ID}}</td>
                        <td class="q">{{report.LOC_STS}}</td>
                        <td class="q">{{report.UPDATE_TIME}}</td>
                        <td class="q">{{report.UPDATE_USER_ID}}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
<script>
import { mapState } from 'vuex'
import axios from '../../js/axios';

export default {
    name: "dormitorymt",
    data(){
        return{ 
            searchStr: "",
            sortKey: 'CREATE_USER_ID',
            sortDirection: true,
            selectedUser:{},
        }
    },
    mounted(){
        this.$store.dispatch("master/list", {})
    },
    computed:{
        ...mapState("master", {
            reports: "list"
        }),
        filteredReports(){
            return this.reports.filter(   //{filter(-인자-)}호출문
                el => el.CREATE_USER_ID.includes(this.searchStr)
                //el => (return 생략) el.CREATE~
                //includes this.searchStr이 포함되어있을땐 true
                //아닐땐 false 판단
            ).sort((a, b)=>{
                if(this.sortDirection){
                    if(a[this.sortKey] < b[this.sortKey])
                        return -1;
                    else if(a[this.sortKey] == b[this.sortKey])
                        return 0;
                    else
                        return 1;
                        //a, b : 데이터 배열중 임의로 두 개 정함
                        //sort 정렬 함수 return -1일땐 a가 b보다 앞에 정렬
                        //return이 0일때 a와 b가 똑같이 정렬
                        //return이 1일때 b가 a보다 앞에 정렬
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
#qwer{
    height: 41px;
}
h3{
    font-weight: bold;
}
</style>