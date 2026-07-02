# Inventory / ERP Dashboard Samples

재고관리·ERP 연동을 가정한 웹 대시보드 목업 10종입니다. React + Vite + TypeScript + Tailwind CSS +
[Recharts](https://recharts.org/) + [lucide-react](https://lucide.dev/)로 만들어졌고, 데이터는 전부
`src/data/inventory.ts`의 목업 데이터입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173`을 열면 샘플 목록이 나옵니다.

```bash
npm run build   # 프로덕션 빌드 (dist/)
npm run preview # 빌드 결과 미리보기
npm run lint    # oxlint
```

## 포함된 샘플

### 요즘 트렌드 스타일

| 경로 | 스타일 | 설명 |
| --- | --- | --- |
| `/modern-bento` | 2025 트렌드 · Bento Grid | 라이트 톤 카드형 레이아웃, 재고 KPI/추이/카테고리 비중 |
| `/dark-command` | 2025 트렌드 · 다크 모드 관제센터 | 네온 악센트, 실시간 창고 모니터링 스타일 |
| `/minimal-clean` | 2025 트렌드 · 미니멀 SaaS | Notion/Linear풍 여백 중심 테이블 UI, 필터/검색 |

### 올드한 느낌의 스타일

| 경로 | 스타일 | 설명 |
| --- | --- | --- |
| `/classic-erp` | 2000년대 엔터프라이즈 ERP풍 | 진한 헤더바, 촘촘한 데이터 그리드 |
| `/admin-lte` | 2014~16 부트스트랩 관리자풍 | 네이비 사이드바 + 박스형 위젯 (AdminLTE 스타일) |
| `/retro-bi` | 2000년대 BI 리포트풍 | 베이지 톤 + 세리프 헤더, 표·차트 중심 리포트 레이아웃 |
| `/greenbar-ledger` | 연속용지 회계장부풍 | 초록·흰 줄무늬 원장, 모노스페이스 정렬 |
| `/retro-web` | 2000년대 웹 포털풍 | 진한 네이비 배너 + 컬러 패널 헤더 |
| `/print-report` | 인쇄 문서풍 (흑백) | 흑백 세리프 + 괘선 표, 출력 보고서 스타일 |
| `/corporate-intranet` | 2005년경 사내 인트라넷풍 | 회청색 그라디언트 패널 + 탭 네비 대시보드 |

## 실 ERP 연동하기

모든 화면은 `src/data/inventory.ts`에서 내보내는 `products`, `warehouses`, `purchaseOrders`, `trend`,
`kpis` 등의 배열/객체만 사용합니다. 이 파일의 상수를 실제 API 호출(fetch/axios 등)로 교체하면 화면
컴포넌트는 수정할 필요가 거의 없습니다.
