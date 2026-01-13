import { useState, useEffect } from 'react';
import { fetchBRVMMarketData, getApiKey, MarketData } from '../services/afrimarketApi';

interface UseBRVMDataResult {
  data: MarketData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useBRVMData(): UseBRVMDataResult {
  const [data, setData] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const apiKey = await getApiKey();
      
      if (!apiKey) {
        setError('API key not configured. Please set your AfriMarket API key in the options page.');
        setLoading(false);
        return;
      }

      const marketData = await fetchBRVMMarketData(apiKey);
      setData(marketData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}
