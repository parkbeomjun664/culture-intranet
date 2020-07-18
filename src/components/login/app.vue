<template>
<!-- <link rel="stylesheet" href="iziToast.min.css"> -->

<div class="container">
    <div class="login">
        <img src="public/logogo.png" alt=""><br>
        <h1>로그인</h1>
        <div class="id">
            <input type="text" placeholder="아이디" class="inputs" id="meid"
                v-model.trim="id"
                @keyup.enter="login">
        </div>
        <div class="password">
            <input type="password" placeholder="비밀번호" class="inputs" id="mepass"
                v-model.trim="password"
                @keyup.enter="login">
        </div>
        <button class="btn btn-primary btn-lg rounded-0"
            @click="login">로그인</button>
    </div>
</div>

</template>
<script>
import iziToast from 'izitoast';

export default {
    name: "login",
    data(){
        return {
            id: "",
            password: ""
        }
    }, 
    computed:{
        
    },
    //함수: 하나의 로직을 재실행 할 수 있도록 하는 것
    //로직: 데이터를 생성·표시·저장·변경하는 부분
    mounted(){
        iziToast.info({
            timeout: '3000',
            position: 'topLeft',
            title: 'Hello',
            message: 'Welcome!',
        });
        this.$store.dispatch("user/check")
        //actions 를 호출할 때
        .then(()=>{
            this.$router.push({
                name: "usermanage"
            })
            console.log("LOGGED IN")
        })
        //action이 호출됬을때
        .catch(()=>{
            console.log("FAIL")
        })
        //오류 처리
    },
    //mounted() : 컴포넌트가 DOM에 추가 된 후 호출되는 라이프 사이클 훅
    methods:{
       login(){
            if(this.id === "" || this.password === ""){
                iziToast.warning({
                    timeout: '2500',
                    icon: 'icon-person',
                    position: 'topCenter',
                    title: 'Error',
                    message: '정보를 다 입력해주세요.',
                });
                return;
            }
            this.$store.dispatch("user/login", {
                id: this.id,
                password: this.password
            })
            //id가 this.id 와 같고 password가 this.password와 같을때
            .then(()=>{
                this.$router.push({
                    name: "usermanage"
                })
            })
            .catch(()=>{
                iziToast.error({ 
                    timeout: '3500',
                    position: 'topRight',
                    title: 'Error',
                    message: '아이디와 비밀번호가 일치하지 않습니다.',
                })
                console.log("FAIL")
            })
        },
    }
}
</script>
<style lang="scss" scoped>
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
