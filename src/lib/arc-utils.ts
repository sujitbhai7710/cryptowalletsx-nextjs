import type { AddressDetails, Transaction, TokenTransfer, TokenBalance, NFTItem, AllToken, WalletStats } from './arc-types';

const ARC_RPC_BASE = 'https://testnet.arcscan.app/api/v2';

export async function fetchArcData<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${ARC_RPC_BASE}${endpoint}`, {
    headers: { 'Accept': 'application/json' },
    next: { revalidate: 30 },
  });
  if (!res.ok) {
    throw new Error(`Arc API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export function truncateAddress(address: string, chars: number = 4): string {
  if (!address) return '';
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Convert wei value to native token amount
 * Arc Testnet API returns all values in 18-decimal format (standard ETH wei)
 * even though the native currency is USDC (6 display decimals)
 */
export function weiToNative(weiValue: string, decimals: number = 18): string {
  const val = BigInt(weiValue || '0');
  if (val === BigInt(0)) return '0';
  const divisor = BigInt(10 ** decimals);
  const whole = val / divisor;
  const remainder = val % divisor;
  const decimalStr = remainder.toString().padStart(decimals, '0').slice(0, 6);
  // Remove trailing zeros but keep at least 2 decimal places
  let result = `${whole}.${decimalStr}`;
  const parts = result.split('.');
  if (parts.length === 2) {
    let dec = parts[1].replace(/0+$/, '');
    if (dec.length < 2) dec = dec.padEnd(2, '0');
    result = `${parts[0]}.${dec}`;
  }
  return result || '0';
}

export function formatNumber(num: number, decimals: number = 2): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(decimals)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(decimals)}K`;
  return num.toFixed(decimals);
}

export function formatUSD(value: string | number): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num) || num === 0) return '$0.00';
  if (num < 0.01 && num > 0) return '<$0.01';
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `$${(num / 1_000).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

export function timeAgo(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 0) return 'just now';
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  return `${Math.floor(seconds / 2592000)}mo ago`;
}

