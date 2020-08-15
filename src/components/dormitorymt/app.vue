<template>
    <div class="container-fluid">
        <div class="up d-flex">
            <h3 id="h2">기숙사마스터</h3>             
            <button class="btn btn-primary ml-auto" id="b">
                조회
            </button>
        </div>
        <div class="dor">
            <div class="first">
                <div class="font">
                    2층
                </div>
                <table class="table">
                        <tr>
                            <td>201 (12 / 12)</td>
                            <td>202 (12 / 12)</td>
                            <td>203 (12 / 12)</td>
                            <td>204 (12 / 12)</td>
                        </tr>
                        <tr>
                            <td>205</td>
                            <td>206</td>
                            <td>207</td>
                            <td>208</td>
                        </tr>                 
                        <tr>
                            <td>209</td>
                            <td>210</td>
                            <td>211</td>
                            <td>212</td>
                        </tr>                  
                        <tr>
                            <td>213</td>
                            <td>214</td>
                            <td>215</td>
                            <td>216</td>
                        </tr>                 
                        <tr>
                            <td>217</td>
                            <td>218</td>
                            <td>-</td>
                            <td>-</td>
                        </tr>                    
                </table>
            </div>
            <div class="second">
                <div class="font">
                    3층
                </div>
                <table class="table">
                        <tr>
                            <td>301</td>
                            <td>302</td>
                            <td>303</td>
                            <td>304</td>
                        </tr>                  
                        <tr>
                            <td>305</td>
                            <td>306</td>
                            <td>307</td>
                            <td>308</td>
                        </tr>                 
                        <tr>
                            <td>309</td>
                            <td>310</td>
                            <td>311</td>
                            <td>312</td>
                        </tr> 
                </table>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    data(){
        return{
            example:[
                {
                    first: "qqq"
                },                                                                                             
            ]
        }
    }
}
</script>
<style lang="scss" scoped>
h3{
    font-weight: bold;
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
    background-color: white;
    border: 1px solid black;
    border-radius: 0px;
    margin-right: 20px;
    width: 300px;
}
#b{
    margin: 0px 5px 0px 0px;
    background-color: rgb(39, 33, 116);
}
.dor{
    margin: 20px;
    margin-top: 60px;
}
th{
    border-top: 0px;
}
table{
    text-align: center;
    border: 4px double black;
}
td{
    border-top: 0px;
    border-bottom: 1px solid #dee2e6;
    border-right: 1px solid #dee2e6;
}
.first{
    padding: 2px;
}
.second{
    padding: 2px;
    margin-top: 25px;
}
.font{
    font-size: 20px;
    padding-bottom: 10px;
}
</style>