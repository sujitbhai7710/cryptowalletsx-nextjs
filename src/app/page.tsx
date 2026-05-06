'use client';

import { useWalletStore } from '@/store/wallet-store';
import { HomeScreen } from '@/components/arc/home-screen';
import { WalletScreen } from '@/components/arc/wallet-screen';

export default function Home() {
  const { address } = useWalletStore();

  if (address) {
    return <WalletScreen />;
  }

  return <HomeScreen />;
}
