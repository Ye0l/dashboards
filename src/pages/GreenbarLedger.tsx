import { Link } from 'react-router-dom';
import { products, warehouses, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

function pad(s: string | number, len: number, right = false) {
  const str = String(s);
  if (str.length >= len) return str.slice(0, len);
  const fill = ' '.repeat(len - str.length);
  return right ? fill + str : str + fill;
}

export default function GreenbarLedger() {
  return (
    <div className="min-h-screen bg-[#e8e6dd] p-6 font-mono text-[13px] text-[#1a2b1a]">
      <div className="mx-auto flex max-w-5xl overflow-hidden rounded-sm border border-[#9aa88f] bg-white shadow-md">
        {/* tractor-feed holes */}
        <div className="flex w-6 flex-col items-center gap-3 border-r border-dashed border-[#c3ccbb] bg-[#f3f5ef] py-4">
          {Array.from({ length: 30 }).map((_, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full border border-[#b9c3ad] bg-white" />
          ))}
        </div>

        <div className="flex-1 p-5">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-lg font-bold tracking-tight">재고 원장 &nbsp;/&nbsp; INVENTORY LEDGER</h1>
              <p className="text-xs text-[#4a5a4a]">RUN DATE 2026-07-02 &nbsp; PAGE 001 &nbsp; ACCT: WH-INVENTORY</p>
            </div>
            <Link to="/" className="text-xs text-[#2f6b2f] underline">← 목록</Link>
          </div>

          <div className="my-3 border-y-2 border-[#1a2b1a] py-1 text-xs">
            <pre className="overflow-x-auto whitespace-pre">{`* * *  S U M M A R Y  * * *   총품목 ${fmt(kpis.totalSkus)}   총수량 ${fmt(kpis.totalUnits)}   자산 W${fmt(kpis.inventoryValue)}   부족 ${kpis.lowStockAlerts}   발주 ${kpis.openPOs}   회전 ${kpis.turnoverRate}`}</pre>
          </div>

          {/* greenbar table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b-2 border-[#1a2b1a] text-left">
                  <th className="py-1 pr-3">품번</th>
                  <th className="py-1 pr-3">품명</th>
                  <th className="py-1 pr-3">창고</th>
                  <th className="py-1 pr-3 text-right">현재고</th>
                  <th className="py-1 pr-3 text-right">가용</th>
                  <th className="py-1 pr-3 text-right">단가</th>
                  <th className="py-1 pr-3 text-right">평가액</th>
                  <th className="py-1">상태</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.sku} className={i % 2 === 1 ? 'bg-[#d7ead0]' : 'bg-white'}>
                    <td className="py-1 pr-3">{p.sku}</td>
                    <td className="py-1 pr-3">{p.name}</td>
                    <td className="py-1 pr-3">{p.warehouse}</td>
                    <td className="py-1 pr-3 text-right">{fmt(p.onHand)}</td>
                    <td className="py-1 pr-3 text-right">{fmt(p.onHand - p.reserved)}</td>
                    <td className="py-1 pr-3 text-right">{p.unitCost.toFixed(2)}</td>
                    <td className="py-1 pr-3 text-right">{fmt(p.onHand * p.unitCost)}</td>
                    <td className="py-1">{statusLabel[p.status]}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#1a2b1a] font-bold">
                  <td className="py-1 pr-3" colSpan={3}>TOTAL</td>
                  <td className="py-1 pr-3 text-right">{fmt(products.reduce((s, p) => s + p.onHand, 0))}</td>
                  <td className="py-1 pr-3 text-right">{fmt(products.reduce((s, p) => s + (p.onHand - p.reserved), 0))}</td>
                  <td className="py-1 pr-3" />
                  <td className="py-1 pr-3 text-right">{fmt(products.reduce((s, p) => s + p.onHand * p.unitCost, 0))}</td>
                  <td className="py-1" />
                </tr>
              </tfoot>
            </table>
          </div>

          {/* warehouse utilization as ASCII bars */}
          <div className="mt-5 border-t-2 border-dotted border-[#1a2b1a] pt-3">
            <p className="mb-1 font-bold">창고별 가동률 / WAREHOUSE UTILIZATION</p>
            <pre className="overflow-x-auto whitespace-pre text-xs leading-relaxed">
{warehouses
  .map(
    (w) =>
      `${pad(w.name, 16)} ${pad(w.utilization + '%', 5, true)}  |${'█'.repeat(Math.round(w.utilization / 3))}${'·'.repeat(34 - Math.round(w.utilization / 3))}|`,
  )
  .join('\n')}
            </pre>
          </div>

          <p className="mt-4 text-[11px] text-[#4a5a4a]">-- END OF REPORT --  (목업 데이터)</p>
        </div>
      </div>
    </div>
  );
}
