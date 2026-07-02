import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { products, warehouses, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

function Raised({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} style={{ borderStyle: 'outset', borderWidth: 2, borderColor: '#dfdfdf', background: '#c0c0c0' }}>
      {children}
    </div>
  );
}

function Inset({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} style={{ borderStyle: 'inset', borderWidth: 2, borderColor: '#808080', background: 'white' }}>
      {children}
    </div>
  );
}

export default function Win98Classic() {
  return (
    <div className="min-h-screen bg-[#008080] p-6" style={{ fontFamily: '"MS Sans Serif", Tahoma, sans-serif' }}>
      <div className="mx-auto max-w-6xl" style={{ borderStyle: 'outset', borderWidth: 3, borderColor: '#dfdfdf', background: '#c0c0c0' }}>
        {/* title bar */}
        <div className="flex items-center justify-between bg-[#000080] px-1.5 py-1">
          <span className="text-sm font-bold text-white">재고관리.exe - [전체 재고 현황]</span>
          <div className="flex gap-1">
            {['_', '□'].map((s) => (
              <span
                key={s}
                className="flex h-4 w-4 items-center justify-center bg-[#c0c0c0] text-[11px] font-bold leading-none text-black"
                style={{ borderStyle: 'outset', borderWidth: 1, borderColor: '#dfdfdf' }}
              >
                {s}
              </span>
            ))}
            <Link
              to="/"
              className="flex h-4 w-4 items-center justify-center bg-[#c0c0c0] text-[11px] font-bold leading-none text-black"
              style={{ borderStyle: 'outset', borderWidth: 1, borderColor: '#dfdfdf' }}
            >
              ✕
            </Link>
          </div>
        </div>

        {/* menu bar */}
        <div className="flex gap-3 border-b border-[#808080] bg-[#c0c0c0] px-2 py-1 text-xs">
          {['파일(F)', '편집(E)', '보기(V)', '재고(I)', '도움말(H)'].map((m) => (
            <span key={m} className="cursor-default hover:bg-[#000080] hover:text-white">
              {m}
            </span>
          ))}
        </div>

        {/* toolbar */}
        <div className="flex gap-1 border-b border-[#808080] bg-[#c0c0c0] px-2 py-1.5">
          {['새 문서', '열기', '저장', '인쇄', '검색'].map((t) => (
            <button
              key={t}
              className="bg-[#c0c0c0] px-2 py-1 text-xs active:border-inset"
              style={{ borderStyle: 'outset', borderWidth: 2, borderColor: '#dfdfdf' }}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="p-3">
          {/* KPI as raised panels */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <Raised className="px-2 py-2">
              <p className="text-[11px] text-[#333]">총 SKU 수</p>
              <p className="text-base font-bold">{fmt(kpis.totalSkus)}</p>
            </Raised>
            <Raised className="px-2 py-2">
              <p className="text-[11px] text-[#333]">총 재고수량</p>
              <p className="text-base font-bold">{fmt(kpis.totalUnits)}</p>
            </Raised>
            <Raised className="px-2 py-2">
              <p className="text-[11px] text-[#333]">재고 자산가치</p>
              <p className="text-base font-bold">₩{fmt(kpis.inventoryValue)}</p>
            </Raised>
            <Raised className="px-2 py-2">
              <p className="text-[11px] text-[#333]">부족재고 건수</p>
              <p className="text-base font-bold text-[#c00000]">{kpis.lowStockAlerts}건</p>
            </Raised>
            <Raised className="px-2 py-2">
              <p className="text-[11px] text-[#333]">진행중 발주</p>
              <p className="text-base font-bold">{kpis.openPOs}건</p>
            </Raised>
            <Raised className="px-2 py-2">
              <p className="text-[11px] text-[#333]">재고회전율</p>
              <p className="text-base font-bold">{kpis.turnoverRate}회</p>
            </Raised>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
            {/* product list box */}
            <fieldset className="lg:col-span-2" style={{ borderStyle: 'groove', borderWidth: 2, borderColor: '#dfdfdf' }}>
              <legend className="px-1 text-xs font-bold">품목별 재고 목록</legend>
              <Inset className="m-1.5 max-h-80 overflow-auto">
                <table className="w-full border-collapse text-xs">
                  <thead className="sticky top-0">
                    <tr className="bg-[#c0c0c0]">
                      {['품번', '품명', '창고', '현재고', '상태'].map((h) => (
                        <th key={h} className="border border-[#808080] px-1.5 py-1 text-left">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#dcdcdc]'}>
                        <td className="border border-[#c0c0c0] px-1.5 py-1">{p.sku}</td>
                        <td className="border border-[#c0c0c0] px-1.5 py-1">{p.name}</td>
                        <td className="border border-[#c0c0c0] px-1.5 py-1">{p.warehouse}</td>
                        <td className="border border-[#c0c0c0] px-1.5 py-1 text-right">{fmt(p.onHand)}</td>
                        <td className="border border-[#c0c0c0] px-1.5 py-1 font-bold">{statusLabel[p.status]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Inset>
            </fieldset>

            <div className="flex flex-col gap-3">
              <fieldset style={{ borderStyle: 'groove', borderWidth: 2, borderColor: '#dfdfdf' }}>
                <legend className="px-1 text-xs font-bold">창고 가동률</legend>
                <div className="space-y-2 p-2">
                  {warehouses.map((w) => (
                    <div key={w.id}>
                      <div className="flex justify-between text-xs">
                        <span>{w.name}</span>
                        <span>{w.utilization}%</span>
                      </div>
                      <Inset className="h-4 w-full p-0.5">
                        <div className="h-full bg-[#000080]" style={{ width: `${w.utilization}%` }} />
                      </Inset>
                    </div>
                  ))}
                </div>
              </fieldset>

              <fieldset style={{ borderStyle: 'groove', borderWidth: 2, borderColor: '#dfdfdf' }}>
                <legend className="px-1 text-xs font-bold">발주 목록</legend>
                <div className="p-2 text-xs">
                  {purchaseOrders.map((po) => (
                    <div key={po.id} className="flex items-center justify-between border-b border-[#a0a0a0] py-1 last:border-0">
                      <span>{po.id}</span>
                      <span>{po.supplier}</span>
                      <span className="font-bold">{po.status}</span>
                    </div>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>
        </div>

        {/* status bar */}
        <div className="flex gap-1 border-t border-[#808080] p-1">
          <Inset className="flex-1 px-2 py-0.5 text-xs">준비</Inset>
          <Inset className="w-40 px-2 py-0.5 text-xs">레코드 {products.length}건</Inset>
          <Inset className="w-32 px-2 py-0.5 text-xs">2026-07-02</Inset>
        </div>
      </div>
    </div>
  );
}
