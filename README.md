# Todo Backend

Node.js + Express로 만든 Todo REST API 서버입니다.

## 요구 사항

- Node.js v22 이상
- npm

## 설치

```bash
npm install
```

## 실행

개발 모드 (파일 변경 시 자동 재시작):

```bash
npm run dev
```

일반 실행:

```bash
npm start
```

서버가 뜨면 `http://localhost:5000`에서 확인할 수 있습니다.

```json
{ "message": "Todo backend is running" }
```

포트는 환경 변수 `PORT`로 바꿀 수 있고, 없으면 `5000`을 사용합니다.

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm start` | `node index.js`로 서버 실행 |
| `npm run dev` | nodemon으로 개발 서버 실행 |

## 의존성

- **express** — HTTP 서버
- **cors** — Cross-Origin 요청 허용
- **nodemon** (개발용) — 코드 변경 시 서버 재시작
