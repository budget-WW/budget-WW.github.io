import React from 'react';
import { useApp } from '../AppContext';
import { Printer } from 'lucide-react';

const Reports: React.FC = () => {
  const { inventory, requests } = useApp();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center no-print">
        <h2 className="text-2xl font-bold text-gray-800">รายงานสรุป (Reports)</h2>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-900 transition"
        >
          <Printer size={18} /> พิมพ์รายงาน
        </button>
      </div>

      {/* Report Header (Visible only on print or just top of page) */}
      <div className="text-center pb-6 border-b-2 border-gray-300 mb-6 hidden print-only">
        <h1 className="text-2xl font-bold">รายงานสรุปงานพัสดุ</h1>
        <h2 className="text-xl">โรงเรียนวัดสังเวช</h2>
        <p className="text-sm text-gray-500">วันที่พิมพ์: {new Date().toLocaleDateString('th-TH')}</p>
      </div>

      {/* Inventory Report */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 break-inside-avoid">
        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">1. รายงานพัสดุคงคลัง</h3>
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left">รายการ</th>
              <th className="px-4 py-2 text-left">หมวดหมู่</th>
              <th className="px-4 py-2 text-right">คงเหลือ</th>
              <th className="px-4 py-2 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {inventory.map((item, idx) => (
              <tr key={idx}>
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2">{item.category}</td>
                <td className="px-4 py-2 text-right">{item.quantity} {item.unit}</td>
                <td className="px-4 py-2 text-center text-xs">
                   {item.quantity <= item.minQuantity ? 'ควรสั่งซื้อ' : 'ปกติ'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Requisition Report */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 break-inside-avoid">
        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">2. สรุปการเบิกจ่ายพัสดุ (ล่าสุด)</h3>
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left">วันที่</th>
              <th className="px-4 py-2 text-left">ผู้เบิก</th>
              <th className="px-4 py-2 text-left">แผนก</th>
              <th className="px-4 py-2 text-left">รายการ</th>
              <th className="px-4 py-2 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.slice(0, 10).map((req, idx) => (
              <tr key={idx}>
                <td className="px-4 py-2">{req.dateRequested}</td>
                <td className="px-4 py-2">{req.requesterName}</td>
                <td className="px-4 py-2">{req.department}</td>
                <td className="px-4 py-2">{req.items.length} รายการ</td>
                <td className="px-4 py-2 text-center">{req.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-right mt-12 hidden print-only">
        <p>ลงชื่อ .......................................................</p>
        <p>(เจ้าหน้าที่พัสดุ)</p>
      </div>
    </div>
  );
};

export default Reports;