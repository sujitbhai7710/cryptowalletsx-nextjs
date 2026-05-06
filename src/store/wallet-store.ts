import { create } from 'zustand';
import type { WalletTab } from '@/lib/arc-types';

interface WalletState {
  address: string;
  activeTab: WalletTab;
  setAddress: (address: string) => void;
  setActiveTab: (tab: WalletTab) => void;
  reset: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  address: '',
  activeTab: 'stats',
  setAddress: (address: string) => set({ address, activeTab: 'stats' }),
  setActiveTab: (activeTab: WalletTab) => set({ activeTab }),
  reset: () => set({ address: '', activeTab: 'stats' }),
}));
