export interface AddressDetails {
  hash: string;
  implementations: string | null;
  is_contract: boolean;
  is_verified: boolean | null;
  name: string | null;
  private_tags: unknown[];
  public_tags: unknown[];
  watchlist_names: unknown[];
  ens_domain_name: string | null;
  coin_balance: string;
  exchange_rate: string | null;
  has_token_transfers: boolean;
  has_tokens: boolean;
  has_nft: boolean;
  token_instances_count: number;
  token_transfers_count: number;
  transactions_count: number;
  gas_usage: string;
  last_active_at: string | null;
  created_at: string | null;
  creator_address_hash: string | null;
  creation_tx_hash: string | null;
}

export interface TokenBalance {
  token: {
    address_hash: string;
    name: string | null;
    symbol: string | null;
    decimals: string | null;
    type: string;
    icon_url: string | null;
    holders_count: number | null;
    total_supply: string | null;
    exchange_rate: string | null;
    volume_24h: string | null;
  };
  value: string;
  token_id: string | null;
}

export interface Transaction {
  hash: string;
  from: { hash: string; is_contract: boolean } | null;
  to: { hash: string; is_contract: boolean } | null;
  value: string | number;
  fee: { type: string; value: string } | null;
  timestamp: string;
  method: string | null;
  status: string;
  gas_used: string | null;
  block_number: number;
  nonce: number;
  token_transfers: unknown[];
  result: string;
  confirmation_duration: unknown[];
  type: number | null;
  raw_input: string | null;
  max_fee_per_gas: string | null;
  max_priority_fee_per_gas: string | null;
  base_fee_per_gas: string | null;
  priority_fee: string | null;
  gas_price: string | null;
  has_error_in_internal_transactions: boolean | null;
  decoded_input: unknown | null;
  exchange_rate: string | null;
}

export interface TokenTransfer {
  from: { hash: string; is_contract: boolean };
  to: { hash: string; is_contract: boolean };
  token: {
    address_hash: string;
    name: string | null;
    symbol: string | null;
    decimals: string | null;
    type: string;
    icon_url: string | null;
  };
  total: { decimals: string; value: string };
  timestamp: string;
  transaction_hash: string;
  method: string;
  type: string;
}

export interface BalanceHistoryItem {
  block_number: number;
  block_timestamp: string;
  delta: string | null;
  transaction_hash: string | null;
  value: string;
}

export interface NFTItem {
  id: number;
  token: {
    address_hash: string;
    name: string | null;
    symbol: string | null;
    type: string;
    icon_url: string | null;
    holders_count: number | null;
    total_supply: string | null;
  };
  token_type: string;
  value: string;
  token_id: string | null;
  image_url: string | null;
  animation_url: string | null;
  external_app_url: string | null;
  metadata: Record<string, unknown> | null;
}

export interface AllToken {
  token: {
    address_hash: string;
    name: string | null;
    symbol: string | null;
    decimals: string | null;
    type: string;
    icon_url: string | null;
    holders_count: number | null;
    total_supply: string | null;
    exchange_rate: string | null;
  };
  value: string;
  token_id: string | null;
}

export interface WalletStats {
  score: number;
  rank: string;
  totalTransactions: number;
  outTransactions: number;
  inTransactions: number;
  approveCount: number;
  uniqueContracts: number;
  deployCount: number;
  totalInteractions: number;
  volumeUSD: string;
  volumeNative: string;
  uniqueNFTs: number;
  totalMints: number;
  feesUSD: string;
  feesNative: string;
  balanceUSD: string;
  balanceNative: string;
  stakingActivities: number;
  stakingProtocols: number;
  swapActivities: number;
  swapProtocols: number;
  liquidityActivities: number;
  liquidityProtocols: number;
  lendingActivities: number;
  lendingProtocols: number;
  bridgeActivities: number;
  bridgeProtocols: number;
  governanceActivities: number;
  governanceProtocols: number;
  uniqueTokenTrades: number;
  totalTrades: number;
  nftUnique: number;
  tokenUnique: number;
  currentStreak: number;
  bestStreak: number;
  lastActivity: string;
  walletAge: number;
  daysActive: number;
  weeksActive: number;
  monthsActive: number;
  createdAt: string | null;
  sevenDayChange: {
    interactions: number;
    contracts: number;
    volume: number;
    nfts: number;
    fees: number;
    staking: number;
    tokens: number;
  };
  feePerTransaction: string;
  volumePerTransaction: string;
  contractNftRatio: string;
  dailyTxAverage: string;
  monthlyTxAverage: string;
  highestVolumeTx: string;
  approvalRate: string;
  mostInteractedContract: string;
  mostInteractedContractCount: number;
  tokenDiversity: number;
  mostUsedToken: string;
  mostUsedTokenCount: number;
}

export type ChartType = 'bar' | 'line' | 'area' | 'pie' | 'network' | 'heatmap';

export type WalletTab = 'stats' | 'portfolio' | 'approvals' | 'simulations' | 'tokens-nfts' | 'network-info';

export interface Protocol {
  name: string;
  category: string;
  interactions: number;
  lastActivity: string;
  icon?: string;
}