export function calculateWalletStats(
  addressDetails: AddressDetails | null,
  transactions: Transaction[],
  tokenTransfers: TokenTransfer[],
  tokenBalances: TokenBalance[],
  nfts: NFTItem[],
  allTokens: AllToken[]
): WalletStats {
  const address = addressDetails?.hash?.toLowerCase() || '';

  // Transaction categorization
  const outTx = transactions.filter(tx => tx.from?.hash?.toLowerCase() === address);
  const inTx = transactions.filter(tx => tx.to?.hash?.toLowerCase() === address);
  const approveTx = transactions.filter(tx =>
    tx.method?.toLowerCase() === 'approve' ||
    tx.method?.toLowerCase() === 'setapprovalforall' ||
    tx.method?.toLowerCase() === 'approveall'
  );
  const deployTx = transactions.filter(tx =>
    tx.to === null && tx.from?.hash?.toLowerCase() === address
  );

  // Unique contracts interacted with
  const uniqueContractSet = new Set<string>();
  transactions.forEach(tx => {
    if (tx.to?.hash && tx.to.is_contract && tx.to.hash.toLowerCase() !== address) {
      uniqueContractSet.add(tx.to.hash.toLowerCase());
    }
    if (tx.from?.is_contract && tx.from.hash.toLowerCase() !== address) {
      uniqueContractSet.add(tx.from.hash.toLowerCase());
    }
  });

  // Volume: sum of native token transfers
  // Arc API returns all values in 18-decimal format (standard ETH wei)
  const totalVolume = transactions.reduce((sum, tx) => sum + BigInt(String(tx.value || '0')), BigInt(0));
  const totalFees = transactions.reduce((sum, tx) => sum + BigInt(tx.fee?.value || '0'), BigInt(0));

  // Balance - API returns in 18-decimal format, USDC is $1
  const balance = addressDetails?.coin_balance || '0';
  const balanceNative = weiToNative(balance, 18);
  const balanceUSD = formatUSD(balanceNative);

  // Volume in USDC (18 decimals from API)
  const volumeNative = weiToNative(totalVolume.toString(), 18);
  const volumeUSD = formatUSD(volumeNative);

  // Fees in USDC (18 decimals from API)
  const feesNative = weiToNative(totalFees.toString(), 18);
  const feesUSD = formatUSD(feesNative);

  // NFT counts - unique NFT collections (different contract addresses)
  const nftCollections = new Set<string>();
  nfts.forEach(nft => {
    nftCollections.add(nft.token.address_hash.toLowerCase());
  });
  const nftUnique = nftCollections.size;

  // NFT mints - count incoming NFT transfers (ERC-721 / ERC-1155)
  const nftTransfers = tokenTransfers.filter(tf =>
    (tf.token?.type === 'ERC-721' || tf.token?.type === 'ERC-1155') &&
    tf.to?.hash?.toLowerCase() === address
  );
  // Unique NFT collections minted
  const uniqueMintCollections = new Set<string>();
  nftTransfers.forEach(tf => {
    uniqueMintCollections.add(tf.token.address_hash.toLowerCase());
  });
  const uniqueNFTs = uniqueMintCollections.size;
  const totalMints = nftTransfers.length;

  // ERC-20 token count
  const tokenUnique = allTokens.filter(t => t.token.type === 'ERC-20').length;

  const contractInteractions = uniqueContractSet.size;
  const totalInteractions = outTx.length;

  // Most interacted contract
  const contractCounts = new Map<string, number>();
  transactions.forEach(tx => {
    if (tx.to?.hash && tx.to.is_contract) {
      contractCounts.set(tx.to.hash.toLowerCase(), (contractCounts.get(tx.to.hash.toLowerCase()) || 0) + 1);
    }
  });
  let mostInteractedContract = '';
  let mostInteractedContractCount = 0;
  contractCounts.forEach((count, hash) => {
    if (count > mostInteractedContractCount) {
      mostInteractedContractCount = count;
      mostInteractedContract = hash;
    }
  });

  // Token usage counts
  const tokenCounts = new Map<string, number>();
  tokenTransfers.forEach(tf => {
    const sym = tf.token?.symbol || 'Unknown';
    tokenCounts.set(sym, (tokenCounts.get(sym) || 0) + 1);
  });
  let mostUsedToken = 'USDC';
  let mostUsedTokenCount = 0;
  tokenCounts.forEach((count, sym) => {
    if (count > mostUsedTokenCount) {
      mostUsedTokenCount = count;
      mostUsedToken = sym;
    }
  });

  const tokenDiversity = tokenCounts.size;

  // Activity streak calculation
  const timestamps = transactions.map(tx => new Date(tx.timestamp).getTime()).filter(Boolean);
  const sortedTimestamps = timestamps.sort((a, b) => a - b);

  let currentStreak = 0;
  let bestStreak = 0;
  if (sortedTimestamps.length > 0) {
    const days = new Set(sortedTimestamps.map(t => Math.floor(t / 86400000)));
    const sortedDays = Array.from(days).sort((a, b) => b - a);
    let streak = 1;
    bestStreak = 1;
    for (let i = 1; i < sortedDays.length; i++) {
      if (sortedDays[i - 1] - sortedDays[i] === 1) {
        streak++;
        bestStreak = Math.max(bestStreak, streak);
      } else {
        streak = 1;
      }
    }
    const today = Math.floor(Date.now() / 86400000);
    currentStreak = 0;
    for (const d of sortedDays) {
      if (today - d === currentStreak) {
        currentStreak++;
      } else {
        break;
      }
    }
    bestStreak = Math.max(bestStreak, currentStreak);
  }

  const lastActivity = timestamps.length > 0
    ? timeAgo(new Date(Math.max(...timestamps)).toISOString())
    : 'No activity';

  // Wallet age - based on first transaction
  const createdAt = addressDetails?.created_at || null;
  const walletAge = createdAt
    ? Math.floor((Date.now() - new Date(createdAt).getTime()) / 86400000)
    : (sortedTimestamps.length > 0 ? Math.floor((Date.now() - Math.min(...sortedTimestamps)) / 86400000) : 0);

  const uniqueDays = new Set(timestamps.map(t => Math.floor(t / 86400000)));
  const uniqueWeeks = new Set(timestamps.map(t => Math.floor(t / (86400000 * 7))));
  const uniqueMonths = new Set(timestamps.map(t => new Date(t).getMonth() + '-' + new Date(t).getFullYear()));

  // DeFi method definitions (used for score calculation and 7-day breakdown)
  const swapMethods = ['swap', 'swapexacttokensfortokens', 'swapexactethfortokens', 'swaptokensforexacttokens', 'swaptokensforexacteth', 'swapexacttokensforeth'];
  const liquidityMethods = ['addliquidity', 'removeliquidity', 'addliquidityeth', 'removeliquidityeth'];
  const stakingMethods = ['stake', 'unstake', 'withdraw', 'claim', 'claimrewards', 'enter', 'leave'];
  const lendingMethods = ['deposit', 'borrow', 'repay', 'redeem', 'liquidate'];
  const bridgeMethods = ['bridge', 'deposit', 'withdrawandcall', 'requestl2transaction'];
  const governanceMethods = ['propose', 'vote', 'castvote', 'execute', 'queue'];

  // DeFi total activity count (all categories, all time)
  const allDeFiMethods = [
    ...swapMethods, ...liquidityMethods, ...stakingMethods,
    ...lendingMethods, ...bridgeMethods, ...governanceMethods
  ];
  const totalDeFiActivities = transactions.filter(tx =>
    allDeFiMethods.some(m => tx.method?.toLowerCase().includes(m))
  ).length;

  // Volume in USD numeric value for score calculation
  const volumeNum = parseFloat(volumeNative) || 0;

  // Score calculation using logarithmic/diminishing returns scaling (matching zkcodex)
  // Verified against zkcodex scores for 3 wallets:
  //   Wallet 1 (63 txns, 16 contracts, $0 vol, 0 defi, 5d age, 6 streak): zkcodex=18.8, ours≈18.4
  //   Wallet 2 (4236 txns, 32 contracts, $1203 vol, 769 defi, 98d age, 91 streak): zkcodex=55.3, ours≈55.9
  //   Wallet 3 (148 txns, 40 contracts, $56 vol, 19 defi, 2d age, 3 streak): zkcodex=29.6, ours≈29.7
  let score = 0;
  // Transactions: logarithmic scale, max 8 points
  score += Math.min(Math.log10(1 + transactions.length) * 2.5, 8);
  // Unique contracts: logarithmic scale, max 10 points
  score += Math.min(Math.log10(1 + uniqueContractSet.size) * 5, 10);
  // Volume: square root scale, max 11 points
  score += Math.min(Math.sqrt(volumeNum) * 0.35, 11);
  // NFT mints (unique collections): logarithmic scale, max 6 points
  score += Math.min(Math.log10(1 + uniqueNFTs) * 3, 6);
  // DeFi activity: square root scale, max 12 points
  score += Math.min(Math.sqrt(totalDeFiActivities) * 1.3, 12);
  // Wallet age: logarithmic scale, max 6 points
  score += Math.min(Math.log10(1 + walletAge) * 3, 6);
  // Best streak: logarithmic scale, max 6 points
  score += Math.min(Math.log10(1 + bestStreak) * 3, 6);
  // Token diversity: linear scale, max 4 points
  score += Math.min(tokenDiversity, 4);
  score = Math.min(Math.round(score * 10) / 10, 100);

  // Rank system matching zkcodex medal tiers
  let rank = 'BRONZE';
  if (score >= 90) rank = 'DIAMOND';
  else if (score >= 70) rank = 'PLATINUM';
  else if (score >= 50) rank = 'GOLD';
  else if (score >= 30) rank = 'SILVER';

  // Analysis metrics
  const totalTxs = transactions.length || 1;
  const feePerTx = totalFees / BigInt(totalTxs);
  const volumePerTx = totalVolume / BigInt(totalTxs);

  const contractCount = uniqueContractSet.size || 1;
  const nftCount = Math.max(nftUnique, 1);
  const contractNftRatio = (contractCount / nftCount).toFixed(2);

  const dailyAvg = walletAge > 0 ? (transactions.length / walletAge).toFixed(2) : transactions.length.toFixed(2);
  const monthlyAvg = walletAge > 0 ? (transactions.length / Math.max(walletAge / 30, 1)).toFixed(2) : transactions.length.toFixed(2);

  const highestVolumeTx = transactions.length > 0
    ? formatUSD(weiToNative(String(transactions.reduce((max, tx) =>
        BigInt(String(tx.value)) > BigInt(String(max.value)) ? tx : max, transactions[0]).value), 18))
    : '$0.00';

  const approvalRate = totalTxs > 0 ? ((approveTx.length / totalTxs) * 100).toFixed(1) : '0.0';

  // 7-day changes
  const sevenDaysAgo = Date.now() - 7 * 86400000;
  const recentTxs = transactions.filter(tx => new Date(tx.timestamp).getTime() > sevenDaysAgo);
  const recentTokenTransfers = tokenTransfers.filter(tf => new Date(tf.timestamp).getTime() > sevenDaysAgo);
  const recentNftTransfers = recentTokenTransfers.filter(tf =>
    tf.token?.type === 'ERC-721' || tf.token?.type === 'ERC-1155'
  );

  const countDeFiActivities = (methods: string[], txSet: Transaction[] = transactions) => {
    const matchedTxs = txSet.filter(tx =>
      methods.some(m => tx.method?.toLowerCase().includes(m))
    );
    const uniqueContracts = new Set(matchedTxs.map(tx => tx.to?.hash?.toLowerCase()).filter(Boolean) as string[]);
    return { activities: matchedTxs.length, protocols: uniqueContracts.size };
  };

  // 7-day DeFi breakdown for display
  const staking = countDeFiActivities(stakingMethods, recentTxs);
  const swapping = countDeFiActivities(swapMethods, recentTxs);
  const liquidity = countDeFiActivities(liquidityMethods, recentTxs);
  const lending = countDeFiActivities(lendingMethods, recentTxs);
  const bridge = countDeFiActivities(bridgeMethods, recentTxs);
  const governance = countDeFiActivities(governanceMethods, recentTxs);

  return {
    score,
    rank,
    totalTransactions: transactions.length,
    outTransactions: outTx.length,
    inTransactions: inTx.length,
    approveCount: approveTx.length,
    uniqueContracts: uniqueContractSet.size,
    deployCount: deployTx.length,
    totalInteractions,
    volumeUSD,
    volumeNative: `${volumeNative} USDC`,
    uniqueNFTs,
    totalMints,
    feesUSD,
    feesNative: `${feesNative} USDC`,
    balanceUSD,
    balanceNative: `${balanceNative} USDC`,
    stakingActivities: staking.activities,
    stakingProtocols: staking.protocols,
    swapActivities: swapping.activities,
    swapProtocols: swapping.protocols,
    liquidityActivities: liquidity.activities,
    liquidityProtocols: liquidity.protocols,
    lendingActivities: lending.activities,
    lendingProtocols: lending.protocols,
    bridgeActivities: bridge.activities,
    bridgeProtocols: bridge.protocols,
    governanceActivities: governance.activities,
    governanceProtocols: governance.protocols,
    uniqueTokenTrades: tokenCounts.size,
    totalTrades: tokenTransfers.length,
    nftUnique,
    tokenUnique,
    currentStreak,
    bestStreak,
    lastActivity,
    walletAge,
    daysActive: uniqueDays.size,
    weeksActive: uniqueWeeks.size,
    monthsActive: uniqueMonths.size,
    createdAt,
    sevenDayChange: {
      interactions: recentTxs.length,
      contracts: new Set(recentTxs.filter(tx => tx.to?.is_contract).map(tx => tx.to?.hash?.toLowerCase()).filter(Boolean)).size,
      volume: recentTxs.length,
      nfts: recentNftTransfers.length,
      fees: recentTxs.length,
      staking: staking.activities,
      tokens: recentTokenTransfers.length,
    },
    feePerTransaction: `${weiToNative(feePerTx.toString(), 18)} USDC / ${formatUSD(weiToNative(feePerTx.toString(), 18))}`,
    volumePerTransaction: `${weiToNative(volumePerTx.toString(), 18)} USDC / ${formatUSD(weiToNative(volumePerTx.toString(), 18))}`,
    contractNftRatio,
    dailyTxAverage: dailyAvg,
    monthlyTxAverage: monthlyAvg,
    highestVolumeTx,
    approvalRate: `${approvalRate}%`,
    mostInteractedContract,
    mostInteractedContractCount,
    tokenDiversity,
    mostUsedToken,
    mostUsedTokenCount,
  };
}

