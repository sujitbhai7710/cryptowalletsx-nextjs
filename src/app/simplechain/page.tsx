export const runtime = 'edge';
'use client';

import { Suspense } from 'react';
import { useWalletStore } from '@/store/wallet-store';
import { HomeScreen } from '@/components/simplechain/home-screen';
import { WalletScreen } from '@/components/simplechain/wallet-screen';
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

function SimpleChainPageContent() {
  const { address, setAddress } = useWalletStore();
  const searchParams = useSearchParams();

  // Handle address from URL query parameter (from home page search)
  useEffect(() => {
    const addr = searchParams.get('address');
    if (addr && /^0x[a-fA-F0-9]{40}$/.test(addr)) {
      setAddress(addr);
    }
  }, [searchParams, setAddress]);

  if (address) {
    return <WalletScreen />;
  }

  return <HomeScreen />;
}

export default function SimpleChainPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SimpleChainPageContent />
    </Suspense>
  );
}
