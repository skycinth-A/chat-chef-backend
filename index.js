import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import OpenAI from "openai";


// ** 설치 패키지
//  * 1. express: node.js를 사용해서 손쉽게 서버 구성할 수 있도록 도와주는 라이브러리
//  * 2. cors: 웹브라우저에서 다른 출처 서버자원에 접속할 수 있도록 허용하는 보안체계
//  * 3. openai
//  * 4. dotenv: API Key같은 민감 데이터 안전하게 사용할 수 있도록 도와주는 패키지
//  * /


// Express 애플리케이션 객체생성

const app = express()

// 환경변수 로드
dotenv.config()

// CORS 설정
app.use(cors())

//openai 설정
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

const chatTest = async () => {
  try{ 
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 1,
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: "나 지금 선릉인데 수업 끝나고 놀만한 데 있어?",
        },
      ],
    });
    console.log("🚀 response:", response.choices[0].message);
    //api 호출
    } catch (error) {
      //try에서 에러났을 때 처리할 구문
    console.log("🚀 ~ chatTest ~ error:", error)
    }
    
}

// Json 설정
// 프론트엔드에서 받은 Json형태의 데이터를 자바스크립트 객체로 파싱(변환)하여 사용
app.use(express.json()); // for parsing application/jso
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

// 서버실행
app.listen(8080,() => {
  console.log("서버 ON");
  chatTest()
})


