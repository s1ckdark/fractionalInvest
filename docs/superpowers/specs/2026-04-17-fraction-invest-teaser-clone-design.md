# Fraction Invest 티저 페이지 React 이식 — 설계

작성일: 2026-04-17
작성자: Dave + Claude (learning mode)

## 목적
`fractional-invest.com`의 현재 "사이트 오픈 준비중" 티저 페이지를 React 정적 사이트로 이식한다. 시각/행동 1:1.

## 범위
- 단일 페이지 (`/`)
- 로고 이미지, 안내 문구, PDF 다운로드 버튼 2개, 문의 이메일
- 상태 관리·라우팅·백엔드 없음

## 비범위 (Out of scope)
- 전체 협회 사이트(뉴스/회원사/자료실 등) — 추후 별도 스펙으로 확장

## 스택
- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite` 플러그인)
- 패키지 매니저: npm

## 구조
```
public/assets/
  logo.png
  intro.pdf
  membership.pdf
src/
  main.tsx
  App.tsx             — 레이아웃 조립
  index.css           — Tailwind import
  components/
    Logo.tsx
    Notice.tsx        — 안내 문구 블록 (primary 2줄 + secondary 1줄)
    DownloadButton.tsx — PDF 다운로드 버튼 (재사용)
    ContactInfo.tsx   — 이메일 문의 줄
```

## 자산
사용자 소유 AWS 인스턴스에서 3개 파일 다운로드:
- `https://fractional-invest.com/assets/logo_1-*.png` → `public/assets/logo.png`
- `https://fractional-invest.com/assets/조각투자협회_소개자료_2023_최종-*.pdf` → `public/assets/intro.pdf`
- `https://fractional-invest.com/assets/조각투자협회 회원가입 신청서_2024-*.pdf` → `public/assets/membership.pdf`

## 레이아웃
- 뷰포트 중앙 정렬, 단일 컬럼 카드
- 세로 순서: Logo → Notice → DownloadButton×2 → ContactInfo
- 버튼은 모바일 세로, `sm` 이상에서 가로

## 에러 처리
- 이미지 로드 실패: `onError` 텍스트 폴백 (선택)
- PDF 404: 브라우저 기본 처리 (네이티브 `<a download>`)

## 테스트
- 별도 단위 테스트 생략
- 육안 검증 + Lighthouse 접근성 점검

## 배포
- `npm run build` → `dist/` 정적 파일
- 배포 타겟 후속 결정 (S3/CF 또는 Vercel/Netlify)

## 학습 포인트 (learning mode)
`DownloadButton.tsx`는 사용자가 직접 구현. 버튼의 시각 톤·호버·포커스링·아이콘 여부가 페이지 전체 인상을 결정하는 의미 있는 디자인 결정이므로.
