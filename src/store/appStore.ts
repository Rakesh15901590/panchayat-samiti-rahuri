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

  // Actions
  addWork: (scheme: string, work: any) => void;
  updateWork: (scheme: string, id: string, work: any) => void;
  deleteWork: (scheme: string, id: string) => void;
  addCashbookEntry: (entry: any) => void;
  deleteCashbookEntry: (id: string) => void;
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

  addWork: (scheme, work) => set((state) => {
    if (scheme === 'Jan Suvidha') return { janSuvidhaWorks: [...state.janSuvidhaWorks, work] };
    if (scheme === 'Nagari Suvidha') return { nagariSuvidhaWorks: [...state.nagariSuvidhaWorks, work] };
    if (scheme === 'Thakare Yojana') return { thakareWorks: [...state.thakareWorks, work] };
    return state;
  }),
  
  updateWork: (scheme, id, updatedWork) => set((state) => {
    if (scheme === 'Jan Suvidha') return { janSuvidhaWorks: state.janSuvidhaWorks.map(w => w.id === id ? { ...w, ...updatedWork } : w) };
    if (scheme === 'Nagari Suvidha') return { nagariSuvidhaWorks: state.nagariSuvidhaWorks.map(w => w.id === id ? { ...w, ...updatedWork } : w) };
    if (scheme === 'Thakare Yojana') return { thakareWorks: state.thakareWorks.map(w => w.id === id ? { ...w, ...updatedWork } : w) };
    return state;
  }),

  deleteWork: (scheme, id) => set((state) => {
    if (scheme === 'Jan Suvidha') return { janSuvidhaWorks: state.janSuvidhaWorks.filter(w => w.id !== id) };
    if (scheme === 'Nagari Suvidha') return { nagariSuvidhaWorks: state.nagariSuvidhaWorks.filter(w => w.id !== id) };
    if (scheme === 'Thakare Yojana') return { thakareWorks: state.thakareWorks.filter(w => w.id !== id) };
    return state;
  }),

  addCashbookEntry: (entry) => set((state) => ({
    cashbookEntries: [...state.cashbookEntries, entry]
  })),

  deleteCashbookEntry: (id) => set((state) => ({
    cashbookEntries: state.cashbookEntries.filter(e => e.id !== id)
  }))
}));
