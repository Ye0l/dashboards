import { Link } from 'react-router-dom';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { ReactNode } from 'react';
import { products, warehouses, trend, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border border-[#8fa7c4] bg-white">
      <div className="border-b border-[#8fa7c4] bg-gradient-to-b from-[#5c85b4] to-[#3d6494] px-2.5 py-1.5 text-[13px] font-bold text-white">
        {title}
      </div>
      <div className="p-2.5">{children}</div>
    </div>
  );
}

const tabs = ['재고현황', '입출고내역', '발주관리', '창고관리', '통계'];

export default function CorporateIntranet() {
  return (
    <div className="min-h-screen bg-[#dbe4ee] text-[12px] text-[#22364a]" style={{ fontFamily: '"돋움", Dotum, Arial, sans-serif' }}>
      {/* header */}
      <div className="border-b-2 border-[#3d6494] bg-gradient-to-b from-[#2f5182] to-[#22364a] px-4 py-2.5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-white/20 font-bold">IN</div>
            <div>
              <p className="text-sm font-bold">통합 재고관리 인트라넷</p>
              <p className="text-[10px] text-[#b9cce4]">Integrated Inventory Management Intranet</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#cdd9e8]">
            <span>casiya03 님 (물류관리팀)</span>
            <span className="text-[#7d97b8]">|</span>
            <Link to="/" className="rounded-sm border border-[#5c85b4] bg-[#3d6494] px-2 py-1 text-white hover:bg-[#5c85b4]">
              목록으로
            </Link>
          </div>
        </div>
      </div>

      {/* tab strip */}
      <div className="border-b border-[#8fa7c4] bg-[#c3d3e6]">
        <div className="mx-auto flex max-w-6xl gap-0.5 px-4">
          {tabs.map((t, i) => (
            <span
              key={t}
              className={`cursor-pointer border border-b-0 px-4 py-1.5 text-[12px] ${
                i === 0 ? 'border-[#8fa7c4] bg-white font-bold text-[#22364a]' : 'border-transparent text-[#3d6494] hover:underline'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl p-4">
        {/* breadcrumb */}
        <p className="mb-3 text-[11px] text-[#4f6b88]">HOME &gt; 재고관리 &gt; <span className="font-bold text-[#22364a]">재고현황 조회</span></p>

        {/* KPI cells */}
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ['총 재고수량', fmt(kpis.totalUnits), '#3d6494'],
            ['재고 자산가치', `₩${fmt(kpis.inventoryValue)}`, '#2f7a4d'],
            ['부족재고', `${kpis.lowStockAlerts}건`, '#a83232'],
            ['진행 발주', `${kpis.openPOs}건`, '#8a5a1f'],
            ['회전율', `${kpis.turnoverRate}회`, '#3d6494'],
            ['평균 가동률', `${Math.round(warehouses.reduce((s, w) => s + w.utilization, 0) / warehouses.length)}%`, '#5a3d94'],
          ].map(([label, value, c], i) => (
            <div key={i} className="border border-[#8fa7c4] bg-white" style={{ borderTop: `3px solid ${c as string}` }}>
              <div className="px-2 pt-1.5 text-[10px] text-[#5a6b7d]">{label}</div>
              <div className="px-2 pb-1.5 text-base font-bold" style={{ color: c as string }}>{value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Box title="■ 일자별 입출고 추이">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend} margin={{ left: -20, right: 8 }}>
                  <CartesianGrid stroke="#e0e6ee" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#4f6b88' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#4f6b88' }} />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #8fa7c4', borderRadius: 0 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="linear" dataKey="inbound" name="입고" stroke="#3d6494" strokeWidth={2} dot={{ r: 2 }} />
                  <Line type="linear" dataKey="outbound" name="출고" stroke="#a83232" strokeWidth={2} dot={{ r: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Box>

          <Box title="■ 창고별 가동률">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={warehouses} margin={{ left: -20, right: 8 }}>
                  <CartesianGrid stroke="#e0e6ee" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#4f6b88' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#4f6b88' }} unit="%" />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #8fa7c4', borderRadius: 0 }} />
                  <Bar dataKey="utilization" name="가동률" fill="#5c85b4" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Box>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Box title="■ 품목별 재고 목록">
              <table className="w-full border-collapse text-[11px]">
                <thead>
                  <tr className="bg-[#eef3f9] text-[#22364a]">
                    {['품번', '품명', '카테고리', '창고', '현재고', '상태'].map((h) => (
                      <th key={h} className="border border-[#c6d5e6] px-2 py-1 text-left">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f3f7fb]'}>
                      <td className="border border-[#dce5ef] px-2 py-1">{p.sku}</td>
                      <td className="border border-[#dce5ef] px-2 py-1">{p.name}</td>
                      <td className="border border-[#dce5ef] px-2 py-1">{p.category}</td>
                      <td className="border border-[#dce5ef] px-2 py-1">{p.warehouse}</td>
                      <td className="border border-[#dce5ef] px-2 py-1 text-right">{fmt(p.onHand)}</td>
                      <td className="border border-[#dce5ef] px-2 py-1">{statusLabel[p.status]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Box>
          </div>

          <Box title="■ 발주 진행 현황">
            <table className="w-full text-[11px]">
              <tbody>
                {purchaseOrders.map((po) => (
                  <tr key={po.id} className="border-b border-[#e0e6ee] last:border-0">
                    <td className="py-1.5 font-bold text-[#3d6494]">{po.id}</td>
                    <td className="py-1.5">{po.supplier}</td>
                    <td className="py-1.5 text-right">{po.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        </div>
      </div>

      <div className="border-t border-[#8fa7c4] bg-[#c3d3e6] py-2 text-center text-[11px] text-[#4f6b88]">
        ⓒ 2026 통합 재고관리 인트라넷 · 물류관리팀 · 문의 내선 1234
      </div>
    </div>
  );
}
