import type {
  ApiError,
  GetIndexParams,
  GetIndicesResponse,
  GetItemHistoryParams,
  GetItemHistoryResponse,
  GetNewsParams,
  GetNewsResponse,
  GetOpportunitiesParams,
  GetOpportunitiesResponse,
  IndexSeries,
  ItemDetail,
  SearchItemsParams,
  SearchItemsResponse,
} from '../dto/index.js';

export class SenntistenError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: ApiError,
  ) {
    super(`senntisten-engine ${status}: ${body.message}`);
    this.name = 'SenntistenEngineError';
  }
}

export class SenntistenClient {
  private readonly baseUrl: string;

  constructor(originUrl: string) {
    this.baseUrl = `${originUrl.replace(/\/$/, '')}/api/v1`;
  }

  private url(path: string, params?: object): string {
    const u = new URL(`${this.baseUrl}${path}`);
    if (params !== undefined) {
      for (const [key, value] of Object.entries(params) as [string, unknown][]) {
        if (value !== undefined && value !== null) {
          u.searchParams.set(key, String(value));
        }
      }
    }
    return u.toString();
  }

  private async get<T>(url: string): Promise<T> {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      const body = (await res.json()) as ApiError;
      throw new SenntistenError(res.status, body);
    }
    return res.json() as Promise<T>;
  }

  getOpportunities(params?: GetOpportunitiesParams): Promise<GetOpportunitiesResponse> {
    return this.get<GetOpportunitiesResponse>(this.url('/opportunities', params));
  }

  searchItems(params: SearchItemsParams): Promise<SearchItemsResponse> {
    return this.get<SearchItemsResponse>(this.url('/items', params));
  }

  getItem(id: number): Promise<ItemDetail> {
    return this.get<ItemDetail>(this.url(`/items/${id}`));
  }

  getItemHistory(id: number, params?: GetItemHistoryParams): Promise<GetItemHistoryResponse> {
    return this.get<GetItemHistoryResponse>(this.url(`/items/${id}/history`, params));
  }

  getNews(params?: GetNewsParams): Promise<GetNewsResponse> {
    return this.get<GetNewsResponse>(this.url('/news', params));
  }

  getIndices(): Promise<GetIndicesResponse> {
    return this.get<GetIndicesResponse>(this.url('/indices'));
  }

  getIndex(slug: string, params?: GetIndexParams): Promise<IndexSeries> {
    return this.get<IndexSeries>(
      this.url(`/indices/${encodeURIComponent(slug)}`, params),
    );
  }
}
