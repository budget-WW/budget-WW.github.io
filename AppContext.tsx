import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, InventoryItem, RequisitionRequest, Role, RequestStatus, ViewState } from './types';
import { INITIAL_USERS, INITIAL_INVENTORY, INITIAL_REQUESTS } from './constants';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  inventory: InventoryItem[];
  requests: RequisitionRequest[];
  currentView: ViewState;
  
  // Actions
  login: (username: string, password: string) => boolean;
  logout: () => void;
  setView: (view: ViewState) => void;
  
  // Inventory Actions
  addItem: (item: Omit<InventoryItem, 'id' | 'updatedAt'>) => void;
  updateItem: (item: InventoryItem) => void;
  deleteItem: (id: string) => void;
  
  // User Actions
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;

  // Request Actions
  createRequest: (req: Omit<RequisitionRequest, 'id' | 'status' | 'dateRequested' | 'requesterName' | 'requesterId' | 'department'>) => void;
  updateRequestStatus: (id: string, status: RequestStatus, rejectionReason?: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [requests, setRequests] = useState<RequisitionRequest[]>(INITIAL_REQUESTS);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LOGIN);

  const login = (u: string, p: string) => {
    const user = users.find(usr => usr.username === u && usr.password === p);
    if (user) {
      setCurrentUser(user);
      setCurrentView(ViewState.DASHBOARD);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentView(ViewState.LOGIN);
  };

  const setView = (view: ViewState) => setCurrentView(view);

  // Inventory Logic
  const addItem = (item: Omit<InventoryItem, 'id' | 'updatedAt'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      updatedAt: new Date().toISOString()
    };
    setInventory([...inventory, newItem]);
  };

  const updateItem = (updatedItem: InventoryItem) => {
    setInventory(inventory.map(i => i.id === updatedItem.id ? { ...updatedItem, updatedAt: new Date().toISOString() } : i));
  };

  const deleteItem = (id: string) => {
    setInventory(inventory.filter(i => i.id !== id));
  };

  // User Logic
  const addUser = (user: Omit<User, 'id'>) => {
    const newUser: User = {
      ...user,
      id: Math.random().toString(36).substr(2, 9)
    };
    setUsers([...users, newUser]);
  };

  const updateUser = (updatedUser: User) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // Request Logic
  const createRequest = (req: Omit<RequisitionRequest, 'id' | 'status' | 'dateRequested' | 'requesterName' | 'requesterId' | 'department'>) => {
    if (!currentUser) return;
    const newReq: RequisitionRequest = {
      ...req,
      id: Math.random().toString(36).substr(2, 9),
      status: RequestStatus.PENDING,
      dateRequested: new Date().toISOString().split('T')[0],
      requesterId: currentUser.id,
      requesterName: currentUser.name,
      department: currentUser.department
    };
    setRequests([newReq, ...requests]);
  };

  const updateRequestStatus = (id: string, status: RequestStatus, rejectionReason?: string) => {
    setRequests(requests.map(r => {
      if (r.id === id) {
        // If approved, deduct inventory
        if (status === RequestStatus.APPROVED && r.status !== RequestStatus.APPROVED) {
          const newInventory = [...inventory];
          r.items.forEach(reqItem => {
            const invItemIndex = newInventory.findIndex(i => i.id === reqItem.itemId);
            if (invItemIndex !== -1) {
              newInventory[invItemIndex].quantity = Math.max(0, newInventory[invItemIndex].quantity - reqItem.quantity);
            }
          });
          setInventory(newInventory);
        }
        return { ...r, status, approverId: currentUser?.id, rejectionReason };
      }
      return r;
    }));
  };

  return (
    <AppContext.Provider value={{
      currentUser, users, inventory, requests, currentView,
      login, logout, setView,
      addItem, updateItem, deleteItem,
      addUser, updateUser, deleteUser,
      createRequest, updateRequestStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};