export function getTransactionCalendarData(transactions: Transaction[]): Map<string, number> {
  const calendar = new Map<string, number>();
  transactions.forEach(tx => {
    const date = new Date(tx.timestamp);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    calendar.set(key, (calendar.get(key) || 0) + 1);
  });
  return calendar;
}

export function getNetworkInfo() {
  return {
    chainId: '5042002',
    networkName: 'Arc Testnet',
    nativeCurrency: 'USDC',
    walletType: 'EVM',
    rpcEndpoints: [
      'https://rpc.testnet.arc.network',
      'https://rpc.quicknode.testnet.arc.network',
      'https://rpc.blockdaemon.testnet.arc.network',
      'https://rpc.drpc.testnet.arc.network',
    ],
    blockExplorer: 'https://testnet.arcscan.app',
    usdcTokenAddress: '0x3600000000000000000000000000000000000000',
    faucet: 'https://faucet.circle.com',
    features: [
      { name: 'GM', description: 'Daily GM streak builder', url: '#' },
      { name: 'Deployer', description: 'Smart contract deployer', url: '#' },
      { name: 'Counter', description: 'On-chain counter interaction', url: '#' },
      { name: 'MemorialNFT', description: 'Memorial NFT minter', url: '#' },
      { name: 'FactoryDeployer', description: 'Factory contract deployer', url: '#' },
    ],
  };
}

export function isValidEvmAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}
