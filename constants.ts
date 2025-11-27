import { InventoryItem, RequestStatus, RequisitionRequest, Role, User } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    username: 'admin',
    password: 'password',
    name: 'นายสมชาย ใจดี',
    role: Role.ADMIN,
    position: 'หัวหน้างานพัสดุ',
    department: 'ธุรการ'
  },
  {
    id: 'u2',
    username: 'staff',
    password: 'password',
    name: 'นางสาวปราณี มีสุข',
    role: Role.STAFF,
    position: 'เจ้าหน้าที่พัสดุ',
    department: 'พัสดุ'
  },
  {
    id: 'u3',
    username: 'teacher',
    password: 'password',
    name: 'ครูวิชาญ รักเรียน',
    role: Role.TEACHER,
    position: 'ครูชำนาญการ',
    department: 'วิทยาศาสตร์'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'i1', name: 'กระดาษ A4 80 แกรม', category: 'วัสดุสำนักงาน', quantity: 150, unit: 'รีม', minQuantity: 20, updatedAt: '2023-10-01' },
  { id: 'i2', name: 'ปากกาไวท์บอร์ด (น้ำเงิน)', category: 'เครื่องเขียน', quantity: 45, unit: 'ด้าม', minQuantity: 10, updatedAt: '2023-10-05' },
  { id: 'i3', name: 'ปากกาไวท์บอร์ด (แดง)', category: 'เครื่องเขียน', quantity: 8, unit: 'ด้าม', minQuantity: 10, updatedAt: '2023-10-05' },
  { id: 'i4', name: 'น้ำยาเช็ดกระจก', category: 'วัสดุทำความสะอาด', quantity: 12, unit: 'ขวด', minQuantity: 5, updatedAt: '2023-09-20' },
  { id: 'i5', name: 'ลวดเสียบกระดาษ', category: 'วัสดุสำนักงาน', quantity: 50, unit: 'กล่อง', minQuantity: 5, updatedAt: '2023-10-10' },
  { id: 'i6', name: 'ไม้กวาดดอกหญ้า', category: 'วัสดุทำความสะอาด', quantity: 5, unit: 'ด้าม', minQuantity: 10, updatedAt: '2023-09-15' },
];

export const INITIAL_REQUESTS: RequisitionRequest[] = [
  {
    id: 'r1',
    requesterId: 'u3',
    requesterName: 'ครูวิชาญ รักเรียน',
    department: 'วิทยาศาสตร์',
    items: [{ itemId: 'i1', itemName: 'กระดาษ A4 80 แกรม', quantity: 2 }],
    reason: 'ใช้พิมพ์เอกสารประกอบการสอน',
    dateRequired: '2023-10-25',
    dateRequested: '2023-10-20',
    status: RequestStatus.PENDING
  },
  {
    id: 'r2',
    requesterId: 'u3',
    requesterName: 'ครูวิชาญ รักเรียน',
    department: 'วิทยาศาสตร์',
    items: [{ itemId: 'i2', itemName: 'ปากกาไวท์บอร์ด (น้ำเงิน)', quantity: 5 }],
    reason: 'ใช้ในการสอน',
    dateRequired: '2023-10-22',
    dateRequested: '2023-10-18',
    status: RequestStatus.APPROVED,
    approverId: 'u1'
  }
];

export const CATEGORIES = [
  'วัสดุสำนักงาน',
  'เครื่องเขียน',
  'วัสดุทำความสะอาด',
  'สื่อการเรียนรู้',
  'อุปกรณ์คอมพิวเตอร์',
  'วัสดุกีฬา',
  'งานบ้านงานครัว'
];