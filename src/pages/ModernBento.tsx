import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Boxes,
  TrendingUp,
  AlertTriangle,
  Wallet,
  PackageSearch,
  Truck,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import {
  products,
  warehouses,
  trend,
  categoryBreakdown,
  kpis,
  statusColor,
  statusLabel,
} from '../data/inventory';

const PIE_COLORS = ['#8b5cf6', '#22d3ee', '#f472b6', '#34d399'];

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

export default function ModernBento() {
  const lowStock = products.filter((p) => p.status === 'low-stock' || p.status === 'out-of-stock');

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-white to-white text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"
          >
            <ArrowLeft size={16} /> 샘플 목록
          </Link>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-slate-500 shadow-sm ring-1 ring-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            실시간 동기화됨 · 2026-07-02 09:41
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">재고 운영 대시보드</h1>
            <p className="mt-1 text-slate-500">전 물류센터 통합 재고 · Bento Grid 스타일</p>
          </div>
          <div className="inline-flex overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            {['일간', '주간', '월간'].map((label, i) => (
              <button
                key={label}
                className={`px-4 py-2 text-sm font-medium ${
                  i === 1 ? 'bg-violet-600 text-white' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* KPI cards */}
          <KpiCard icon={Boxes} label="총 재고 수량" value={`${fmt(kpis.totalUnits)}개`} delta="+3.2%" up />
          <KpiCard icon={Wallet} label="재고 자산가치" value={`₩${fmt(kpis.inventoryValue)}`} delta="+1.1%" up />
          <KpiCard icon={AlertTriangle} label="재고 부족 알림" value={`${kpis.lowStockAlerts}건`} delta="-4건" up={false} />
          <KpiCard icon={Truck} label="진행중 발주" value={`${kpis.openPOs}건`} delta="+2건" up />

          {/* Trend chart - large */}
          <div className="col-span-1 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:col-span-2 lg:col-span-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold">입출고 & 재고 추이</h2>
                <p className="text-xs text-slate-400">최근 7일</p>
              </div>
              <TrendingUp className="text-violet-500" size={18} />
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend} margin={{ left: -20, right: 10 }}>
                  <defs>
                    <linearGradient id="inbound" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="outbound" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }}
                  />
                  <Area type="monotone" dataKey="inbound" name="입고" stroke="#8b5cf6" fill="url(#inbound)" strokeWidth={2} />
                  <Area type="monotone" dataKey="outbound" name="출고" stroke="#22d3ee" fill="url(#outbound)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category donut */}
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="font-semibold">카테고리별 재고 비중</h2>
            <div className="mt-2 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                  >
                    {categoryBreakdown.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-2 space-y-1.5">
              {categoryBreakdown.map((c, i) => (
                <li key={c.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                    {c.name}
                  </span>
                  <span className="font-medium text-slate-700">{fmt(c.value)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Warehouse utilization */}
          <div className="col-span-1 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:col-span-2">
            <h2 className="font-semibold">물류센터 가동률</h2>
            <div className="mt-4 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={warehouses} margin={{ left: -20, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="utilization" name="가동률" radius={[8, 8, 0, 0]} fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Low stock alert list */}
          <div className="col-span-1 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">재고 부족 품목</h2>
              <PackageSearch size={18} className="text-slate-400" />
            </div>
            <ul className="mt-3 divide-y divide-slate-100">
              {lowStock.map((p) => (
                <li key={p.sku} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.sku} · {p.warehouse}</p>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-1 text-xs font-semibold text-white"
                    style={{ background: statusColor[p.status] }}
                  >
                    {statusLabel[p.status]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  up,
}: {
  icon: typeof Boxes;
  label: string;
  value: string;
  delta: string;
  up: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-violet-50 p-2 text-violet-600">
          <Icon size={18} />
        </div>
        <span className={`text-xs font-semibold ${up ? 'text-emerald-500' : 'text-rose-500'}`}>{delta}</span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}
