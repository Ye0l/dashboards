import { Link } from 'react-router-dom';
import {
  Boxes,
  Warehouse,
  AlertTriangle,
  Truck,
  Home,
  Package,
  ClipboardList,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
} from 'lucide-react';
import { products, warehouses, purchaseOrders, kpis, statusLabel } from '../data/inventory';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

const poBadge: Record<string, string> = {
  pending: 'bg-yellow-400 text-yellow-900',
  'in-transit': 'bg-blue-400 text-blue-900',
  received: 'bg-green-500 text-white',
  delayed: 'bg-red-500 text-white',
};

const navItems = [
  { label: '대시보드', icon: Home, active: true },
  { label: '재고 관리', icon: Package },
  { label: '발주 관리', icon: ClipboardList },
  { label: '창고 관리', icon: Warehouse },
  { label: '거래처 관리', icon: Users },
  { label: '설정', icon: Settings },
];

export default function AdminLte() {
  return (
    <div className="flex min-h-screen bg-[#ecf0f5] text-[13px] text-[#333]" style={{ fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' }}>
      {/* sidebar */}
      <aside className="hidden w-56 flex-shrink-0 bg-[#222d32] text-[#b8c7ce] md:block">
        <div className="flex items-center gap-2 border-b border-black/20 px-4 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 font-bold text-white">IM</div>
          <span className="text-sm font-bold text-white">InventoryPanel</span>
        </div>
        <div className="border-b border-black/20 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600" />
            <div>
              <p className="text-xs font-semibold text-white">casiya03</p>
              <p className="flex items-center gap-1 text-[11px] text-green-400">● 온라인</p>
            </div>
          </div>
        </div>
        <nav className="py-2">
          <p className="px-4 py-1 text-[10px] font-bold uppercase tracking-wide text-[#4b646f]">메인 메뉴</p>
          {navItems.map(({ label, icon: Icon, active }) => (
            <a
              key={label}
              href="#"
              className={`flex items-center gap-3 px-4 py-2.5 text-sm ${
                active ? 'border-l-4 border-blue-500 bg-[#1e282c] text-white' : 'hover:bg-[#1e282c] hover:text-white'
              }`}
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* topbar */}
        <header className="flex items-center justify-between border-b border-[#d2d6de] bg-white px-4 py-2.5 shadow-sm">
          <div className="flex items-center gap-3">
            <Menu size={18} className="text-[#5e5e5e]" />
            <div className="hidden items-center gap-1.5 rounded border border-[#d2d6de] px-2 py-1 sm:flex">
              <Search size={13} className="text-[#999]" />
              <input placeholder="검색..." className="w-32 text-xs outline-none" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Bell size={16} className="text-[#5e5e5e]" />
            <Link to="/" className="rounded bg-[#f4f4f4] px-3 py-1.5 text-xs font-medium text-[#444] hover:bg-[#e7e7e7]">
              ← 샘플 목록으로
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-xl font-normal text-[#333]">
              대시보드 <span className="text-xs font-normal text-[#999]">재고관리 개요</span>
            </h1>
            <div className="text-xs text-[#999]">홈 &gt; 대시보드</div>
          </div>

          {/* info boxes with colored left borders */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <InfoBox icon={Boxes} color="#00c0ef" label="총 재고 수량" value={fmt(kpis.totalUnits)} />
            <InfoBox icon={AlertTriangle} color="#f39c12" label="재고 부족" value={`${kpis.lowStockAlerts}건`} />
            <InfoBox icon={Truck} color="#00a65a" label="진행중 발주" value={`${kpis.openPOs}건`} />
            <InfoBox icon={Warehouse} color="#dd4b39" label="평균 가동률" value={`${Math.round(warehouses.reduce((s, w) => s + w.utilization, 0) / warehouses.length)}%`} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* box: warehouse utilization with progress bars */}
            <div className="rounded border border-[#d2d6de] bg-white lg:col-span-2">
              <div className="flex items-center justify-between border-b border-[#d2d6de] px-3 py-2">
                <h3 className="text-sm font-bold text-[#444]">물류센터별 가동률</h3>
                <span className="text-xs text-[#999]">이번 주</span>
              </div>
              <div className="space-y-3 p-4">
                {warehouses.map((w) => (
                  <div key={w.id}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#444]">{w.name} <span className="text-[#999]">({w.region})</span></span>
                      <span className="font-bold text-[#333]">{w.utilization}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f4f4f4]">
                      <div
                        className={`h-full rounded-full ${
                          w.utilization > 85 ? 'bg-[#dd4b39]' : w.utilization > 60 ? 'bg-[#f39c12]' : 'bg-[#00a65a]'
                        }`}
                        style={{ width: `${w.utilization}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* box: PO list */}
            <div className="rounded border border-[#d2d6de] bg-white">
              <div className="border-b border-[#d2d6de] px-3 py-2">
                <h3 className="text-sm font-bold text-[#444]">최근 발주 목록</h3>
              </div>
              <ul>
                {purchaseOrders.map((po) => (
                  <li key={po.id} className="flex items-center justify-between border-b border-[#f4f4f4] px-3 py-2.5 text-xs last:border-0">
                    <div>
                      <p className="font-medium text-[#333]">{po.id}</p>
                      <p className="text-[#999]">{po.supplier}</p>
                    </div>
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${poBadge[po.status]}`}>
                      {po.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* box: product table */}
          <div className="mt-4 rounded border border-[#d2d6de] bg-white">
            <div className="border-b border-[#d2d6de] px-3 py-2">
              <h3 className="text-sm font-bold text-[#444]">품목별 재고 목록</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#f9f9f9] text-[#666]">
                    <th className="px-3 py-2 font-semibold">SKU</th>
                    <th className="px-3 py-2 font-semibold">품목명</th>
                    <th className="px-3 py-2 font-semibold">창고</th>
                    <th className="px-3 py-2 text-right font-semibold">보유수량</th>
                    <th className="px-3 py-2 font-semibold">상태</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p.sku} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f9f9f9]'}>
                      <td className="px-3 py-2 text-[#999]">{p.sku}</td>
                      <td className="px-3 py-2 font-medium text-[#333]">{p.name}</td>
                      <td className="px-3 py-2 text-[#666]">{p.warehouse}</td>
                      <td className="px-3 py-2 text-right text-[#333]">{fmt(p.onHand)}</td>
                      <td className="px-3 py-2">
                        <span className="rounded-full border border-[#d2d6de] px-2 py-0.5 text-[10px] font-semibold text-[#555]">
                          {statusLabel[p.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        <footer className="border-t border-[#d2d6de] bg-white px-4 py-2 text-center text-[11px] text-[#999]">
          Copyright &copy; 2026 InventoryPanel. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

function InfoBox({ icon: Icon, color, label, value }: { icon: typeof Boxes; color: string; label: string; value: string }) {
  return (
    <div className="flex items-center rounded border border-[#d2d6de] bg-white shadow-sm">
      <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center text-white" style={{ background: color }}>
        <Icon size={22} />
      </div>
      <div className="px-3">
        <p className="text-[11px] text-[#999]">{label}</p>
        <p className="text-lg font-bold text-[#333]">{value}</p>
      </div>
    </div>
  );
}
