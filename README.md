# Inventory / ERP Dashboard Samples

재고관리·ERP 연동을 가정한 웹 대시보드 목업 5종입니다. React + Vite + TypeScript + Tailwind CSS +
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

| 경로 | 스타일 | 설명 |
| --- | --- | --- |
| `/modern-bento` | 2025 트렌드 · Bento Grid | 라이트 톤 카드형 레이아웃, 재고 KPI/추이/카테고리 비중 |
| `/dark-command` | 2025 트렌드 · 다크 모드 관제센터 | 네온 악센트, 실시간 창고 모니터링 스타일 |
| `/minimal-clean` | 2025 트렌드 · 미니멀 SaaS | Notion/Linear풍 여백 중심 테이블 UI, 필터/검색 |
| `/classic-erp` | 올드스쿨 · 2000년대 엔터프라이즈 ERP | SAP/Windows XP풍 그라디언트 타이틀바, 촘촘한 데이터 그리드 |
| `/admin-lte` | 올드스쿨 · 2014~16 부트스트랩 관리자 | 네이비 사이드바 + 박스형 위젯 (AdminLTE 스타일) |

## 실 ERP 연동하기

모든 화면은 `src/data/inventory.ts`에서 내보내는 `products`, `warehouses`, `purchaseOrders`, `trend`,
`kpis` 등의 배열/객체만 사용합니다. 이 파일의 상수를 실제 API 호출(fetch/axios 등)로 교체하면 화면
컴포넌트는 수정할 필요가 거의 없습니다.
