import React from 'react';
import { AppProvider, useApp } from './AppContext';
import { ViewState, Role } from './types';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Inventory from './views/Inventory';
import Requisition from './views/Requisition';
import UserManagement from './views/UserManagement';
import Reports from './views/Reports';
import { 
  LayoutDashboard, Box, FileText, Users, LogOut, Menu, X, BarChart 
} from 'lucide-react';

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-blue-800 text-white shadow-md' 
        : 'text-gray-300 hover:bg-blue-900 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

const MainLayout = () => {
  const { currentUser, logout, currentView, setView } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const isAdmin = currentUser?.role === Role.ADMIN;
  const isStaff = currentUser?.role === Role.STAFF;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-0'
        } bg-blue-950 flex flex-col transition-all duration-300 ease-in-out overflow-hidden print:hidden`}
      >
        <div className="p-6 flex items-center space-x-3 border-b border-blue-900">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-900 font-bold text-xl">
            ส
          </div>
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="text-white font-bold">โรงเรียนวัดสังเวช</h1>
            <p className="text-blue-300 text-xs">ระบบบริหารพัสดุ</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="ภาพรวม (Dashboard)" 
            active={currentView === ViewState.DASHBOARD} 
            onClick={() => setView(ViewState.DASHBOARD)} 
          />
          <SidebarItem 
            icon={Box} 
            label="คลังพัสดุ" 
            active={currentView === ViewState.INVENTORY} 
            onClick={() => setView(ViewState.INVENTORY)} 
          />
          <SidebarItem 
            icon={FileText} 
            label="เบิกพัสดุ" 
            active={currentView === ViewState.REQUISITION} 
            onClick={() => setView(ViewState.REQUISITION)} 
          />
          
          {(isAdmin || isStaff) && (
            <>
              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                สำหรับเจ้าหน้าที่
              </div>
              <SidebarItem 
                icon={BarChart} 
                label="รายงาน" 
                active={currentView === ViewState.REPORTS} 
                onClick={() => setView(ViewState.REPORTS)} 
              />
            </>
          )}

          {isAdmin && (
             <SidebarItem 
               icon={Users} 
               label="จัดการผู้ใช้งาน" 
               active={currentView === ViewState.USERS} 
               onClick={() => setView(ViewState.USERS)} 
             />
          )}
        </div>

        <div className="p-4 border-t border-blue-900">
          <div className="flex items-center space-x-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center text-white text-sm">
              {currentUser?.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{currentUser?.name}</p>
              <p className="text-xs text-blue-300 truncate">{currentUser?.position}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white py-2 rounded-md transition-colors text-sm"
          >
            <LogOut size={16} />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm h-16 flex items-center px-6 justify-between print:hidden">
          <button onClick={toggleSidebar} className="text-gray-500 hover:text-gray-700">
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="text-gray-500 text-sm">
            {new Date().toLocaleDateString('th-TH', { 
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
            })}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {currentView === ViewState.DASHBOARD && <Dashboard />}
          {currentView === ViewState.INVENTORY && <Inventory />}
          {currentView === ViewState.REQUISITION && <Requisition />}
          {currentView === ViewState.USERS && <UserManagement />}
          {currentView === ViewState.REPORTS && <Reports />}
        </div>
      </main>
    </div>
  );
};

const AppContent = () => {
  const { currentUser } = useApp();
  
  if (!currentUser) {
    return <Login />;
  }

  return <MainLayout />;
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;