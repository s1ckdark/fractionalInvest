# fractionalInvest

FIA 조각투자협회 사이트 — 오픈 준비중 티저 페이지 (React 이식).

## Stack

- Vite 6 + React 19 + TypeScript
- Tailwind CSS v4
- SUIT 폰트 (jsdelivr CDN)

## Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ 생성
npm run preview   # dist/ 로컬 서빙
```

## Deploy (Cloudflare Pages)

1. Pages → **Connect to Git** → 이 레포 선택
2. **Build 설정**
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
3. **Environment variables** → `NODE_VERSION = 20`
4. (선택) Custom domain 연결

## Assets

`public/assets/` 의 파일은 정적 경로로 그대로 서빙됩니다. 교체 시 같은 파일명으로 덮어쓰면 코드 수정 불필요.

| 파일 | 용도 |
|---|---|
| `logo.png` | 협회 로고 |
| `bg.png` | 배경 이미지 |
| `intro.pdf` | 조각투자협회 소개자료 |
| `membership.pdf` | 회원가입 신청서 |

## 프로젝트 구조

```
src/
  App.tsx              — 전체 레이아웃 조립
  main.tsx             — 엔트리
  index.css            — Tailwind + SUIT 폰트
  components/
    Logo.tsx
    Notice.tsx         — 안내 문구 2줄 + 보조
    DownloadButton.tsx — 재사용 버튼 (href, label, filename)
    ContactInfo.tsx
```
