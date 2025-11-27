import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Role, User } from '../types';
import { Plus, Edit2, Trash2, X, Shield, User as UserIcon } from 'lucide-react';

const UserManagement: React.FC = () => {
  const { users, addUser, updateUser, deleteUser, currentUser } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const initialFormState: Partial<User> = {
    username: '', password: '', name: '', role: Role.TEACHER, position: '', department: ''
  };
  const [formData, setFormData] = useState<Partial<User>>(initialFormState);

  // Only Admin can see this
  if (currentUser?.role !== Role.ADMIN) return <div>Access Denied</div>;

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData(user); // password usually shouldn't be pre-filled for security, but ok for mock
    } else {
      setEditingUser(null);
      setFormData(initialFormState);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser({ ...editingUser, ...formData } as User);
    } else {
      addUser(formData as Omit<User, 'id'>);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (id === currentUser.id) {
      alert("ไม่สามารถลบบัญชีตัวเองได้");
      return;
    }
    if (window.confirm('ยืนยันการลบผู้ใช้งานนี้?')) {
      deleteUser(id);
    }
  };

  const RoleBadge = ({ role }: { role: Role }) => {
    switch(role) {
      case Role.ADMIN: return <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">ผู้ดูแลระบบ</span>;
      case Role.STAFF: return <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">เจ้าหน้าที่พัสดุ</span>;
      default: return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">ครู/บุคลากร</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">จัดการผู้ใช้งาน (User Management)</h2>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          <Plus size={18} /> เพิ่มผู้ใช้งานใหม่
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ชื่อ-นามสกุล</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ตำแหน่ง/แผนก</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">สิทธิ์การใช้งาน</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">จัดการ</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                        <UserIcon size={16} />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.username}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.position} <br/><span className="text-xs text-gray-400">{user.department}</span></td>
                  <td className="px-6 py-4 whitespace-nowrap"><RoleBadge role={user.role} /></td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleOpenModal(user)} className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-900 disabled:opacity-50" disabled={user.id === currentUser.id}>
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingUser ? 'แก้ไขข้อมูลผู้ใช้' : 'เพิ่มผู้ใช้งานใหม่'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Username</label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <input
                    type="text"
                    required
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700">ตำแหน่ง</label>
                    <input
                      type="text"
                      required
                      value={formData.position}
                      onChange={e => setFormData({...formData, position: e.target.value})}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">แผนก/กลุ่มสาระ</label>
                    <input
                      type="text"
                      required
                      value={formData.department}
                      onChange={e => setFormData({...formData, department: e.target.value})}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    />
                 </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">สิทธิ์การใช้งาน</label>
                <div className="mt-2 space-x-4">
                   <label className="inline-flex items-center">
                     <input type="radio" className="form-radio" name="role" checked={formData.role === Role.TEACHER} onChange={() => setFormData({...formData, role: Role.TEACHER})} />
                     <span className="ml-2">ครู/อาจารย์</span>
                   </label>
                   <label className="inline-flex items-center">
                     <input type="radio" className="form-radio" name="role" checked={formData.role === Role.STAFF} onChange={() => setFormData({...formData, role: Role.STAFF})} />
                     <span className="ml-2">เจ้าหน้าที่พัสดุ</span>
                   </label>
                   <label className="inline-flex items-center">
                     <input type="radio" className="form-radio" name="role" checked={formData.role === Role.ADMIN} onChange={() => setFormData({...formData, role: Role.ADMIN})} />
                     <span className="ml-2">ผู้ดูแลระบบ</span>
                   </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;