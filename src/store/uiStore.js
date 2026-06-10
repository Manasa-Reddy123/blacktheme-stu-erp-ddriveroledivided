import { create } from 'zustand';

const useUIStore = create((set) => ({
  collapsed: false,
  setCollapsed: (v) => set({ collapsed: v }),
}));

export default useUIStore;
