import { Link } from 'react-router-dom';
import { ArrowLeft, Activity, Radar, Boxes, ShieldAlert, Zap } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  Tooltip,
  XAxis,
  Cell,
} from 'recharts';
import { products, warehouses, trend, purchaseOrders, statusColor, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const poStatusColor: Record<string, string> = {
  pending: '#facc15',
  'in-transit': '#22d3ee',
  received: '#4ade80',
  delayed: '#f87171',
};

export default function DarkCommand() {
  return (
    <div className="min-h-screen bg-[#05070d] font-mono text-slate-200">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-cyan-400">
            <ArrowLeft size={16} /> SAMPLE_INDEX
          </Link>
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            LIVE · WMS-SYNC OK
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Radar className="text-cyan-400" size={26} />
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">WAREHOUSE COMMAND CENTER</h1>
            <p className="text-xs text-slate-500">전 지역 창고 실시간 재고 / 입출고 모니터링</p>
          </div>
        </div>

        {/* Top stat strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat icon={Boxes} label="TOTAL UNITS" value={fmt(products.reduce((s, p) => s + p.onHand, 0) * 12)} glow="cyan" />
          <Stat icon={Activity} label="THROUGHPUT/DAY" value="1,842" glow="emerald" />
          <Stat icon={ShieldAlert} label="CRITICAL SKUs" value={String(products.filter((p) => p.status === 'out-of-stock').length)} glow="rose" />
          <Stat icon={Zap} label="AVG PICK TIME" value="2.4m" glow="violet" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Trend line */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Inbound / Outbound Flow</h2>
              <span className="text-[10px] text-slate-600">last 7 cycles</span>
            </div>
            <div className="mt-3 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend}>
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#475569' }} axisLine={{ stroke: '#1e293b' }} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 6, fontSize: 11 }}
                    labelStyle={{ color: '#94a3b8' }}
                  />
                  <Line type="monotone" dataKey="inbound" name="IN" stroke="#22d3ee" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="outbound" name="OUT" stroke="#f472b6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Radial utilization */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Node Utilization</h2>
            <div className="mt-1 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  data={warehouses}
                  innerRadius="20%"
                  outerRadius="100%"
                  startAngle={90}
                  endAngle={-270}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                  <RadialBar background dataKey="utilization" cornerRadius={4}>
                    {warehouses.map((w, i) => (
                      <Cell key={w.id} fill={['#22d3ee', '#a78bfa', '#f472b6', '#4ade80'][i % 4]} />
                    ))}
                  </RadialBar>
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', fontSize: 11 }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-1 text-[11px]">
              {warehouses.map((w, i) => (
                <li key={w.id} className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: ['#22d3ee', '#a78bfa', '#f472b6', '#4ade80'][i % 4] }}
                    />
                    {w.name}
                  </span>
                  <span className="text-slate-300">{w.utilization}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* SKU table */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">SKU Status Feed</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500">
                    <th className="pb-2 pr-3 font-medium">SKU</th>
                    <th className="pb-2 pr-3 font-medium">NAME</th>
                    <th className="pb-2 pr-3 font-medium">NODE</th>
                    <th className="pb-2 pr-3 font-medium text-right">ON HAND</th>
                    <th className="pb-2 font-medium text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.sku} className="border-b border-slate-900/80">
                      <td className="py-2 pr-3 text-slate-400">{p.sku}</td>
                      <td className="py-2 pr-3 text-slate-200">{p.name}</td>
                      <td className="py-2 pr-3 text-slate-500">{p.warehouse}</td>
                      <td className="py-2 pr-3 text-right text-slate-300">{fmt(p.onHand)}</td>
                      <td className="py-2 text-right">
                        <span
                          className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
                          style={{ color: statusColor[p.status], background: `${statusColor[p.status]}20` }}
                        >
                          {statusLabel[p.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PO feed */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Purchase Order Feed</h2>
            <ul className="mt-3 space-y-2.5">
              {purchaseOrders.map((po) => (
                <li key={po.id} className="flex items-center justify-between rounded border border-slate-900 bg-black/30 px-2.5 py-2 text-[11px]">
                  <div>
                    <p className="text-slate-200">{po.id}</p>
                    <p className="text-slate-500">{po.supplier} · ETA {po.eta}</p>
                  </div>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase"
                    style={{ color: poStatusColor[po.status], background: `${poStatusColor[po.status]}20` }}
                  >
                    {po.status}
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

function Stat({
  icon: Icon,
  label,
  value,
  glow,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
  glow: 'cyan' | 'emerald' | 'rose' | 'violet';
}) {
  const glowMap = {
    cyan: 'text-cyan-400 shadow-cyan-500/20',
    emerald: 'text-emerald-400 shadow-emerald-500/20',
    rose: 'text-rose-400 shadow-rose-500/20',
    violet: 'text-violet-400 shadow-violet-500/20',
  } as const;
  return (
    <div className={`rounded-lg border border-slate-800 bg-slate-950/60 p-4 shadow-lg ${glowMap[glow]}`}>
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-500">
        <Icon size={14} className={glowMap[glow].split(' ')[0]} />
        {label}
      </div>
      <p className="mt-2 text-xl font-bold text-white">{value}</p>
    </div>
  );
}
