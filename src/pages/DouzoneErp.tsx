import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Folder,
  FolderOpen,
  FileText,
  Printer,
  Save,
  Plus,
  Trash2,
  RotateCw,
  Search,
  FileSpreadsheet,
  X,
} from 'lucide-react';
import { products, warehouses, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const tree = [
  { label: '영업관리', open: false, children: ['수주등록', '매출현황'] },
  { label: '구매관리', open: false, children: ['발주등록', '입고처리'] },
  { label: '재고관리', open: true, children: ['재고현황조회', '재고실사', '창고이동', '적정재고관리'] },
  { label: '생산관리', open: false, children: ['생산계획', '작업지시'] },
  { label: '회계관리', open: false, children: ['전표입력', '결산관리'] },
];

const tabs = ['재고현황조회', '품목등록', '창고이동'];

export default function DouzoneErp() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="font-classic min-h-screen bg-[#d4d0c8] text-[12px] text-black">
      {/* title bar */}
      <div className="flex items-center justify-between bg-gradient-to-r from-[#0a246a] to-[#3a6ea5] px-2 py-1 text-white">
        <div className="flex items-center gap-1.5 font-bold">
          <FileSpreadsheet size={14} /> ERP-Plus 통합 재고관리 [사업장: 본사] - casiya03
        </div>
        <Link to="/" className="border border-white/40 bg-[#c33] px-2 text-xs hover:bg-[#a22]">
          ✕
        </Link>
      </div>

      {/* menu bar */}
      <div className="flex gap-3 border-b border-[#8f8b7f] bg-[#ece9d8] px-2 py-1 text-xs">
        {['시스템(S)', '기초정보(B)', '영업관리(O)', '구매관리(P)', '재고관리(I)', '생산관리(M)', '회계관리(A)', '조회(Q)'].map((m) => (
          <span key={m} className="cursor-default px-1 hover:bg-[#3a6ea5] hover:text-white">
            {m}
          </span>
        ))}
      </div>

      {/* toolbar */}
      <div className="flex items-center gap-1 border-b border-[#8f8b7f] bg-[#ece9d8] px-2 py-1">
        {[
          [RotateCw, '새로고침'],
          [Plus, '신규'],
          [Save, '저장'],
          [Trash2, '삭제'],
          [Search, '조회'],
          [Printer, '인쇄'],
          [FileSpreadsheet, '엑셀'],
        ].map(([Icon, label], i) => (
          <button
            key={i}
            className="flex flex-col items-center rounded-sm border border-transparent px-2 py-1 hover:border-[#8f8b7f] hover:bg-[#f5f4ea]"
          >
            <Icon size={15} />
            <span className="mt-0.5 text-[10px]">{label as string}</span>
          </button>
        ))}
      </div>

      <div className="flex" style={{ minHeight: 'calc(100vh - 116px)' }}>
        {/* tree sidebar */}
        <aside className="w-52 flex-shrink-0 border-r border-[#8f8b7f] bg-white p-2">
          {tree.map((node) => (
            <div key={node.label} className="mb-1">
              <div className="flex items-center gap-1 py-0.5 font-bold text-[#0a246a]">
                {node.open ? <FolderOpen size={13} /> : <Folder size={13} />}
                {node.label}
              </div>
              {node.open && (
                <div className="ml-4 border-l border-dotted border-[#999] pl-2">
                  {node.children.map((c) => (
                    <div
                      key={c}
                      className={`flex items-center gap-1 py-0.5 ${
                        c === '재고현황조회' ? 'bg-[#3a6ea5] text-white' : 'hover:bg-[#eef2fa]'
                      }`}
                    >
                      <FileText size={12} /> {c}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </aside>

        <div className="flex-1 p-2">
          {/* tab bar */}
          <div className="flex items-center gap-0.5 border-b border-[#8f8b7f]">
            {tabs.map((t, i) => (
              <div
                key={t}
                onClick={() => setActiveTab(i)}
                className={`flex cursor-pointer items-center gap-2 border border-b-0 border-[#8f8b7f] px-3 py-1.5 text-xs ${
                  i === activeTab ? 'bg-white font-bold' : 'bg-[#e3e1d8] text-[#555]'
                }`}
              >
                {t}
                <X size={11} />
              </div>
            ))}
          </div>

          {/* KPI summary strip */}
          <div className="mt-2 grid grid-cols-3 gap-2 border border-[#8f8b7f] bg-white p-2 sm:grid-cols-6">
            <DzStat label="총재고수량" value={fmt(kpis.totalUnits)} />
            <DzStat label="재고자산" value={`₩${fmt(kpis.inventoryValue)}`} />
            <DzStat label="부족재고" value={`${kpis.lowStockAlerts}건`} warn />
            <DzStat label="진행발주" value={`${kpis.openPOs}건`} />
            <DzStat label="회전율" value={`${kpis.turnoverRate}회`} />
            <DzStat label="평균가동률" value={`${Math.round(warehouses.reduce((s, w) => s + w.utilization, 0) / warehouses.length)}%`} />
          </div>

          {/* grid */}
          <div className="mt-2 border border-[#8f8b7f]">
            <table className="w-full border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#eef1f5] text-[#333]">
                  {['품번', '품명', '규격', '창고', '현재고', '가용재고', '단가', '거래처', '상태'].map((h) => (
                    <th key={h} className="border border-[#c8c4b8] px-1.5 py-1 text-left font-bold">
                      {h} <span className="text-[#999]">▾</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f3f6fb]'}>
                    <td className="border border-[#dde1e6] px-1.5 py-1">{p.sku}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1">{p.name}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1 text-[#777]">{p.category}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1">{p.warehouse}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1 text-right">{fmt(p.onHand)}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1 text-right">{fmt(p.onHand - p.reserved)}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1 text-right">₩{p.unitCost.toFixed(2)}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1">{p.supplier}</td>
                    <td className="border border-[#dde1e6] px-1.5 py-1 font-bold">{statusLabel[p.status]}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#eef1f5] font-bold">
                  <td colSpan={4} className="border border-[#c8c4b8] px-1.5 py-1 text-right">합계</td>
                  <td className="border border-[#c8c4b8] px-1.5 py-1 text-right">{fmt(products.reduce((s, p) => s + p.onHand, 0))}</td>
                  <td className="border border-[#c8c4b8] px-1.5 py-1 text-right">{fmt(products.reduce((s, p) => s + (p.onHand - p.reserved), 0))}</td>
                  <td colSpan={3} className="border border-[#c8c4b8]" />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between border-t border-[#8f8b7f] bg-[#ece9d8] px-2 py-1 text-[11px] text-[#555]">
        <span>총 {products.length}건 조회됨</span>
        <span>사업장: 본사 | 사용자: casiya03 | 접속서버: DOUZONE-DB01 | 2026-07-02</span>
      </div>
    </div>
  );
}

function DzStat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="border border-[#dde1e6] px-2 py-1">
      <p className="text-[10px] text-[#777]">{label}</p>
      <p className={`text-sm font-bold ${warn ? 'text-[#c33]' : 'text-[#0a246a]'}`}>{value}</p>
    </div>
  );
}
