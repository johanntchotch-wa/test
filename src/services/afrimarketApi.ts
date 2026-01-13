export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number;
  lastUpdate?: string;
}

export interface MarketData {
  quotes: StockQuote[];
  lastUpdate: string;
}

const AFRIMARKET_BASE_URL = 'https://api.afrimarket.com';
const CACHE_DURATION = 5 * 60 * 1000;

let cachedData: { data: MarketData; timestamp: number } | null = null;

export async function fetchBRVMMarketData(apiKey: string): Promise<MarketData> {
  if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
    return cachedData.data;
  }

  try {
    const response = await fetch(`${AFRIMARKET_BASE_URL}/brvm/quotes`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    const marketData: MarketData = {
      quotes: data.quotes || data.data || [],
      lastUpdate: new Date().toISOString(),
    };

    cachedData = {
      data: marketData,
      timestamp: Date.now(),
    };

    return marketData;
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : 'Failed to fetch market data'
    );
  }
}

export async function getApiKey(): Promise<string | null> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['apiKey'], (result) => {
      resolve(result.apiKey || null);
    });
  });
}

export async function setApiKey(apiKey: string): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.sync.set({ apiKey }, () => {
      resolve();
    });
  });
}

export function clearCache(): void {
  cachedData = null;
}
