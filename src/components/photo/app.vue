<template>
    <div class="container">
        <div>
            <img :src="thumbnail">
        </div>
        <button @click="back()">돌아가기</button>
    </div>

</template>
<script>
export default {
    name: "photo",
    data(){
        return{
            thumbnail:"https://img1.daumcdn.net/thumb/R800x0/?scode=mtistory2&fname=https%3A%2F%2Ft1.daumcdn.net%2Fcfile%2Ftistory%2F2370123653C6221C39",
        }
    },
    methods:{
        back(){{
                return this.$router.go(-1)
            }
        }
    }
}
</script>
<style lang="scss" scoped>
</style>
