# Dev Portfolio

개인 기술 포트폴리오 웹사이트입니다. Next.js + React + Tailwind CSS로 제작된 SPA(Single Page Application)입니다.

## 🛠 기술 스택

| 분류 | 기술 |
|------|------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| Language | JavaScript |
| API | Next.js Route Handlers |
| Deploy | Vercel |

## ✨ 주요 기능

- **다국어 지원** — 한국어 / 영어 / 일본어 전환 (헤더 KO / EN / JA 버튼)
- **SPA 네비게이션** — 스크롤 기반 단일 페이지, 부드러운 앵커 이동
- **고정 헤더** — 스크롤 시 blur 배경 적용, 모바일 햄버거 메뉴
- **프로젝트 카드** — Claude 가격 페이지 스타일의 3열 카드 (대표작 강조)
- **연락처 폼** — `/api/contact` POST API 연동

## 📁 프로젝트 구조

```
app/
├── api/
│   └── contact/route.js        # 연락처 폼 API 엔드포인트
├── components/
│   ├── Header.js               # 고정 헤더 + 언어 전환 + 모바일 메뉴
│   ├── Hero.js                 # 히어로 섹션
│   ├── About.js                # 소개 + 통계 카드
│   ├── Projects.js             # 프로젝트 카드 그리드
│   ├── Skills.js               # 기술 스택
│   └── Contact.js              # 연락처 폼
├── context/
│   └── LanguageContext.js      # 언어 상태 관리 (React Context)
├── data/
│   ├── projects.js             # 프로젝트 & 기술 스택 데이터 (3개 국어)
│   └── translations.js         # UI 텍스트 번역 (ko / en / ja)
├── globals.css
├── layout.js
└── page.js
```

## 🚀 시작하기

```bash
# 패키지 설치
npm install

# 개발 서버 실행
npm run dev
# → http://localhost:3000

# 프로덕션 빌드
npm run build
npm start
```

## ✏️ 커스터마이징

### 프로젝트 정보 수정
`app/data/projects.js`에서 각 프로젝트의 제목, 설명, 기능 목록, GitHub/데모 링크를 수정하세요.
모든 텍스트 필드는 `{ ko, en, ja }` 객체로 3개 국어를 지원합니다.

```js
{
  title: { ko: "프로젝트명", en: "Project Name", ja: "プロジェクト名" },
  description: { ko: "...", en: "...", ja: "..." },
  features: { ko: ["기능1"], en: ["Feature1"], ja: ["機能1"] },
  tech: ["React", "Node.js"],   // 기술 스택은 공용
  github: "https://github.com/...",
  demo: "https://...",
  featured: true,               // true = 대표 프로젝트 (강조 스타일)
  status: "live",               // "done" | "live" | "wip"
}
```

### UI 텍스트 수정
`app/data/translations.js`에서 헤더, 섹션 제목, 버튼 텍스트 등을 수정하세요.

### 이름 / 소개 변경
`app/data/translations.js`의 `hero.name`, `hero.greeting` 등을 변경하거나
`app/components/About.js`에서 직접 수정하세요.

### 이메일 연동
`app/api/contact/route.js`에 [Resend](https://resend.com) 또는 Nodemailer를 추가하면 실제 이메일 발송이 가능합니다.

```js
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({ from: "...", to: "...", subject: "...", text: message });
```

## 🌐 Vercel 배포

```bash
vercel --prod
```

또는 GitHub 저장소를 Vercel에 연결하면 `git push` 시 자동 배포됩니다.
