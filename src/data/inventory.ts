// Shared mock inventory / ERP data used across all dashboard samples.
// Swap this module for a real API client (e.g. fetch to your ERP backend) later.

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock' | 'overstock';

export interface Product {
  sku: string;
  name: string;
  category: string;
  warehouse: string;
  onHand: number;
  reserved: number;
  reorderPoint: number;
  unitCost: number;
  status: StockStatus;
  supplier: string;
  updatedAt: string;
}

export interface Warehouse {
  id: string;
  name: string;
  region: string;
  utilization: number; // percent
  capacity: number;
  used: number;
}

export interface PurchaseOrder {
  id: string;
  supplier: string;
  items: number;
  status: 'pending' | 'in-transit' | 'received' | 'delayed';
  eta: string;
  value: number;
}

export interface TrendPoint {
  label: string;
  inbound: number;
  outbound: number;
  stockLevel: number;
}

export const products: Product[] = [
  { sku: 'SKU-10231', name: 'Wireless Barcode Scanner', category: 'Electronics', warehouse: 'Incheon DC', onHand: 842, reserved: 120, reorderPoint: 300, unitCost: 42.5, status: 'in-stock', supplier: 'Hanjin Tech', updatedAt: '2026-07-01' },
  { sku: 'SKU-10432', name: 'Corrugated Shipping Box (M)', category: 'Packaging', warehouse: 'Busan Hub', onHand: 214, reserved: 180, reorderPoint: 400, unitCost: 0.85, status: 'low-stock', supplier: 'PackKorea', updatedAt: '2026-07-02' },
  { sku: 'SKU-10788', name: 'Industrial Pallet Rack', category: 'Fixtures', warehouse: 'Incheon DC', onHand: 0, reserved: 0, reorderPoint: 20, unitCost: 210.0, status: 'out-of-stock', supplier: 'SteelWorks Co.', updatedAt: '2026-06-29' },
  { sku: 'SKU-11002', name: 'RFID Inventory Tag (1000ct)', category: 'Electronics', warehouse: 'Daejeon Node', onHand: 3820, reserved: 400, reorderPoint: 500, unitCost: 0.12, status: 'overstock', supplier: 'Hanjin Tech', updatedAt: '2026-07-02' },
  { sku: 'SKU-11215', name: 'Forklift Hydraulic Filter', category: 'MRO', warehouse: 'Busan Hub', onHand: 96, reserved: 30, reorderPoint: 60, unitCost: 18.4, status: 'in-stock', supplier: 'AutoParts KR', updatedAt: '2026-07-01' },
  { sku: 'SKU-11409', name: 'Thermal Label Roll 4x6', category: 'Packaging', warehouse: 'Incheon DC', onHand: 128, reserved: 100, reorderPoint: 250, unitCost: 3.2, status: 'low-stock', supplier: 'PackKorea', updatedAt: '2026-07-02' },
  { sku: 'SKU-11734', name: 'Handheld PDA Terminal', category: 'Electronics', warehouse: 'Daejeon Node', onHand: 412, reserved: 60, reorderPoint: 150, unitCost: 268.0, status: 'in-stock', supplier: 'Hanjin Tech', updatedAt: '2026-06-30' },
  { sku: 'SKU-11890', name: 'Safety Cone (Set of 6)', category: 'Fixtures', warehouse: 'Busan Hub', onHand: 54, reserved: 10, reorderPoint: 40, unitCost: 22.0, status: 'in-stock', supplier: 'SteelWorks Co.', updatedAt: '2026-07-01' },
  { sku: 'SKU-12044', name: 'Stretch Wrap Film', category: 'Packaging', warehouse: 'Daejeon Node', onHand: 0, reserved: 0, reorderPoint: 100, unitCost: 14.5, status: 'out-of-stock', supplier: 'PackKorea', updatedAt: '2026-06-28' },
  { sku: 'SKU-12301', name: 'Conveyor Belt Motor', category: 'MRO', warehouse: 'Incheon DC', onHand: 18, reserved: 4, reorderPoint: 10, unitCost: 640.0, status: 'in-stock', supplier: 'AutoParts KR', updatedAt: '2026-07-02' },
];

export const warehouses: Warehouse[] = [
  { id: 'WH-01', name: 'Incheon DC', region: 'Metro', utilization: 87, capacity: 12000, used: 10440 },
  { id: 'WH-02', name: 'Busan Hub', region: 'South', utilization: 64, capacity: 8000, used: 5120 },
  { id: 'WH-03', name: 'Daejeon Node', region: 'Central', utilization: 91, capacity: 6000, used: 5460 },
  { id: 'WH-04', name: 'Gwangju Annex', region: 'South', utilization: 42, capacity: 4000, used: 1680 },
];

export const purchaseOrders: PurchaseOrder[] = [
  { id: 'PO-88213', supplier: 'Hanjin Tech', items: 12, status: 'in-transit', eta: '2026-07-05', value: 18420 },
  { id: 'PO-88214', supplier: 'PackKorea', items: 6, status: 'pending', eta: '2026-07-08', value: 4210 },
  { id: 'PO-88190', supplier: 'SteelWorks Co.', items: 3, status: 'delayed', eta: '2026-07-03', value: 9800 },
  { id: 'PO-88175', supplier: 'AutoParts KR', items: 9, status: 'received', eta: '2026-06-30', value: 6120 },
  { id: 'PO-88220', supplier: 'Hanjin Tech', items: 20, status: 'pending', eta: '2026-07-10', value: 31200 },
];

export const trend: TrendPoint[] = [
  { label: '06-26', inbound: 420, outbound: 380, stockLevel: 8100 },
  { label: '06-27', inbound: 390, outbound: 410, stockLevel: 8080 },
  { label: '06-28', inbound: 510, outbound: 360, stockLevel: 8230 },
  { label: '06-29', inbound: 300, outbound: 440, stockLevel: 8090 },
  { label: '06-30', inbound: 460, outbound: 400, stockLevel: 8150 },
  { label: '07-01', inbound: 520, outbound: 470, stockLevel: 8200 },
  { label: '07-02', inbound: 480, outbound: 390, stockLevel: 8290 },
];

export const categoryBreakdown = [
  { name: 'Electronics', value: 5074 },
  { name: 'Packaging', value: 342 },
  { name: 'Fixtures', value: 54 },
  { name: 'MRO', value: 114 },
];

export const kpis = {
  totalSkus: products.length * 184,
  totalUnits: products.reduce((sum, p) => sum + p.onHand, 0) * 12,
  inventoryValue: products.reduce((sum, p) => sum + p.onHand * p.unitCost, 0) * 12,
  lowStockAlerts: products.filter((p) => p.status === 'low-stock' || p.status === 'out-of-stock').length * 7,
  openPOs: purchaseOrders.filter((po) => po.status !== 'received').length * 5,
  turnoverRate: 4.7,
};

export const statusColor: Record<StockStatus, string> = {
  'in-stock': '#22c55e',
  'low-stock': '#f59e0b',
  'out-of-stock': '#ef4444',
  overstock: '#3b82f6',
};

export const statusLabel: Record<StockStatus, string> = {
  'in-stock': 'In Stock',
  'low-stock': 'Low Stock',
  'out-of-stock': 'Out of Stock',
  overstock: 'Overstock',
};
