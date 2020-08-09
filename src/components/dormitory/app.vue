<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">기숙사 입주</h3>          
            <input type="text" class="form-control ml-auto mr-2" id="qwe"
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
                        <th scope="col" @click="sort('FACTORY')">
                            공장
                            <i v-if="sortKey == 'FACTORY'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('FLOW')">
                            FLOW 
                            <i v-if="sortKey == 'FLOW'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('LAST_HIST_SEQ')">
                            LAST_HIST_SEQ
                            <i v-if="sortKey == 'LAST_HIST_SEQ'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('LAST_LOC_TRAN_CODE')">
                            LAST_LOC_TRAN_CODE
                            <i v-if="sortKey == 'LAST_LOC_TRAN_CODE'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>          
                        <th scope="col" @click="sort('LAST_LOC_TRAN_TIME')">
                            LAST_LOC_TRAN_TIME
                            <i v-if="sortKey == 'LAST_LOC_TRAN_TIME'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>   
                        <th scope="col" @click="sort('LAST_LOC_TRAN_USER_ID')">
                            LAST_LOC_TRAN_USER_ID
                            <i v-if="sortKey == 'LAST_LOC_TRAN_USER_ID'" class="fas"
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
                        <th scope="col" @click="sort('LOC_ID')">
                            LOC_ID
                            <i v-if="sortKey == 'LOC_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                              
                        <th scope="col" @click="sort('LOC_ID')">
                            LOT_ID
                            <i v-if="sortKey == 'LOC_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>              
                        <th scope="col" @click="sort('LOT_IN_TIME')">
                            LOT_IN_TIME
                            <i v-if="sortKey == 'LOT_IN_TIME'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>       
                        <th scope="col" @click="sort('LOT_IN_USER_ID')">
                            LOT_IN_USER_ID
                            <i v-if="sortKey == 'LOT_IN_USER_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>     
                        <th scope="col" @click="sort('MAT_ID')">
                            MAT_ID
                            <i v-if="sortKey == 'MAT_ID'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>              
                        <th scope="col" @click="sort('OPER')">
                            OPER
                            <i v-if="sortKey == 'OPER'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>   
                        <th scope="col" @click="sort('QTY_1')">
                            QTY_1
                            <i v-if="sortKey == 'QTY_1'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>         
                        <th scope="col" @click="sort('QTY_2')">
                            QTY_2
                            <i v-if="sortKey == 'QTY_2'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>   
                        <th scope="col" @click="sort('SEQ')">
                            SEQ
                            <i v-if="sortKey == 'SEQ'" class="fas"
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
                        <td class="q">{{report.FACTORY}}</td>
                        <td class="q">{{report.FLOW}}</td>
                        <td class="q">{{report.LAST_HIST_SEQ}}</td>
                        <td class="q">{{report.FACTORY}}</td>
                        <td class="q">{{report.LAST_LOC_TRAN_CODE}}</td>
                        <td class="q">{{report.LAST_LOC_TRAN_TIME}}</td>
                        <td class="q">{{report.LAST_LOC_TRAN_USER_ID}}</td>
                        <td class="q">{{report.LOC_CMF_1}}</td>
                        <td class="q">{{report.LOC_CMF_3}}</td>
                        <td class="q">{{report.LOC_CMF_4}}</td>
                        <td class="q">{{report.LOC_CMF_5}}</td>
                        <td class="q">{{report.LOC_CMF_6}}</td>
                        <td class="q">{{report.LOC_CMF_7}}</td>
                        <td class="q">{{report.LOC_CMF_8}}</td>
                        <td class="q">{{report.LOC_CMF_9}}</td>
                        <td class="q">{{report.LOC_CMF_10}}</td>
                        <td class="q">{{report.LOC_ID}}</td>
                        <td class="q">{{report.LOT_ID}}</td>
                        <td class="q">{{report.LOT_IN_TIME}}</td>
                        <td class="q">{{report.LOT_IN_USER_ID}}</td>
                        <td class="q">{{report.MAT_ID}}</td>
                        <td class="q">{{report.OPER}}</td>
                        <td class="q">{{report.QTY_1}}</td>
                        <td class="q">{{report.QTY_2}}</td>
                        <td class="q">{{report.SEQ}}</td>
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
    name: "dormitory",
    data(){
        return{ 
            searchStr: "",
            sortKey: 'LAST_LOC_TRAN_USER_ID',
            sortDirection: true,
            searchStr: "",
            selectedUser:{},
        }
    },
    mounted(){
        this.$store.dispatch("status/list", {})
    },
    computed:{
        ...mapState("status", {
            reports: "list"
        }),
        filteredReports(){
            return this.reports.filter(
                el => el.LAST_LOC_TRAN_USER_ID.includes(this.searchStr)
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
h3{
    font-weight: bold;
}
#qwe{
    height: 41px;
}
</style>