export const projects = [
  {
    id: 1,
    title: { ko: "AI 챗봇 플랫폼", en: "AI Chatbot Platform", ja: "AIチャットボット" },
    subtitle: { ko: "스타터", en: "Starter", ja: "スターター" },
    description: {
      ko: "Claude API를 활용한 맞춤형 AI 챗봇 서비스. 자연어 처리로 사용자 질문에 실시간 응답.",
      en: "Custom AI chatbot using Claude API. Real-time responses to user questions via NLP.",
      ja: "Claude APIを活用したカスタムAIチャットボット。自然言語処理でリアルタイム応答。",
    },
    featured: false,
    tech: ["Next.js", "OpenAI API", "Tailwind CSS", "Vercel"],
    features: {
      ko: ["실시간 스트리밍 응답", "대화 히스토리 저장", "마크다운 렌더링", "모바일 반응형"],
      en: ["Real-time streaming response", "Conversation history", "Markdown rendering", "Mobile responsive"],
      ja: ["リアルタイムストリーミング応答", "会話履歴の保存", "マークダウンレンダリング", "モバイル対応"],
    },
    github: "https://github.com",
    demo: "https://example.com",
    period: "2024.01 - 2024.03",
    status: "done",
  },
  {
    id: 2,
    title: { ko: "풀스택 쇼핑몰", en: "Full-Stack E-Commerce", ja: "フルスタック通販サイト" },
    subtitle: { ko: "대표 프로젝트", en: "Featured", ja: "代表作" },
    description: {
      ko: "React + Node.js 기반의 E-Commerce 플랫폼. 결제 시스템 및 재고 관리 기능 포함.",
      en: "E-Commerce platform with React + Node.js. Includes payment system and inventory management.",
      ja: "React + Node.jsベースのECプラットフォーム。決済システムと在庫管理機能を含む。",
    },
    featured: true,
    tech: ["React", "Node.js", "PostgreSQL", "Redis", "Docker"],
    features: {
      ko: ["카카오페이 / 토스 결제 연동", "실시간 재고 관리", "관리자 대시보드", "주문/배송 추적", "리뷰 & 평점 시스템", "JWT 인증 / OAuth 소셜 로그인"],
      en: ["KakaoPay / Toss payment", "Real-time inventory", "Admin dashboard", "Order & shipping tracking", "Review & rating system", "JWT auth / OAuth login"],
      ja: ["決済連携", "リアルタイム在庫管理", "管理者ダッシュボード", "注文・配送追跡", "レビュー＆評価システム", "JWT認証 / OAuthログイン"],
    },
    github: "https://github.com",
    demo: "https://example.com",
    period: "2024.04 - 2024.09",
    status: "live",
  },
  {
    id: 3,
    title: { ko: "실시간 협업 툴", en: "Real-time Collab Tool", ja: "リアルタイム協業ツール" },
    subtitle: { ko: "엔터프라이즈", en: "Enterprise", ja: "エンタープライズ" },
    description: {
      ko: "WebSocket 기반 실시간 문서 편집 및 팀 협업 도구. Notion 클론 프로젝트.",
      en: "WebSocket-based real-time document editing and team collaboration tool. Notion clone.",
      ja: "WebSocketベースのリアルタイム文書編集・チーム協業ツール。Notionクローン。",
    },
    featured: false,
    tech: ["React", "Socket.io", "MongoDB", "AWS S3", "TypeScript"],
    features: {
      ko: ["실시간 동시 편집", "버전 히스토리", "파일 첨부 / 미디어 삽입", "팀 워크스페이스", "권한 관리 시스템"],
      en: ["Real-time co-editing", "Version history", "File & media attachments", "Team workspace", "Permission management"],
      ja: ["リアルタイム共同編集", "バージョン履歴", "ファイル添付・メディア挿入", "チームワークスペース", "権限管理システム"],
    },
    github: "https://github.com",
    demo: "https://example.com",
    period: "2024.10 - 2025.01",
    status: "wip",
  },
];

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
  backend: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis"],
  devops: ["Docker", "AWS", "Vercel", "GitHub Actions", "Nginx"],
  tools: ["Git", "Figma", "Postman", "VS Code", "Linear"],
};
