import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { products, warehouses, purchaseOrders, kpis, statusLabel, statusColor } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

function Panel({ title, color, children }: { title: string; color: string; children: ReactNode }) {
  return (
    <table className="w-full border border-[#5a6b8c] bg-white" cellPadding={0} cellSpacing={0}>
      <tbody>
        <tr>
          <td className="px-2 py-1 text-sm font-bold text-white" style={{ background: color }}>
            :: {title}
          </td>
        </tr>
        <tr>
          <td className="p-2 align-top">{children}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default function RetroWeb() {
  return (
    <div className="min-h-screen bg-[#6b8cae] p-3 text-[13px] text-[#00224a]" style={{ fontFamily: 'Verdana, Arial, sans-serif' }}>
      <div className="mx-auto max-w-5xl border-2 border-[#00224a] bg-[#dfe7f0]">
        {/* banner */}
        <div className="bg-gradient-to-r from-[#00224a] via-[#1e4f8c] to-[#00224a] px-4 py-3 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold" style={{ textShadow: '1px 1px 0 #000' }}>
                ★ 재고관리 포털 시스템 ★
              </h1>
              <p className="text-[11px] text-[#b9d0ee]">WAREHOUSE INVENTORY PORTAL v1.0 — Best viewed at 1024x768</p>
            </div>
            <Link to="/" className="border border-white bg-[#1e4f8c] px-2 py-1 text-xs text-white hover:bg-white hover:text-[#00224a]">
              [목록]
            </Link>
          </div>
        </div>

        {/* nav bar */}
        <div className="flex flex-wrap gap-0.5 border-y border-[#00224a] bg-[#c3d3e6] px-2 py-1 text-xs">
          {['홈', '재고조회', '입출고', '발주관리', '창고현황', '보고서', '환경설정'].map((m, i) => (
            <span key={m} className={`cursor-pointer px-2 py-0.5 ${i === 1 ? 'bg-[#00224a] text-white' : 'text-[#00224a] underline hover:bg-[#a9bfd9]'}`}>
              {m}
            </span>
          ))}
        </div>

        {/* marquee-ish notice */}
        <div className="border-b border-[#00224a] bg-[#fffbe6] px-2 py-1 text-xs text-[#8c2f2f]">
          📢 공지: 재고 실사 마감은 매월 말일입니다. 부족재고 {kpis.lowStockAlerts}건 확인 요망!
        </div>

        <div className="p-3">
          {/* KPI as bordered cells */}
          <table className="mb-3 w-full border-collapse text-center">
            <tbody>
              <tr>
                {[
                  ['총 재고수량', fmt(kpis.totalUnits), '#1e4f8c'],
                  ['재고 자산가치', `₩${fmt(kpis.inventoryValue)}`, '#2f6b2f'],
                  ['부족재고', `${kpis.lowStockAlerts}건`, '#8c2f2f'],
                  ['진행 발주', `${kpis.openPOs}건`, '#6b4a1f'],
                ].map(([label, value, c], i) => (
                  <td key={i} className="border-2 border-[#00224a] bg-white p-2" style={{ borderStyle: 'outset' }}>
                    <div className="text-[11px] text-[#555]">{label}</div>
                    <div className="text-lg font-bold" style={{ color: c as string }}>{value}</div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Panel title="품목별 재고 현황" color="#1e4f8c">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#c3d3e6]">
                      {['품번', '품명', '창고', '현재고', '상태'].map((h) => (
                        <th key={h} className="border border-[#9ab0cc] px-1.5 py-1 text-left">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#eef3f9]'}>
                        <td className="border border-[#d5deea] px-1.5 py-1"><span className="text-[#1e4f8c] underline">{p.sku}</span></td>
                        <td className="border border-[#d5deea] px-1.5 py-1">{p.name}</td>
                        <td className="border border-[#d5deea] px-1.5 py-1">{p.warehouse}</td>
                        <td className="border border-[#d5deea] px-1.5 py-1 text-right">{fmt(p.onHand)}</td>
                        <td className="border border-[#d5deea] px-1.5 py-1 font-bold" style={{ color: statusColor[p.status] }}>
                          ● {statusLabel[p.status]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Panel>
            </div>

            <div className="flex flex-col gap-3">
              <Panel title="창고 가동률" color="#2f6b2f">
                <table className="w-full text-xs">
                  <tbody>
                    {warehouses.map((w) => (
                      <tr key={w.id}>
                        <td className="py-1 pr-2">{w.name}</td>
                        <td className="w-full py-1">
                          <div className="h-3.5 w-full border border-[#5a6b8c] bg-white">
                            <div className="h-full bg-[#2f6b2f]" style={{ width: `${w.utilization}%` }} />
                          </div>
                        </td>
                        <td className="py-1 pl-2 text-right font-bold">{w.utilization}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Panel>

              <Panel title="최근 발주" color="#6b4a1f">
                <table className="w-full text-xs">
                  <tbody>
                    {purchaseOrders.map((po) => (
                      <tr key={po.id} className="border-b border-[#e0e0e0] last:border-0">
                        <td className="py-1 text-[#1e4f8c] underline">{po.id}</td>
                        <td className="py-1">{po.supplier}</td>
                        <td className="py-1 text-right font-bold">{po.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Panel>
            </div>
          </div>
        </div>

        {/* footer */}
        <div className="border-t border-[#00224a] bg-[#c3d3e6] px-3 py-2 text-center text-[11px] text-[#00224a]">
          Copyright © 2026 재고관리 포털. All Rights Reserved. &nbsp;|&nbsp; 방문자수: 001,284,592 &nbsp;|&nbsp; 최종 업데이트: 2026-07-02 09:41
        </div>
      </div>
    </div>
  );
}
