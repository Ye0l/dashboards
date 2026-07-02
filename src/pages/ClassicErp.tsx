import { Link } from 'react-router-dom';
import { products, warehouses, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const statusBg: Record<string, string> = {
  'in-stock': '#d4f0d4',
  'low-stock': '#fdf1c7',
  'out-of-stock': '#fbd7d7',
  overstock: '#d6e6fb',
};

export default function ClassicErp() {
  return (
    <div className="font-classic min-h-screen bg-[#ece9d8] text-[13px] text-black">
      {/* window title bar */}
      <div className="flex items-center justify-between bg-gradient-to-b from-[#3f81dc] via-[#2d5fbd] to-[#1c47a8] px-2 py-1 text-white shadow">
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-sm bg-white/20 text-[10px] font-bold">
            IMS
          </div>
          <span className="text-[13px] font-bold">Inventory Management System — [재고 현황 조회] v2.3.1</span>
        </div>
        <Link
          to="/"
          className="rounded-sm border border-white/40 bg-[#d94f4f] px-2 py-0.5 text-xs font-bold hover:bg-[#c33]"
        >
          ✕ 닫기
        </Link>
      </div>

      {/* menu bar */}
      <div className="flex gap-4 border-b border-[#8f8f8f] bg-[#ece9d8] px-3 py-1 text-xs">
        {['파일(F)', '편집(E)', '보기(V)', '재고관리(I)', '발주관리(P)', '보고서(R)', '도움말(H)'].map((m) => (
          <span key={m} className="cursor-default hover:bg-[#3f81dc] hover:text-white px-1">
            {m}
          </span>
        ))}
      </div>

      {/* toolbar */}
      <div className="flex items-center gap-1 border-b border-[#8f8f8f] bg-[#f5f4ea] px-2 py-1.5">
        {['새로고침', '신규등록', '수정', '삭제', '인쇄', '엑셀출력'].map((t) => (
          <button
            key={t}
            className="rounded-sm border border-[#b9b9b9] bg-gradient-to-b from-white to-[#dcdcdc] px-2.5 py-1 text-xs shadow-sm hover:from-[#eef4ff] hover:to-[#c6dcfb] active:from-[#c6dcfb] active:to-[#c6dcfb]"
          >
            {t}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1 text-xs">
          조회일자:
          <input
            defaultValue="2026-07-02"
            className="rounded-sm border border-[#8f8f8f] bg-white px-1.5 py-0.5"
            readOnly
          />
          <button className="rounded-sm border border-[#b9b9b9] bg-gradient-to-b from-white to-[#dcdcdc] px-3 py-0.5 font-bold hover:from-[#eef4ff] hover:to-[#c6dcfb]">
            조회
          </button>
        </div>
      </div>

      <div className="p-3">
        {/* KPI panel styled like old group box */}
        <fieldset className="rounded-sm border border-[#8f8f8f] bg-[#f5f4ea] px-3 pb-3 pt-1">
          <legend className="px-1 text-xs font-bold text-[#1c47a8]">■ 재고 요약 정보</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <OldStat label="총 SKU 수" value={fmt(kpis.totalSkus)} />
            <OldStat label="총 재고수량" value={fmt(kpis.totalUnits)} />
            <OldStat label="재고 자산가치" value={`₩${fmt(kpis.inventoryValue)}`} />
            <OldStat label="부족재고 건수" value={fmt(kpis.lowStockAlerts)} warn />
            <OldStat label="진행중 발주" value={fmt(kpis.openPOs)} />
            <OldStat label="재고회전율" value={`${kpis.turnoverRate}회/월`} />
          </div>
        </fieldset>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {/* main product grid */}
          <fieldset className="rounded-sm border border-[#8f8f8f] bg-[#f5f4ea] p-2 lg:col-span-2">
            <legend className="px-1 text-xs font-bold text-[#1c47a8]">■ 품목별 재고 현황 (전체 {products.length * 184}건 중 {products.length}건 표시)</legend>
            <div className="overflow-x-auto border border-[#8f8f8f]">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-gradient-to-b from-[#e7edf7] to-[#c9d7ec] text-[#1c2b4a]">
                    {['SKU', '품목명', '카테고리', '창고', '보유수량', '재주문점', '단가', '상태'].map((h) => (
                      <th key={h} className="border border-[#b7c3d6] px-2 py-1 text-left font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#eef2fa]'}>
                      <td className="border border-[#d7dce3] px-2 py-1">{p.sku}</td>
                      <td className="border border-[#d7dce3] px-2 py-1">{p.name}</td>
                      <td className="border border-[#d7dce3] px-2 py-1">{p.category}</td>
                      <td className="border border-[#d7dce3] px-2 py-1">{p.warehouse}</td>
                      <td className="border border-[#d7dce3] px-2 py-1 text-right">{fmt(p.onHand)}</td>
                      <td className="border border-[#d7dce3] px-2 py-1 text-right">{fmt(p.reorderPoint)}</td>
                      <td className="border border-[#d7dce3] px-2 py-1 text-right">₩{p.unitCost.toFixed(2)}</td>
                      <td className="border border-[#d7dce3] px-2 py-1 text-center font-bold" style={{ background: statusBg[p.status] }}>
                        {statusLabel[p.status]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </fieldset>

          {/* side panel: warehouses + POs */}
          <div className="flex flex-col gap-3">
            <fieldset className="rounded-sm border border-[#8f8f8f] bg-[#f5f4ea] p-2">
              <legend className="px-1 text-xs font-bold text-[#1c47a8]">■ 물류센터 가동 현황</legend>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-gradient-to-b from-[#e7edf7] to-[#c9d7ec] text-[#1c2b4a]">
                    <th className="border border-[#b7c3d6] px-2 py-1 text-left font-bold">창고명</th>
                    <th className="border border-[#b7c3d6] px-2 py-1 text-right font-bold">가동률</th>
                  </tr>
                </thead>
                <tbody>
                  {warehouses.map((w, i) => (
                    <tr key={w.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#eef2fa]'}>
                      <td className="border border-[#d7dce3] px-2 py-1">{w.name}</td>
                      <td className="border border-[#d7dce3] px-2 py-1">
                        <div className="flex items-center justify-end gap-1.5">
                          <div className="h-3 w-16 border border-[#8f8f8f] bg-white">
                            <div
                              className="h-full bg-gradient-to-b from-[#7fb8ff] to-[#2d6fd6]"
                              style={{ width: `${w.utilization}%` }}
                            />
                          </div>
                          <span>{w.utilization}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </fieldset>

            <fieldset className="rounded-sm border border-[#8f8f8f] bg-[#f5f4ea] p-2">
              <legend className="px-1 text-xs font-bold text-[#1c47a8]">■ 발주 진행 현황</legend>
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-gradient-to-b from-[#e7edf7] to-[#c9d7ec] text-[#1c2b4a]">
                    <th className="border border-[#b7c3d6] px-1.5 py-1 text-left font-bold">발주번호</th>
                    <th className="border border-[#b7c3d6] px-1.5 py-1 text-left font-bold">공급업체</th>
                    <th className="border border-[#b7c3d6] px-1.5 py-1 text-left font-bold">상태</th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseOrders.map((po, i) => (
                    <tr key={po.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#eef2fa]'}>
                      <td className="border border-[#d7dce3] px-1.5 py-1">{po.id}</td>
                      <td className="border border-[#d7dce3] px-1.5 py-1">{po.supplier}</td>
                      <td className="border border-[#d7dce3] px-1.5 py-1">{po.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </fieldset>
          </div>
        </div>
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between border-t border-[#8f8f8f] bg-[#ece9d8] px-3 py-1 text-xs text-[#444]">
        <span>준비됨</span>
        <span>레코드 {products.length}/{products.length * 184} | 사용자: casiya03 | 접속서버: IMS-PROD-01</span>
      </div>
    </div>
  );
}

function OldStat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="rounded-sm border border-[#c9c4b3] bg-white px-2 py-1.5">
      <p className="text-[11px] text-[#555]">{label}</p>
      <p className={`text-sm font-bold ${warn ? 'text-[#c33]' : 'text-[#1c2b4a]'}`}>{value}</p>
    </div>
  );
}
