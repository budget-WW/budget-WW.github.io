import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Role, RequestStatus, RequestItem } from '../types';
import { Check, X, Clock, Plus, Trash } from 'lucide-react';

const Requisition: React.FC = () => {
  const { requests, currentUser, updateRequestStatus, inventory, createRequest } = useApp();
  const [activeTab, setActiveTab] = useState<'MY_REQUESTS' | 'NEW_REQUEST' | 'APPROVAL'>('MY_REQUESTS');
  
  // New Request Form State
  const [newRequestItems, setNewRequestItems] = useState<RequestItem[]>([]);
  const [currentItemId, setCurrentItemId] = useState(inventory[0]?.id || '');
  const [currentItemQty, setCurrentItemQty] = useState(1);
  const [reason, setReason] = useState('');
  const [dateRequired, setDateRequired] = useState('');

  const isApprover = currentUser?.role === Role.ADMIN || currentUser?.role === Role.STAFF;

  const handleAddItemToRequest = () => {
    const item = inventory.find(i => i.id === currentItemId);
    if (!item) return;
    
    // Check if enough stock
    if (item.quantity < currentItemQty) {
      alert(`สินค้ามีไม่พอ (คงเหลือ: ${item.quantity})`);
      return;
    }

    setNewRequestItems([...newRequestItems, {
      itemId: item.id,
      itemName: item.name,
      quantity: currentItemQty
    }]);
    
    // Reset quantity
    setCurrentItemQty(1);
  };

  const handleRemoveItemFromRequest = (index: number) => {
    const newItems = [...newRequestItems];
    newItems.splice(index, 1);
    setNewRequestItems(newItems);
  };

  const submitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRequestItems.length === 0) {
      alert('กรุณาเพิ่มรายการพัสดุ');
      return;
    }
    createRequest({
      items: newRequestItems,
      reason,
      dateRequired,
    });
    // Reset
    setNewRequestItems([]);
    setReason('');
    setDateRequired('');
    setActiveTab('MY_REQUESTS');
    alert('ส่งคำขอเบิกเรียบร้อยแล้ว');
  };

  // Helper for Status Badge
  const StatusBadge = ({ status }: { status: RequestStatus }) => {
    switch (status) {
      case RequestStatus.APPROVED:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 flex items-center w-fit gap-1"><Check size={12}/> อนุมัติ</span>;
      case RequestStatus.REJECTED:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 flex items-center w-fit gap-1"><X size={12}/> ไม่อนุมัติ</span>;
      default:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 flex items-center w-fit gap-1"><Clock size={12}/> รอดำเนินการ</span>;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">ระบบเบิกพัสดุ</h2>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('MY_REQUESTS')}
            className={`${activeTab === 'MY_REQUESTS' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            ประวัติการเบิกของฉัน
          </button>
          <button
            onClick={() => setActiveTab('NEW_REQUEST')}
            className={`${activeTab === 'NEW_REQUEST' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            ขอเบิกพัสดุใหม่
          </button>
          {isApprover && (
            <button
              onClick={() => setActiveTab('APPROVAL')}
              className={`${activeTab === 'APPROVAL' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              อนุมัติคำขอ ({requests.filter(r => r.status === RequestStatus.PENDING).length})
            </button>
          )}
        </nav>
      </div>

      {/* View: My Requests */}
      {activeTab === 'MY_REQUESTS' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">วันที่ขอ</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">รายการ</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">เหตุผล</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">สถานะ</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {requests.filter(r => r.requesterId === currentUser?.id).map((req) => (
                <tr key={req.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{req.dateRequested}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <ul className="list-disc list-inside">
                      {req.items.map((item, idx) => (
                        <li key={idx}>{item.itemName} (x{item.quantity})</li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{req.reason}</td>
                  <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={req.status} /></td>
                </tr>
              ))}
              {requests.filter(r => r.requesterId === currentUser?.id).length === 0 && (
                <tr><td colSpan={4} className="px-6 py-4 text-center text-gray-500">ไม่พบประวัติการเบิก</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* View: New Request */}
      {activeTab === 'NEW_REQUEST' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-3xl mx-auto">
          <h3 className="text-lg font-medium text-gray-900 mb-4">กรอกข้อมูลการเบิกพัสดุ</h3>
          <form onSubmit={submitRequest} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-gray-700">ชื่อผู้เบิก</label>
                  <input type="text" disabled value={currentUser?.name} className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md p-2 text-gray-500" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700">หน่วยงาน/แผนก</label>
                  <input type="text" disabled value={currentUser?.department} className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md p-2 text-gray-500" />
               </div>
            </div>

            <div className="border p-4 rounded-md border-gray-200 bg-gray-50">
              <h4 className="text-sm font-medium text-gray-700 mb-2">เลือกรายการพัสดุ</h4>
              <div className="flex gap-2 mb-2">
                <select 
                  className="flex-1 border border-gray-300 rounded-md p-2"
                  value={currentItemId}
                  onChange={(e) => setCurrentItemId(e.target.value)}
                >
                  {inventory.map(item => (
                    <option key={item.id} value={item.id} disabled={item.quantity === 0}>
                       {item.name} (คงเหลือ: {item.quantity} {item.unit}) {item.quantity === 0 ? '- หมด' : ''}
                    </option>
                  ))}
                </select>
                <input 
                  type="number" 
                  min="1" 
                  className="w-20 border border-gray-300 rounded-md p-2" 
                  value={currentItemQty}
                  onChange={(e) => setCurrentItemQty(parseInt(e.target.value))}
                />
                <button 
                  type="button" 
                  onClick={handleAddItemToRequest}
                  className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700"
                >
                  <Plus size={20} />
                </button>
              </div>

              {/* Added Items List */}
              {newRequestItems.length > 0 && (
                <div className="mt-2 bg-white border border-gray-200 rounded-md overflow-hidden">
                   {newRequestItems.map((item, idx) => (
                     <div key={idx} className="flex justify-between items-center p-2 border-b last:border-0 text-sm">
                       <span>{item.itemName} x {item.quantity}</span>
                       <button type="button" onClick={() => handleRemoveItemFromRequest(idx)} className="text-red-500 hover:text-red-700"><Trash size={16} /></button>
                     </div>
                   ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">เหตุผลในการเบิก</label>
              <textarea 
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="เช่น ใช้สำหรับการจัดกิจกรรมวันวิทยาศาสตร์"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">วันที่ต้องการใช้</label>
              <input 
                type="date" 
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                value={dateRequired}
                onChange={(e) => setDateRequired(e.target.value)}
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
              >
                ส่งคำขอเบิก
              </button>
            </div>
          </form>
        </div>
      )}

      {/* View: Approval */}
      {activeTab === 'APPROVAL' && isApprover && (
        <div className="space-y-4">
           {requests.filter(r => r.status === RequestStatus.PENDING).length === 0 ? (
             <div className="p-8 text-center text-gray-500 bg-white rounded-lg border border-gray-100">ไม่มีรายการรออนุมัติ</div>
           ) : (
             requests.filter(r => r.status === RequestStatus.PENDING).map(req => (
               <div key={req.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                 <div className="flex-1">
                   <div className="flex items-center gap-2 mb-2">
                     <span className="font-bold text-gray-900">{req.requesterName}</span>
                     <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{req.department}</span>
                     <span className="text-xs text-gray-500 ml-auto md:ml-2">{req.dateRequested}</span>
                   </div>
                   <div className="text-sm text-gray-700 mb-2">
                     <span className="font-medium">เหตุผล:</span> {req.reason} (ใช้วันที่ {req.dateRequired})
                   </div>
                   <div className="bg-gray-50 p-3 rounded-md">
                     <p className="text-xs font-medium text-gray-500 uppercase mb-1">รายการที่ขอ</p>
                     <ul className="text-sm space-y-1">
                       {req.items.map((item, idx) => (
                         <li key={idx} className="flex justify-between">
                            <span>- {item.itemName}</span>
                            <span className="font-semibold">x{item.quantity}</span>
                         </li>
                       ))}
                     </ul>
                   </div>
                 </div>
                 <div className="flex flex-row gap-2">
                   <button 
                    onClick={() => updateRequestStatus(req.id, RequestStatus.APPROVED)}
                    className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                   >
                     <Check size={18} /> อนุมัติ
                   </button>
                   <button 
                    onClick={() => {
                      const reason = prompt("ระบุเหตุผลที่ไม่อนุมัติ:");
                      if (reason) updateRequestStatus(req.id, RequestStatus.REJECTED, reason);
                    }}
                    className="flex items-center gap-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                   >
                     <X size={18} /> ไม่อนุมัติ
                   </button>
                 </div>
               </div>
             ))
           )}
        </div>
      )}
    </div>
  );
};

export default Requisition;