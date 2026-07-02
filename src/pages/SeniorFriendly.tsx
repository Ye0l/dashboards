import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Package, AlertTriangle, Wallet, Truck, Phone } from 'lucide-react';
import { products, warehouses, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const sizeSteps = ['text-base', 'text-lg', 'text-xl'] as const;

export default function SeniorFriendly() {
  const [sizeIdx, setSizeIdx] = useState(1);
  const warn = products.filter((p) => p.status === 'low-stock' || p.status === 'out-of-stock');

  return (
    <div className={`min-h-screen bg-white text-black ${sizeSteps[sizeIdx]}`}>
      {/* top accessibility bar */}
      <div className="flex items-center justify-between bg-[#003a70] px-4 py-3 text-white">
        <Link to="/" className="flex items-center gap-2 font-bold underline decoration-2 underline-offset-4">
          <ArrowLeft size={22} /> 샘플 목록으로
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-bold">글자 크기</span>
          <button
            onClick={() => setSizeIdx((v) => Math.max(0, v - 1))}
            aria-label="글자 작게"
            className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-white bg-[#003a70] font-bold hover:bg-white hover:text-[#003a70]"
          >
            <Minus size={20} />
          </button>
          <button
            onClick={() => setSizeIdx((v) => Math.min(2, v + 1))}
            aria-label="글자 크게"
            className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-white bg-[#003a70] font-bold hover:bg-white hover:text-[#003a70]"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="text-4xl font-extrabold text-[#003a70]">재고 현황 안내</h1>
        <p className="mt-2 font-medium text-[#333]">오늘 2026년 7월 2일 기준 창고 재고 정보입니다.</p>

        {/* big KPI cards - icon + label + number, high contrast */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <BigCard icon={Package} bg="#eaf4ff" border="#0a5cb8" label="전체 재고 수량" value={`${fmt(kpis.totalUnits)} 개`} />
          <BigCard icon={Wallet} bg="#eefaf0" border="#0a8f3c" label="재고 자산 가치" value={`${fmt(kpis.inventoryValue)} 원`} />
          <BigCard icon={AlertTriangle} bg="#fff4e5" border="#c76a00" label="재고 부족 품목" value={`${kpis.lowStockAlerts} 건`} />
          <BigCard icon={Truck} bg="#fdeeee" border="#c62828" label="진행 중인 발주" value={`${kpis.openPOs} 건`} />
        </div>

        {/* low stock alert - very explicit */}
        <section className="mt-10 rounded-xl border-4 border-[#c62828] bg-[#fdeeee] p-5">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold text-[#c62828]">
            <AlertTriangle size={28} /> 지금 확인이 필요한 품목
          </h2>
          <ul className="mt-4 space-y-3">
            {warn.map((p) => (
              <li key={p.sku} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-2 border-[#e5b3b3] bg-white px-4 py-3">
                <div>
                  <p className="font-bold text-black">{p.name}</p>
                  <p className="text-[0.85em] text-[#555]">보관 창고: {p.warehouse}</p>
                </div>
                <span className="rounded-full bg-[#c62828] px-4 py-1.5 font-bold text-white">
                  {statusLabel[p.status]} · 남은 수량 {p.onHand}개
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* warehouse status, simple bars with numbers written out large */}
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold text-[#003a70]">창고별 사용률</h2>
          <div className="mt-4 space-y-5">
            {warehouses.map((w) => (
              <div key={w.id}>
                <div className="flex items-center justify-between font-bold">
                  <span>{w.name}</span>
                  <span>{w.utilization}%</span>
                </div>
                <div className="mt-1.5 h-6 w-full rounded-full border-2 border-[#003a70] bg-white">
                  <div
                    className={`h-full rounded-full ${w.utilization > 85 ? 'bg-[#c62828]' : w.utilization > 60 ? 'bg-[#c76a00]' : 'bg-[#0a8f3c]'}`}
                    style={{ width: `${w.utilization}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* simple product list as cards, not dense table */}
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold text-[#003a70]">전체 품목 목록</h2>
          <div className="mt-4 divide-y-2 divide-[#ddd] rounded-xl border-2 border-[#ddd]">
            {products.map((p) => (
              <div key={p.sku} className="flex flex-wrap items-center justify-between gap-2 px-4 py-4">
                <div>
                  <p className="font-bold">{p.name}</p>
                  <p className="text-[0.8em] text-[#666]">품번 {p.sku} · {p.warehouse}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{fmt(p.onHand)}개 보유</p>
                  <p className="text-[0.8em] font-semibold text-[#555]">{statusLabel[p.status]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex items-center gap-3 rounded-xl border-2 border-[#003a70] bg-[#eaf4ff] px-5 py-4 font-bold text-[#003a70]">
          <Phone size={24} /> 도움이 필요하시면 관리팀(내선 1234)으로 연락 주세요.
        </div>
      </div>
    </div>
  );
}

function BigCard({
  icon: Icon,
  bg,
  border,
  label,
  value,
}: {
  icon: typeof Package;
  bg: string;
  border: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border-4 p-5" style={{ background: bg, borderColor: border }}>
      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full text-white" style={{ background: border }}>
        <Icon size={28} />
      </div>
      <div>
        <p className="font-bold" style={{ color: border }}>{label}</p>
        <p className="text-2xl font-extrabold text-black">{value}</p>
      </div>
    </div>
  );
}
