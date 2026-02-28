import { create } from 'zustand';
import { Language } from '../utils/translations';
import { dummyGPs, dummyJanSuvidhaWorks, dummyNagariSuvidhaWorks, dummyThakareWorks, dummyCashbook } from './dummyData';

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  user: any | null;
  setUser: (user: any | null) => void;
  
  // Data State
  gps: string[];
  janSuvidhaWorks: any[];
  nagariSuvidhaWorks: any[];
  thakareWorks: any[];
  cashbookEntries: any[];
  auditLogs: any[];

  // Actions
  addWork: (scheme: string, work: any) => void;
  updateWork: (scheme: string, id: string, work: any) => void;
  deleteWork: (scheme: string, id: string) => void;
  addCashbookEntry: (entry: any) => void;
  deleteCashbookEntry: (id: string) => void;
  bulkAddWorks: (scheme: string, works: any[]) => void;
  addAuditLog: (action: string, details: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  language: 'mr',
  setLanguage: (lang) => set({ language: lang }),
  user: { role: 'admin', name: 'Taluka Admin' },
  setUser: (user) => set({ user }),

  gps: dummyGPs,
  janSuvidhaWorks: dummyJanSuvidhaWorks,
  nagariSuvidhaWorks: dummyNagariSuvidhaWorks,
  thakareWorks: dummyThakareWorks,
  cashbookEntries: dummyCashbook,
  auditLogs: [
    { id: 1, user: 'Taluka Admin', action: 'System Login', time: new Date().toISOString(), details: 'Admin logged into the portal' }
  ],

  addWork: (scheme, work) => set((state) => {
    const log = { id: Date.now(), user: state.user?.name || 'Unknown', action: `Added Work in ${scheme}`, time: new Date().toISOString(), details: `Work: ${work.workName}` };
    const newState = { auditLogs: [log, ...state.auditLogs] };
    
    if (scheme === 'Jan Suvidha') return { ...newState, janSuvidhaWorks: [...state.janSuvidhaWorks, work] };
    if (scheme === 'Nagari Suvidha') return { ...newState, nagariSuvidhaWorks: [...state.nagariSuvidhaWorks, work] };
    if (scheme === 'Thakare Yojana') return { ...newState, thakareWorks: [...state.thakareWorks, work] };
    return state;
  }),
  
  updateWork: (scheme, id, updatedWork) => set((state) => {
    const log = { id: Date.now(), user: state.user?.name || 'Unknown', action: `Updated Work in ${scheme}`, time: new Date().toISOString(), details: `ID: ${id}` };
    const newState = { auditLogs: [log, ...state.auditLogs] };

    if (scheme === 'Jan Suvidha') return { ...newState, janSuvidhaWorks: state.janSuvidhaWorks.map(w => w.id === id ? { ...w, ...updatedWork } : w) };
    if (scheme === 'Nagari Suvidha') return { ...newState, nagariSuvidhaWorks: state.nagariSuvidhaWorks.map(w => w.id === id ? { ...w, ...updatedWork } : w) };
    if (scheme === 'Thakare Yojana') return { ...newState, thakareWorks: state.thakareWorks.map(w => w.id === id ? { ...w, ...updatedWork } : w) };
    return state;
  }),

  deleteWork: (scheme, id) => set((state) => {
    const log = { id: Date.now(), user: state.user?.name || 'Unknown', action: `Deleted Work in ${scheme}`, time: new Date().toISOString(), details: `ID: ${id}` };
    const newState = { auditLogs: [log, ...state.auditLogs] };

    if (scheme === 'Jan Suvidha') return { ...newState, janSuvidhaWorks: state.janSuvidhaWorks.filter(w => w.id !== id) };
    if (scheme === 'Nagari Suvidha') return { ...newState, nagariSuvidhaWorks: state.nagariSuvidhaWorks.filter(w => w.id !== id) };
    if (scheme === 'Thakare Yojana') return { ...newState, thakareWorks: state.thakareWorks.filter(w => w.id !== id) };
    return state;
  }),

  addCashbookEntry: (entry) => set((state) => ({
    cashbookEntries: [...state.cashbookEntries, entry],
    auditLogs: [{ id: Date.now(), user: state.user?.name || 'Unknown', action: 'Added Cashbook Entry', time: new Date().toISOString(), details: entry.workDescription }, ...state.auditLogs]
  })),

  deleteCashbookEntry: (id) => set((state) => ({
    cashbookEntries: state.cashbookEntries.filter(e => e.id !== id),
    auditLogs: [{ id: Date.now(), user: state.user?.name || 'Unknown', action: 'Deleted Cashbook Entry', time: new Date().toISOString(), details: `ID: ${id}` }, ...state.auditLogs]
  })),

  bulkAddWorks: (scheme, works) => set((state) => {
    const newWorks = works.map(w => ({
      ...w,
      id: Math.random().toString(36).substr(2, 9),
      completionPercentage: w.completionPercentage || 0,
      status: w.status || 'Ongoing'
    }));
    
    const log = { 
      id: Date.now(), 
      user: state.user?.name || 'Unknown', 
      action: `Bulk Import in ${scheme}`, 
      time: new Date().toISOString(), 
      details: `Imported ${newWorks.length} works` 
    };
    
    const newState = { auditLogs: [log, ...state.auditLogs] };

    if (scheme === 'Jan Suvidha') return { ...newState, janSuvidhaWorks: [...state.janSuvidhaWorks, ...newWorks] };
    if (scheme === 'Nagari Suvidha') return { ...newState, nagariSuvidhaWorks: [...state.nagariSuvidhaWorks, ...newWorks] };
    if (scheme === 'Thakare Yojana') return { ...newState, thakareWorks: [...state.thakareWorks, ...newWorks] };
    return state;
  }),

  addAuditLog: (action, details) => set((state) => ({
    auditLogs: [{ id: Date.now(), user: state.user?.name || 'Unknown', action, time: new Date().toISOString(), details }, ...state.auditLogs]
  }))
}));
