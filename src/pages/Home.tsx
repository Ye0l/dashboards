import { Link } from 'react-router-dom';
import {
  LayoutGrid,
  Moon,
  Sparkles,
  Server,
  LayoutDashboard,
  Terminal,
  FolderTree,
  AppWindow,
  Type,
  Sheet,
} from 'lucide-react';

const trendy = [
  {
    to: '/modern-bento',
    title: 'Modern Bento Grid',
    era: '2025 트렌드',
    desc: '라이트 톤 + 벤토 그리드 레이아웃, 재고 KPI 한눈에 보기',
    icon: LayoutGrid,
    tint: 'from-violet-500 to-fuchsia-500',
  },
  {
    to: '/dark-command',
    title: 'Dark Command Center',
    era: '2025 트렌드',
    desc: '다크 모드 관제센터 스타일, 실시간 창고 모니터링',
    icon: Moon,
    tint: 'from-cyan-400 to-blue-600',
  },
  {
    to: '/minimal-clean',
    title: 'Minimal Clean (Notion식)',
    era: '2025 트렌드',
    desc: '여백 중심의 미니멀 SaaS 스타일, ERP 재고 관리 화면',
    icon: Sparkles,
    tint: 'from-emerald-400 to-teal-500',
  },
];

const oldschool = [
  {
    to: '/classic-erp',
    title: 'Classic Enterprise ERP',
    era: '2000년대 SAP/Oracle풍',
    desc: '그라디언트 타이틀바 + 촘촘한 그리드, 레거시 ERP 화면 재현',
    icon: Server,
    tint: 'from-slate-500 to-slate-700',
  },
  {
    to: '/admin-lte',
    title: 'AdminLTE Style Panel',
    era: '2014~16년 부트스트랩풍',
    desc: '네이비 사이드바 + 박스형 위젯, 구형 관리자 대시보드',
    icon: LayoutDashboard,
    tint: 'from-indigo-500 to-blue-700',
  },
  {
    to: '/dos-terminal',
    title: 'DOS Terminal WMS',
    era: '도스(DOS) 창고관리 프로그램풍',
    desc: '네이비 화면 + 박스문자 테두리, F키 단축키 안내, 옛 창고관리 단말 재현',
    icon: Terminal,
    tint: 'from-blue-800 to-blue-950',
  },
  {
    to: '/douzone-erp',
    title: '더존식 국내 ERP',
    era: '국내 회계/ERP 프로그램풍',
    desc: '좌측 트리메뉴 + 탭 폼 + 촘촘한 그리드, 국내 중소기업에서 익숙한 화면',
    icon: FolderTree,
    tint: 'from-blue-600 to-sky-800',
  },
  {
    to: '/win98-classic',
    title: 'Windows 98 클래식',
    era: '윈도우 95/98 스타일',
    desc: '입체 버튼 + 회색 창 UI, 오래된 PC 프로그램 특유의 각진 느낌',
    icon: AppWindow,
    tint: 'from-teal-600 to-slate-700',
  },
  {
    to: '/senior-friendly',
    title: '고령자 친화형 큰글씨',
    era: '가독성 최우선 설계',
    desc: '큰 글씨 + 고대비 색상 + 글자크기 조절, 어르신도 편하게 보는 화면',
    icon: Type,
    tint: 'from-blue-700 to-red-600',
  },
  {
    to: '/excel-style',
    title: '엑셀 시트 스타일',
    era: '엑셀 기반 재고대장풍',
    desc: '셀 그리드 + 수식입력줄 + 시트탭, 엑셀로 재고 관리하던 화면 그대로',
    icon: Sheet,
    tint: 'from-green-600 to-green-800',
  },
];

function SampleCard({
  to,
  title,
  era,
  desc,
  icon: Icon,
  tint,
}: {
  to: string;
  title: string;
  era: string;
  desc: string;
  icon: typeof LayoutGrid;
  tint: string;
}) {
  return (
    <Link
      to={to}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tint} text-white shadow-md`}>
        <Icon size={22} />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-xs font-medium text-slate-400">{era}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-violet-600 group-hover:underline">열어보기 →</span>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
          Inventory / ERP Dashboard Samples
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          재고관리 · ERP 대시보드 샘플 {trendy.length + oldschool.length}종
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          React + Vite + Tailwind + Recharts로 만든 목업 데이터 기반 대시보드입니다. 요즘 유행하는
          스타일과 올드스쿨 ERP/사무 프로그램 스타일을 함께 담았습니다. 각 카드를 눌러 확인하세요.
        </p>

        <h2 className="mt-14 text-xl font-bold text-slate-900">요즘 트렌드 스타일</h2>
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trendy.map((s) => (
            <SampleCard key={s.to} {...s} />
          ))}
        </div>

        <h2 className="mt-14 text-xl font-bold text-slate-900">올드스쿨 · 나이든 사용자 친화 스타일</h2>
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {oldschool.map((s) => (
            <SampleCard key={s.to} {...s} />
          ))}
        </div>

        <footer className="mt-16 border-t border-slate-200 pt-6 text-sm text-slate-400">
          모든 화면의 데이터는 목업이며 <code className="rounded bg-slate-100 px-1.5 py-0.5">src/data/inventory.ts</code> 에서
          관리됩니다. 실 ERP API로 교체하려면 이 파일의 fetch 로직만 바꾸면 됩니다.
        </footer>
      </div>
    </div>
  );
}
