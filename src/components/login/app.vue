<template>
<div class="container">
    <div class="login" @keyup.13="user()">
        <img src="public/logogo.png" alt=""><br>
        <h1>로그인</h1>
        <div class="id">
            <input type="text" placeholder="아이디" class="inputs">
        </div>
        <div class="password">
            <input type="password" placeholder="비밀번호" class="inputs">
        </div>
        <button class="btn btn-primary btn-lg rounded-0"
        @click="user()" @keyup.enter="user()">로그인</button>
    </div>
</div>
</template>
<script>
export default {
    name: "LoginApp",
    data:{
       
    },
    computed:{
        user(){
            return this.$router.push({
                name: "usermanage"
            })
        }
    },
    methods:{
        if(){

        }
    }
}

</script>
<style lang="scss">
.container{
    display: flex;
    min-height: 100vh;
    background-color: white;
    align-items: center;
    justify-content: center;
}
.login{
    min-width: 50%;
    text-align: center;
    position: absolute;
    top: 50%; left: 50%; 
    transform: translate(-50%, -70%);
}
img{
    padding: 50px;   
    width: 600px;
}
button{
    width: 600px;
    height: 60px;
    font-size: 20px;
    box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.2);
}
::placeholder{
    font-size: 20px;
}
.id,.password{
    width: 100%;
    padding: 10px;
    text-align: center;
}
.inputs{
    font-size: 20px;
    width: 600px;
    height: 50px;
}
h1{
    padding: 30px;
}
</style>