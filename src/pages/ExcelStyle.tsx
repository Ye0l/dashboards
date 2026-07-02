import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products, warehouses, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const headers = ['품번', '품명', '카테고리', '창고', '현재고', '재주문점', '단가', '상태'];

const sheets = ['재고현황', '발주현황', '창고현황', 'Sheet4'];

function rowValues(p: (typeof products)[number]): string[] {
  return [p.sku, p.name, p.category, p.warehouse, fmt(p.onHand), fmt(p.reorderPoint), `₩${p.unitCost.toFixed(2)}`, statusLabel[p.status]];
}

export default function ExcelStyle() {
  const [sheet, setSheet] = useState(0);
  const [selected, setSelected] = useState<{ row: number; col: number }>({ row: 1, col: 0 });

  const total = products.reduce((s, p) => s + p.onHand, 0);
  const cellValue =
    selected.row === 0 ? (headers[selected.col] ?? '') : (rowValues(products[selected.row - 1])[selected.col] ?? '');

  return (
    <div className="min-h-screen bg-[#ece9d8] text-[12px] text-black" style={{ fontFamily: 'Calibri, Arial, sans-serif' }}>
      {/* title bar */}
      <div className="flex items-center justify-between bg-gradient-to-b from-[#3a7d3a] to-[#1e5c1e] px-2 py-1 text-white">
        <span className="text-sm font-bold">Microsoft Excel - 재고관리대장.xls</span>
        <Link to="/" className="border border-white/40 bg-[#c33] px-2 text-xs hover:bg-[#a22]">
          ✕ 닫기
        </Link>
      </div>

      {/* menu bar */}
      <div className="flex gap-3 border-b border-[#8f8b7f] bg-[#ece9d8] px-2 py-1 text-xs">
        {['파일(F)', '편집(E)', '보기(V)', '삽입(I)', '서식(O)', '도구(T)', '데이터(D)', '창(W)', '도움말(H)'].map((m) => (
          <span key={m} className="cursor-default hover:bg-[#3a7d3a] hover:text-white">
            {m}
          </span>
        ))}
      </div>

      {/* toolbar */}
      <div className="flex items-center gap-1 border-b border-[#8f8b7f] bg-[#f5f4ea] px-2 py-1.5">
        {['새로만들기', '열기', '저장', '인쇄', '자르기', '복사', '붙여넣기', '자동합계'].map((t) => (
          <button
            key={t}
            className="rounded-sm border border-[#b9b9b9] bg-gradient-to-b from-white to-[#dcdcdc] px-2 py-1 text-[11px] hover:from-[#eef4ff] hover:to-[#c6dcfb]"
          >
            {t}
          </button>
        ))}
      </div>

      {/* formula bar */}
      <div className="flex items-center gap-2 border-b border-[#8f8b7f] bg-white px-2 py-1 text-xs">
        <span className="w-16 rounded-sm border border-[#8f8f8f] bg-[#f5f4ea] px-1.5 py-0.5">
          {cols[selected.col]}{selected.row + 1}
        </span>
        <span className="italic text-[#555]">fx</span>
        <span className="flex-1 border border-[#8f8f8f] px-1.5 py-0.5">{cellValue}</span>
      </div>

      {/* grid */}
      <div className="overflow-auto" style={{ maxHeight: '62vh' }}>
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="sticky top-0 z-10 w-10 border border-[#8f8f8f] bg-[#e0e0e0]" />
              {cols.map((c) => (
                <th
                  key={c}
                  className="sticky top-0 z-10 min-w-[110px] border border-[#8f8f8f] bg-[#e0e0e0] px-2 py-1 text-center font-normal text-[#333]"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="sticky left-0 border border-[#8f8f8f] bg-[#e0e0e0] text-center font-normal text-[#333]">1</td>
              {headers.map((h, ci) => (
                <td
                  key={h}
                  onClick={() => setSelected({ row: 0, col: ci })}
                  className={`cursor-cell border border-[#8f8f8f] bg-[#d9ead3] px-2 py-1 font-bold ${
                    selected.row === 0 && selected.col === ci ? 'outline outline-2 outline-[#1e5c1e]' : ''
                  }`}
                >
                  {h} <span className="text-[#666]">▾</span>
                </td>
              ))}
            </tr>
            {products.map((p, ri) => (
              <tr key={p.sku}>
                <td className="sticky left-0 border border-[#8f8f8f] bg-[#e0e0e0] text-center font-normal text-[#333]">{ri + 2}</td>
                {rowValues(p).map(
                  (val, ci) => (
                    <td
                      key={ci}
                      onClick={() => setSelected({ row: ri + 1, col: ci })}
                      className={`cursor-cell border border-[#c7c7c7] px-2 py-1 ${ci >= 4 && ci <= 6 ? 'text-right' : ''} ${
                        selected.row === ri + 1 && selected.col === ci ? 'bg-[#cfe2f3] outline outline-2 outline-[#1e5c1e]' : 'bg-white'
                      }`}
                    >
                      {val}
                    </td>
                  ),
                )}
              </tr>
            ))}
            <tr>
              <td className="sticky left-0 border border-[#8f8f8f] bg-[#e0e0e0] text-center font-normal text-[#333]">
                {products.length + 2}
              </td>
              <td className="border border-[#8f8f8f] bg-[#fff2cc] px-2 py-1 font-bold" colSpan={4}>
                합계 (SUM)
              </td>
              <td className="border border-[#8f8f8f] bg-[#fff2cc] px-2 py-1 text-right font-bold">{fmt(total)}</td>
              <td className="border border-[#8f8f8f] bg-[#fff2cc]" colSpan={3} />
            </tr>
          </tbody>
        </table>
      </div>

      {/* mini summary panel below like a secondary range */}
      <div className="border-t border-[#8f8f8f] bg-white p-2 text-xs">
        <p className="mb-1 font-bold">■ 요약 (E1:F6 범위)</p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
          <span>총 SKU 수: <b>{fmt(kpis.totalSkus)}</b></span>
          <span>총 재고수량: <b>{fmt(kpis.totalUnits)}</b></span>
          <span>재고 자산가치: <b>₩{fmt(kpis.inventoryValue)}</b></span>
          <span>부족재고 건수: <b className="text-[#c00000]">{kpis.lowStockAlerts}</b></span>
          <span>진행중 발주: <b>{kpis.openPOs}</b></span>
          <span>평균 가동률: <b>{Math.round(warehouses.reduce((s, w) => s + w.utilization, 0) / warehouses.length)}%</b></span>
        </div>
      </div>

      {/* sheet tabs */}
      <div className="flex items-center gap-0.5 border-t border-[#8f8f8f] bg-[#ece9d8] px-2 py-1">
        {sheets.map((s, i) => (
          <button
            key={s}
            onClick={() => setSheet(i)}
            className={`rounded-t-sm border border-b-0 border-[#8f8f8f] px-3 py-1 text-xs ${
              i === sheet ? 'bg-white font-bold' : 'bg-[#d9d5c9] text-[#555]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between border-t border-[#8f8f8f] bg-[#ece9d8] px-2 py-1 text-[11px] text-[#555]">
        <span>준비</span>
        <span>
          합계: {fmt(total)} | 개수: {products.length} | NUM
        </span>
      </div>
    </div>
  );
}
