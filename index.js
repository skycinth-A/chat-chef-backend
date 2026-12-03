import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";

// ** 설치 패키지
//  * 1. express: node.js를 사용해서 손쉽게 서버 구성할 수 있도록 도와주는 라이브러리
//  * 2. cors: 웹브라우저에서 다른 출처 서버자원에 접속할 수 있도록 허용하는 보안체계
//  * 3. openai
//  * 4. dotenv: API Key같은 민감 데이터 안전하게 사용할 수 있도록 도와주는 패키지
//  * /

// Express 애플리케이션 객체생성

const app = express()

// CORS 설정
app.use(cors())



// Json 설정
// 프론트엔드에서 받은 Json형태의 데이터를 자바스크립트 객체로 파싱(변환)하여 사용
app.use(express.json()); // for parsing application/jso
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

// 서버실행
app.listen(8080,() => {
 console.log("서버 ON");
})


