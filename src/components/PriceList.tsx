import { StockQuote } from '../services/afrimarketApi';

interface PriceListProps {
  quotes: StockQuote[];
}

export function PriceList({ quotes }: PriceListProps) {
  if (quotes.length === 0) {
    return (
      <div className="empty-state">
        <p>No market data available</p>
      </div>
    );
  }

  return (
    <div className="price-list">
      <table>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Price</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {quotes.map((quote) => (
            <tr key={quote.symbol}>
              <td className="symbol">
                <div className="symbol-name">{quote.symbol}</div>
                {quote.name && <div className="company-name">{quote.name}</div>}
              </td>
              <td className="price">{quote.price.toFixed(2)}</td>
              <td className={`change ${quote.change >= 0 ? 'positive' : 'negative'}`}>
                <div>{quote.change >= 0 ? '+' : ''}{quote.change.toFixed(2)}</div>
                <div className="percent">({quote.changePercent >= 0 ? '+' : ''}{quote.changePercent.toFixed(2)}%)</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
