import { Link } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Cell } from 'recharts';
import { products, warehouses, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

export default function PrintReport() {
  return (
    <div className="min-h-screen bg-[#8a8a8a] py-8 print:bg-white">
      {/* paper sheet */}
      <div className="mx-auto max-w-4xl bg-white px-12 py-10 text-black shadow-xl" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
        <div className="mb-2 flex justify-end">
          <Link to="/" className="text-xs text-black underline">← 목록</Link>
        </div>

        {/* letterhead */}
        <div className="border-b-2 border-black pb-3 text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-black">Warehouse Operations Division</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">재 고 현 황 보 고 서</h1>
          <p className="mt-1 text-sm text-[#333]">Monthly Inventory Status Report</p>
        </div>

        <div className="mt-3 flex justify-between border-b border-black pb-2 text-xs text-[#333]">
          <span>문서번호: INV-RPT-2026-07</span>
          <span>작성일: 2026년 7월 2일</span>
          <span>작성자: casiya03</span>
        </div>

        {/* summary paragraph */}
        <p className="mt-5 text-[15px] leading-relaxed">
          <span className="font-bold">1. 개요.</span> 본 보고서는 2026년 7월 2일 기준 전 물류센터의 재고 현황을 요약한 것이다.
          현재 총 <span className="font-bold">{fmt(kpis.totalUnits)}</span>개의 재고를 보유하고 있으며, 재고 자산가치는
          <span className="font-bold"> ₩{fmt(kpis.inventoryValue)}</span>으로 집계되었다. 재고 부족 품목은
          <span className="font-bold"> {kpis.lowStockAlerts}</span>건, 진행 중인 발주는 <span className="font-bold">{kpis.openPOs}</span>건이다.
        </p>

        {/* summary figures table */}
        <div className="mt-5">
          <p className="mb-2 text-[15px] font-bold">2. 주요 지표</p>
          <table className="w-full border-collapse text-sm">
            <tbody>
              {[
                ['총 품목수', fmt(kpis.totalSkus), '재고 자산가치', `₩${fmt(kpis.inventoryValue)}`],
                ['총 재고수량', fmt(kpis.totalUnits), '재고회전율', `${kpis.turnoverRate} 회/월`],
                ['부족재고 건수', `${kpis.lowStockAlerts} 건`, '진행중 발주', `${kpis.openPOs} 건`],
              ].map((row, i) => (
                <tr key={i}>
                  <th className="w-1/4 border border-black bg-[#eee] px-3 py-1.5 text-left font-semibold">{row[0]}</th>
                  <td className="w-1/4 border border-black px-3 py-1.5 text-right">{row[1]}</td>
                  <th className="w-1/4 border border-black bg-[#eee] px-3 py-1.5 text-left font-semibold">{row[2]}</th>
                  <td className="w-1/4 border border-black px-3 py-1.5 text-right">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* grayscale chart */}
        <div className="mt-6">
          <p className="mb-2 text-[15px] font-bold">3. 창고별 가동률</p>
          <div className="h-52 border border-black p-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={warehouses} margin={{ left: -18, right: 8 }}>
                <CartesianGrid stroke="#ccc" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#000' }} />
                <YAxis tick={{ fontSize: 11, fill: '#000' }} unit="%" />
                <Bar dataKey="utilization" name="가동률">
                  {warehouses.map((_, i) => (
                    <Cell key={i} fill={['#111', '#444', '#777', '#aaa'][i % 4]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-1 text-center text-[11px] italic text-[#333]">[그림 1] 물류센터별 가동률 (단위: %)</p>
        </div>

        {/* detail table */}
        <div className="mt-6">
          <p className="mb-2 text-[15px] font-bold">4. 품목별 상세 내역</p>
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                {['품번', '품명', '창고', '현재고', '재주문점', '단가', '상태'].map((h) => (
                  <th key={h} className="border border-black bg-[#eee] px-2 py-1 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.sku}>
                  <td className="border border-black px-2 py-1">{p.sku}</td>
                  <td className="border border-black px-2 py-1">{p.name}</td>
                  <td className="border border-black px-2 py-1">{p.warehouse}</td>
                  <td className="border border-black px-2 py-1 text-right">{fmt(p.onHand)}</td>
                  <td className="border border-black px-2 py-1 text-right">{fmt(p.reorderPoint)}</td>
                  <td className="border border-black px-2 py-1 text-right">₩{p.unitCost.toFixed(2)}</td>
                  <td className="border border-black px-2 py-1">{statusLabel[p.status]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PO note */}
        <div className="mt-6">
          <p className="mb-2 text-[15px] font-bold">5. 발주 진행 현황</p>
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                {['발주번호', '공급업체', '품목수', '상태', '입고예정', '금액'].map((h) => (
                  <th key={h} className="border border-black bg-[#eee] px-2 py-1 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {purchaseOrders.map((po) => (
                <tr key={po.id}>
                  <td className="border border-black px-2 py-1">{po.id}</td>
                  <td className="border border-black px-2 py-1">{po.supplier}</td>
                  <td className="border border-black px-2 py-1 text-right">{po.items}</td>
                  <td className="border border-black px-2 py-1">{po.status}</td>
                  <td className="border border-black px-2 py-1">{po.eta}</td>
                  <td className="border border-black px-2 py-1 text-right">₩{fmt(po.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex items-end justify-between border-t border-black pt-3 text-xs text-[#333]">
          <span>— 이 하 여 백 —</span>
          <span>1 / 1</span>
        </div>
      </div>
    </div>
  );
}
