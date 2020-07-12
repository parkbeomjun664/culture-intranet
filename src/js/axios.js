import axios from 'axios';

export default axios.create({
    baseURL: "http://127.0.0.1:3000/api",
    withCredentials: true
})
//js: 객체 기반의 스크립트 프로그래밍 언어
//스크립트: 응용 소프트웨어를 제어하는 컴퓨터 프로그래밍 언어