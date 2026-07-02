import { Link } from 'react-router-dom';
import { products, warehouses, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const fKeys = [
  ['F1', '조회'],
  ['F2', '입고'],
  ['F3', '출고'],
  ['F4', '발주'],
  ['F5', '재계산'],
  ['F6', '인쇄'],
  ['F9', '메뉴'],
  ['F10', '종료'],
];

export default function DosTerminal() {
  return (
    <div className="min-h-screen bg-[#0000aa] p-4 font-mono text-[15px] leading-tight text-[#f0f0f0]" style={{ letterSpacing: 0 }}>
      <div className="mx-auto max-w-5xl">
        {/* title box */}
        <div className="border-4 border-double border-white px-3 py-1.5 text-center">
          <p className="font-bold text-yellow-300">◆ 창고재고관리 시스템 Ver 3.20 (DOS) ◆ INVENTORY MANAGEMENT SYSTEM ◆</p>
        </div>

        {/* top bar: menu selection */}
        <div className="mt-2 flex items-center justify-between border-2 border-white bg-[#0000aa] px-2 py-1">
          <div className="flex gap-4 text-cyan-300">
            <span className="bg-cyan-600 px-1 text-black">재고조회</span>
            <span>입출고등록</span>
            <span>발주관리</span>
            <span>창고현황</span>
            <span>마감처리</span>
          </div>
          <Link to="/" className="bg-white px-2 text-[#0000aa] hover:bg-yellow-300">
            [ESC 목록]
          </Link>
        </div>

        {/* KPI line - old style single row summary */}
        <div className="mt-2 grid grid-cols-2 gap-2 border-2 border-white p-2 sm:grid-cols-3 lg:grid-cols-6">
          <DosField label="총품목수" value={fmt(kpis.totalSkus)} />
          <DosField label="총재고량" value={fmt(kpis.totalUnits)} />
          <DosField label="재고금액" value={fmt(kpis.inventoryValue)} />
          <DosField label="부족건수" value={String(kpis.lowStockAlerts)} alert />
          <DosField label="발주진행" value={String(kpis.openPOs)} />
          <DosField label="회전율" value={`${kpis.turnoverRate}`} />
        </div>

        {/* main product grid, box drawn */}
        <div className="mt-2 border-2 border-white">
          <div className="bg-white px-2 py-0.5 font-bold text-[#0000aa]">
            품목별 재고현황 조회 (PROD-INV-001) ................................ PAGE 1/1
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-cyan-700 text-white">
                <th className="border border-cyan-300 px-2 py-1 text-left">품번</th>
                <th className="border border-cyan-300 px-2 py-1 text-left">품명</th>
                <th className="border border-cyan-300 px-2 py-1 text-left">창고</th>
                <th className="border border-cyan-300 px-2 py-1 text-right">현재고</th>
                <th className="border border-cyan-300 px-2 py-1 text-right">발주점</th>
                <th className="border border-cyan-300 px-2 py-1 text-left">상태</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr key={p.sku} className={i % 2 === 0 ? 'bg-[#0000aa]' : 'bg-[#000088]'}>
                  <td className="border border-[#3333cc] px-2 py-1 text-yellow-200">{p.sku}</td>
                  <td className="border border-[#3333cc] px-2 py-1">{p.name}</td>
                  <td className="border border-[#3333cc] px-2 py-1 text-cyan-200">{p.warehouse}</td>
                  <td className="border border-[#3333cc] px-2 py-1 text-right">{fmt(p.onHand)}</td>
                  <td className="border border-[#3333cc] px-2 py-1 text-right">{fmt(p.reorderPoint)}</td>
                  <td className="border border-[#3333cc] px-2 py-1 font-bold text-white">
                    {p.status === 'out-of-stock' || p.status === 'low-stock' ? (
                      <span className="bg-red-600 px-1">{statusLabel[p.status]}</span>
                    ) : (
                      <span>{statusLabel[p.status]}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-2 grid grid-cols-1 gap-2 lg:grid-cols-2">
          <div className="border-2 border-white">
            <div className="bg-white px-2 py-0.5 font-bold text-[#0000aa]">창고별 가동률 (WH-STAT-002)</div>
            <div className="space-y-1 p-2">
              {warehouses.map((w) => (
                <div key={w.id} className="flex items-center gap-2">
                  <span className="w-28 text-cyan-200">{w.name}</span>
                  <span className="text-yellow-300">
                    [{'#'.repeat(Math.round(w.utilization / 5))}
                    {'.'.repeat(20 - Math.round(w.utilization / 5))}]
                  </span>
                  <span>{w.utilization}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border-2 border-white">
            <div className="bg-white px-2 py-0.5 font-bold text-[#0000aa]">발주 현황 (PO-STAT-003)</div>
            <div className="p-2">
              {purchaseOrders.map((po) => (
                <div key={po.id} className="flex justify-between border-b border-[#3333cc] py-1 last:border-0">
                  <span className="text-yellow-200">{po.id}</span>
                  <span className="text-cyan-200">{po.supplier}</span>
                  <span>{po.status.toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* function key footer */}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-2 border-white bg-[#0000aa] px-2 py-1">
          {fKeys.map(([key, label]) => (
            <span key={key}>
              <span className="bg-white px-1 text-[#0000aa]">{key}</span> {label}
            </span>
          ))}
        </div>
        <p className="mt-1 animate-pulse text-center text-cyan-300">_ 명령을 입력하세요 (COMMAND READY)</p>
      </div>
    </div>
  );
}

function DosField({ label, value, alert }: { label: string; value: string; alert?: boolean }) {
  return (
    <div>
      <span className="text-cyan-300">{label}: </span>
      <span className={`font-bold ${alert ? 'bg-red-600 px-1 text-white' : 'text-yellow-300'}`}>{value}</span>
    </div>
  );
}
