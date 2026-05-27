export type SortDimension = 'roi' | 'margin' | 'profit';
export type Resolution5m1h = '5m' | '1h';
export type Resolution1h1d = '1h' | '1d';

export interface Margin {
  gross: number;
  tax: number;
  net: number;
  roi: number;
}

/** Margin extended with a per-GE-limit-cycle profit figure. */
export interface OpportunityMargin extends Margin {
  maxProfit: number;
}

export interface LivePrice {
  instantBuyPrice: number;
  instantSellPrice: number;
  instantBuyTime: string;
  instantSellTime: string;
}

export interface Opportunity {
  itemId: number;
  name: string;
  geLimit: number;
  isMembers: boolean;
  instantBuyPrice: number;
  instantSellPrice: number;
  instantBuyTime: string;
  instantSellTime: string;
  margin: OpportunityMargin;
}

export interface ItemSummary {
  itemId: number;
  name: string;
  isMembers: boolean;
}

export interface ItemDetail {
  itemId: number;
  name: string;
  examineText: string | null;
  geLimit: number;
  highAlchValue: number;
  isMembers: boolean;
  livePrice: LivePrice | null;
  margin: OpportunityMargin | null;
}

export interface PriceSnapshot {
  timestamp: string;
  resolution: Resolution5m1h;
  avgInstantBuyPrice: number;
  avgInstantSellPrice: number;
  buyVolume: number;
  sellVolume: number;
  margin: Margin;
}

export interface NewsArticle {
  id: string;
  title: string;
  url: string;
  category: string | null;
  publishedAt: string;
  affectedItemIds: number[];
}

export interface MarketIndex {
  slug: string;
  name: string;
  itemCount: number;
}

export interface IndexSeriesPoint {
  timestamp: string;
  indexValue: number;
  totalVolume: number;
}

export interface IndexSeries {
  slug: string;
  name: string;
  resolution: Resolution1h1d;
  series: IndexSeriesPoint[];
}

export interface ApiError {
  message: string;
}

export interface GetOpportunitiesResponse {
  opportunities: Opportunity[];
}

export interface SearchItemsResponse {
  items: ItemSummary[];
}

export interface GetItemHistoryResponse {
  itemId: number;
  snapshots: PriceSnapshot[];
}

export interface GetNewsResponse {
  articles: NewsArticle[];
}

export interface GetIndicesResponse {
  indices: MarketIndex[];
}

export interface GetOpportunitiesParams {
  sort?: SortDimension;
  limit?: number;
  members?: boolean;
  maxBuyPrice?: number;
}

export interface SearchItemsParams {
  q: string;
  limit?: number;
}

export interface GetItemHistoryParams {
  /** Range start (ISO 8601). Defaults to 7 days ago. */
  from?: string;
  /** Range end (ISO 8601). Defaults to now. */
  to?: string;
}

export interface GetNewsParams {
  /** Range start (ISO 8601). Defaults to 7 days ago. */
  from?: string;
  /** Range end (ISO 8601). Defaults to now. */
  to?: string;
}

export interface GetIndexParams {
  /** Range start (ISO 8601). Defaults to 7 days ago. */
  from?: string;
  /** Range end (ISO 8601). Defaults to now. */
  to?: string;
  /** Defaults to `1h`. */
  resolution?: Resolution1h1d;
}
