import { useBRVMData } from '../hooks/useBRVMData';
import { PriceList } from './PriceList';

export function MarketDataDisplay() {
  const { data, loading, error, refetch } = useBRVMData();

  const formatLastUpdate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading market data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        <p className="error-message">{error}</p>
        {error.includes('API key') ? (
          <button
            onClick={() => chrome.runtime.openOptionsPage()}
            className="btn btn-primary"
          >
            Configure API Key
          </button>
        ) : (
          <button onClick={refetch} className="btn btn-secondary">
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="market-data">
      <div className="header">
        <h1>BRVM Market</h1>
        <button onClick={refetch} className="refresh-btn" title="Refresh data">
          ↻
        </button>
      </div>
      
      {data && (
        <>
          <div className="last-update">
            Last updated: {formatLastUpdate(data.lastUpdate)}
          </div>
          <PriceList quotes={data.quotes} />
        </>
      )}
    </div>
  );
}
