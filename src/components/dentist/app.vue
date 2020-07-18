<template>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">치과 치료 현황</h3>          
            <input type="text" class="form-control ml-auto mr-2" id="z"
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
                         <th scope="col" @click="sort('id')">
                            사용자 ID
                            <i v-if="sortKey == 'id'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('names')">
                            사용자 명
                            <i v-if="sortKey == 'names'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('date')">
                            치료일
                            <i v-if="sortKey == 'date'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('code')">
                            진로 코드
                            <i v-if="sortKey == 'code'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('desc')">
                            진료내용
                            <i v-if="sortKey == 'desc'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('next')">
                            진료 예정일
                            <i v-if="sortKey == 'next'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th scope="col" @click="sort('misc')">
                            참조
                            <i v-if="sortKey == 'misc'" class="fas"
                                :class="{
                                    'fa-caret-down': sortDirection,
                                    'fa-caret-up': !sortDirection,
                            }"></i>
                        </th> 
                        <th>치과 진료 기록</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="report in filteredReports" :key="report.reportId">
                        <th scope="row" class="web">{{report.reportId}}</th>
                        <td>{{report.id}}</td>
                        <td>{{report.names}}</td>
                        <td>{{report.date}}</td>
                        <td>{{report.code}}</td>
                        <td>{{report.desc}}</td>
                        <td>{{report.next}}</td>
                        <td>{{report.misc}}</td>
                        <td>
                            <button type="button"
                             class="btn btn-outline-primary btn-sm" @click="look()">
                                보기
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
<script>
export default {
    name: "dentist",
    data(){
        return{ 
            searchStr: "",
            sortKey: 'idss',
            sortDirection: true,
            searchStr: "",
            reports: [{
                reportId: 1,
                id: "asd",
                names: "가가가",
                date: "2020-12-12",
                code: 132443,
                desc: "충치",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 2,
                id: "as22d",
                names: "다다다",
                date: "2020-2-23",
                code: 132443,
                desc: "충치",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 3,
                id: "asdas",
                names: "가가가",
                date: "2020-4-24",
                code: 132443,
                desc: "교정",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 4,
                id: "afe",
                names: "라라라",
                date: "2019-12-12",
                code: 132443,
                desc: "임플란트",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 5,
                id: "asxcvs",
                names: "마마마",
                date: "2019-08-31",
                code: 132443,
                desc: "충치",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 6,
                id: "afeqq",
                names: "라라라",
                date: "2019-12-12",
                code: 132443,
                desc: "임플란트",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 7,
                id: "afezxcv",
                names: "라라라",
                date: "2019-12-12",
                code: 132443,
                desc: "임플란트",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 8,
                id: "qwe",
                names: "라라라",
                date: "2019-12-12",
                code: 132443,
                desc: "임플란트",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            },{
                reportId: 9,
                id: "bq",
                names: "라라라",
                date: "2019-12-12",
                code: 132443,
                desc: "임플란트",
                next: "2020-01-12",
                misc: "X",
                image: false,
                thumbnail : "https://lh3.googleusercontent.com/proxy/PtLNnkcpcUnw_uCp0JTPKwogP47UhuVFys1hWFHfZTpw8bJ_KauVz_W-EUZPYjz0yXYd3Am7PkQUPMnW5prKHRWENNQ5dpQfeNHOABXcurPWslRhpCwdR4L8LpKJjigw6xtSDfQ9QcrWdUjcF2INUXzNBmvCEsC_J5nwoPHQMcy4tNLP5lCGceN78JvGyGeK4NVEMxMk62ptdamssOaYZlQPp8unZGSIix54lCYd5-kyzdHgqotVngjq0uFQAoke-82EbUQrLw1csMBT7vNa-mWK-diOSzwgs0YqKDXr-lpXq-Dp8QobKhylpHchKNiK2GByfbmQ6mwpvPHmQ-aXm_6rXIN6yFWAGcd4PYRULngG8SQvfnG5bltx1UUxK9Z00Ce0ahe2XbCLj9ZyvGsXoFVmw1rgllljDURD-z8CFM2up1ckFxoivTeEVbSmaOrC_rhSgU89ZDS7UD7DV5nBEAqsRBKQ5fHxspUaes6B9CvV2uCHwO6qhkK4DF4",
            }]
        }
    },
    computed:{
        filteredReports(){
            return this.reports.filter(
                el => el.id.includes(this.searchStr)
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
    },
    methods:{
        sort(key){
            if(this.sortKey == key){
                this.sortDirection = !this.sortDirection;
            } else{
                this.sortKey = key;
                this.sortDirection = true;
            }
        },
        look(){{
                return this.$router.push({
                    name: "photo"
                })
            }
        }
    }
}
</script>
<style lang="scss" scoped>
.up{
    margin: 0.8rem;
    margin-bottom: 1.2rem;
}
.form-control{
    width: 50%;
}
td{
    vertical-align: middle;
}
#z{
    height: 41px;
}
h3{
    font-weight: bold;
}
table{
    text-align: center;
}
</style>

