export enum Role {
  ADMIN = 'ADMIN', // ผู้ดูแลระบบ
  STAFF = 'STAFF', // เจ้าหน้าที่พัสดุ
  TEACHER = 'TEACHER' // ครู
}

export enum RequestStatus {
  PENDING = 'PENDING', // รอดำเนินการ
  APPROVED = 'APPROVED', // อนุมัติ
  REJECTED = 'REJECTED' // ไม่อนุมัติ
}

export interface User {
  id: string;
  username: string;
  password?: string; // In a real app, never store plain text
  name: string;
  role: Role;
  position: string;
  department: string;
  email?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minQuantity: number;
  updatedAt: string;
}

export interface RequestItem {
  itemId: string;
  itemName: string;
  quantity: number;
}

export interface RequisitionRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  department: string;
  items: RequestItem[];
  reason: string;
  dateRequired: string;
  dateRequested: string;
  status: RequestStatus;
  approverId?: string;
  rejectionReason?: string;
}

export interface DashboardStats {
  totalItems: number;
  lowStockItems: number;
  pendingRequests: number;
  totalValue: number;
}

export enum ViewState {
  LOGIN,
  DASHBOARD,
  INVENTORY,
  REQUISITION,
  USERS,
  REPORTS
}