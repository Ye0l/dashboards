import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { products, warehouses, categoryBreakdown, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const RETRO = ['#1f3a6e', '#8c2f2f', '#5a6b1f', '#2f6b6b', '#6b4a1f'];

export default function RetroBi() {
  return (
    <div className="min-h-screen bg-[#d9d6cc] p-4 text-[13px] text-[#222]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
      <div className="mx-auto max-w-6xl border border-[#8a8676] bg-[#efeee7] shadow-[3px_3px_0_#b3b0a4]">
        {/* report header band */}
        <div className="flex items-end justify-between border-b-4 border-double border-[#1f3a6e] bg-[#e5e3da] px-5 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8c2f2f]">Enterprise Reporting</p>
            <h1 className="text-2xl font-bold text-[#1f3a6e]">재고 종합 분석 리포트</h1>
            <p className="mt-0.5 text-xs text-[#555]">Report ID: INV-SUMMARY-2026 &nbsp;|&nbsp; 생성일 2026-07-02 &nbsp;|&nbsp; Page 1 of 1</p>
          </div>
          <Link to="/" className="text-xs text-[#1f3a6e] underline">
            ← 목록
          </Link>
        </div>

        <div className="p-5">
          {/* KPI band - beveled inset cells */}
          <div className="grid grid-cols-2 border border-[#a09c8c] sm:grid-cols-3 lg:grid-cols-6">
            {[
              ['총 품목수', fmt(kpis.totalSkus)],
              ['총 재고수량', fmt(kpis.totalUnits)],
              ['재고 자산가치', `₩${fmt(kpis.inventoryValue)}`],
              ['부족재고', `${kpis.lowStockAlerts}`],
              ['진행 발주', `${kpis.openPOs}`],
              ['재고회전율', `${kpis.turnoverRate}`],
            ].map(([label, value], i) => (
              <div key={i} className="border border-[#c7c3b3] bg-[#f6f5ef] px-3 py-2" style={{ boxShadow: 'inset 1px 1px 0 #fff, inset -1px -1px 0 #cbc7b7' }}>
                <p className="text-[11px] text-[#6b6b6b]">{label}</p>
                <p className="text-lg font-bold text-[#1f3a6e]">{value}</p>
              </div>
            ))}
          </div>

          {/* two charts */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="border border-[#a09c8c] bg-white">
              <h2 className="border-b border-[#a09c8c] bg-[#1f3a6e] px-3 py-1.5 text-sm font-bold text-white">
                Exhibit 1. 창고별 가동률
              </h2>
              <div className="h-56 p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={warehouses} margin={{ left: -18, right: 8 }}>
                    <CartesianGrid stroke="#d8d5c8" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#444' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#444' }} unit="%" />
                    <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #8a8676', borderRadius: 0 }} />
                    <Bar dataKey="utilization" name="가동률(%)" fill="#1f3a6e" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="border border-[#a09c8c] bg-white">
              <h2 className="border-b border-[#a09c8c] bg-[#8c2f2f] px-3 py-1.5 text-sm font-bold text-white">
                Exhibit 2. 카테고리별 재고 구성
              </h2>
              <div className="h-56 p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryBreakdown} dataKey="value" nameKey="name" outerRadius={80} label={{ fontSize: 11 }}>
                      {categoryBreakdown.map((_, i) => (
                        <Cell key={i} fill={RETRO[i % RETRO.length]} />
                      ))}
                    </Pie>
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #8a8676', borderRadius: 0 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* data table */}
          <section className="mt-5 border border-[#a09c8c] bg-white">
            <h2 className="border-b border-[#a09c8c] bg-[#5a6b1f] px-3 py-1.5 text-sm font-bold text-white">
              Table 1. 품목별 재고 상세 내역
            </h2>
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-[#e5e3da] text-[#333]">
                  {['품번', '품명', '카테고리', '창고', '현재고', '재주문점', '단가', '금액', '상태'].map((h) => (
                    <th key={h} className="border border-[#c7c3b3] px-2 py-1 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f4f3ec]'}>
                    <td className="border border-[#dcd9cc] px-2 py-1">{p.sku}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{p.name}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{p.category}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{p.warehouse}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1 text-right">{fmt(p.onHand)}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1 text-right">{fmt(p.reorderPoint)}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1 text-right">₩{p.unitCost.toFixed(2)}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1 text-right">₩{fmt(p.onHand * p.unitCost)}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{statusLabel[p.status]}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#e5e3da] font-bold">
                  <td colSpan={7} className="border border-[#c7c3b3] px-2 py-1 text-right">총 재고 자산가치</td>
                  <td className="border border-[#c7c3b3] px-2 py-1 text-right">₩{fmt(products.reduce((s, p) => s + p.onHand * p.unitCost, 0))}</td>
                  <td className="border border-[#c7c3b3]" />
                </tr>
              </tfoot>
            </table>
          </section>

          {/* footnote + PO summary */}
          <section className="mt-5 border border-[#a09c8c] bg-white">
            <h2 className="border-b border-[#a09c8c] bg-[#2f6b6b] px-3 py-1.5 text-sm font-bold text-white">
              Table 2. 발주 진행 요약
            </h2>
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-[#e5e3da]">
                  {['발주번호', '공급업체', '품목수', '상태', '입고예정', '금액'].map((h) => (
                    <th key={h} className="border border-[#c7c3b3] px-2 py-1 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {purchaseOrders.map((po, i) => (
                  <tr key={po.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f4f3ec]'}>
                    <td className="border border-[#dcd9cc] px-2 py-1">{po.id}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{po.supplier}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1 text-right">{po.items}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{po.status}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1">{po.eta}</td>
                    <td className="border border-[#dcd9cc] px-2 py-1 text-right">₩{fmt(po.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <p className="mt-4 border-t border-[#a09c8c] pt-2 text-[11px] italic text-[#777]">
            * 본 리포트는 목업 데이터로 생성되었습니다. Confidential — Internal Use Only.
          </p>
        </div>
      </div>
    </div>
  );
}
