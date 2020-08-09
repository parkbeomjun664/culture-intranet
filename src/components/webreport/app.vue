<template scoped>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">사용자 현황</h3>          
            <input type="text" class="form-control ml-auto mr-2" id="qw"
                placeholder="사용자 ID로 검색하세요"
                v-model="searchStr">      
            <button class="btn btn-primary">
                조회
            </button>
        </div>
        <div class="tb">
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
                        <th scope="col" @click="sort('FUNC_DESC')">
                            공장 설명
                            <i v-if="sortKey == 'FUNC_DESC'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('FUNC_FLEX_TYPE')">
                            공장 플렉스 타입
                            <i v-if="sortKey == 'FUNC_FLEX_TYPE'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th>                         
                        <th scope="col" @click="sort('FUNC_NAME')">
                            공장 이름
                            <i v-if="sortKey == 'FUNC_NAME'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                         <th scope="col" @click="sort('FUNC_TYPE_FLAG')">
                            공장 타입 플래그
                            <i v-if="sortKey == 'FUNC_TYPE_FLAG'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('FUNC_URL')">
                            공장 URL
                            <i v-if="sortKey == 'FUNC_URL'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('HELP_URL')">
                            도움 URL
                            <i v-if="sortKey == 'HELP_URL'" class="fas"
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
                        <td class="q">{{report.FUNC_DESC}}</td>
                        <td class="q">{{report.FUNC_FLEX_TYPE}}</td>
                        <td class="q">{{report.FUNC_NAME}}</td>
                        <td class="q">{{report.FUNC_TYPE_FLAG}}</td>
                        <td class="q">{{report.FUNC_URL}}</td>
                        <td class="q">{{report.HELP_URL}}</td>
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
    name: "webreport",
    data(){
        return{ 
            searchStr: "",
            sortKey: 'CREATE_USER_ID',
            sortDirection: true,
            searchStr: "",
            selectedUser:{},
        }
    },
    mounted(){
        this.$store.dispatch("webreport/list", {})
    },
    computed:{
        ...mapState("webreport", {
            reports: "list"
        }),
        filteredReports(){
            return this.reports.filter(
                el => el.CREATE_USER_ID.includes(this.searchStr)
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
    margin: 20px 20px 10px 20px;
    padding-bottom: 10px;
}
.form-control{
    width: 50%;
}
h3{
    font-weight: bold;
}
#qw{
    height: 41px;
}
.tb{
    margin-top: 10px;
    margin-right: 5px auto;
    margin-left: 5px auto;
    padding-left: 10px;
}
#h2{
    margin: 0px;
}
</style>