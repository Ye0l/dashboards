import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, SlidersHorizontal, ChevronDown, Circle } from 'lucide-react';
import { products, kpis, statusColor, statusLabel, type StockStatus } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const filters: (StockStatus | 'all')[] = ['all', 'in-stock', 'low-stock', 'out-of-stock', 'overstock'];

export default function MinimalClean() {
  const [filter, setFilter] = useState<StockStatus | 'all'>('all');
  const [query, setQuery] = useState('');

  const rows = products.filter((p) => {
    const matchesFilter = filter === 'all' || p.status === filter;
    const matchesQuery =
      query.trim() === '' ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-white text-neutral-800">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-700">
          <ArrowLeft size={15} /> 샘플 목록
        </Link>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">재고 관리</h1>
            <p className="mt-1 text-sm text-neutral-400">Inventory · 전체 {kpis.totalSkus.toLocaleString()}개 SKU</p>
          </div>
          <button className="rounded-md bg-neutral-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-neutral-700">
            + 신규 입고 등록
          </button>
        </div>

        {/* light stat row, understated */}
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 sm:grid-cols-4">
          <MiniStat label="총 재고 수량" value={`${fmt(kpis.totalUnits)}`} />
          <MiniStat label="재고 자산가치" value={`₩${fmt(kpis.inventoryValue)}`} />
          <MiniStat label="회전율" value={`${kpis.turnoverRate}x`} />
          <MiniStat label="진행중 발주" value={`${kpis.openPOs}`} />
        </div>

        {/* toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3">
          <div className="flex items-center gap-1 overflow-x-auto">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  filter === f ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                {f === 'all' ? '전체' : statusLabel[f]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-md border border-neutral-200 px-2.5 py-1.5">
              <Search size={14} className="text-neutral-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SKU 또는 품목명 검색"
                className="w-40 text-sm outline-none placeholder:text-neutral-300"
              />
            </div>
            <button className="flex items-center gap-1 rounded-md border border-neutral-200 px-2.5 py-1.5 text-sm text-neutral-500 hover:bg-neutral-50">
              <SlidersHorizontal size={14} /> 필터
            </button>
          </div>
        </div>

        {/* table */}
        <div className="mt-2">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-xs text-neutral-400">
                <th className="py-2.5 pr-4 font-medium">품목</th>
                <th className="py-2.5 pr-4 font-medium">카테고리</th>
                <th className="py-2.5 pr-4 font-medium">창고</th>
                <th className="py-2.5 pr-4 text-right font-medium">보유수량</th>
                <th className="py-2.5 pr-4 text-right font-medium">예약</th>
                <th className="py-2.5 pr-4 font-medium">
                  <span className="flex items-center gap-1">
                    상태 <ChevronDown size={12} />
                  </span>
                </th>
                <th className="py-2.5 font-medium">공급업체</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.sku} className="border-t border-neutral-100 hover:bg-neutral-50">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-neutral-800">{p.name}</p>
                    <p className="text-xs text-neutral-400">{p.sku}</p>
                  </td>
                  <td className="py-3 pr-4 text-neutral-500">{p.category}</td>
                  <td className="py-3 pr-4 text-neutral-500">{p.warehouse}</td>
                  <td className="py-3 pr-4 text-right tabular-nums text-neutral-700">{fmt(p.onHand)}</td>
                  <td className="py-3 pr-4 text-right tabular-nums text-neutral-400">{fmt(p.reserved)}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: statusColor[p.status] }}>
                      <Circle size={8} fill={statusColor[p.status]} strokeWidth={0} />
                      {statusLabel[p.status]}
                    </span>
                  </td>
                  <td className="py-3 text-neutral-500">{p.supplier}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-neutral-400">
                    조건에 맞는 품목이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white p-4">
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-neutral-900">{value}</p>
    </div>
  );
}
