import React from 'react';
import { CryptoData } from '../services/api';

interface Props {
  cryptos: CryptoData[];
  selectedCrypto: CryptoData | null;
  onSelect: (crypto: CryptoData) => void;
}

const CryptoList: React.FC<Props> = ({ cryptos, selectedCrypto, onSelect }) => {
  return (
    <div className="crypto-list">
      <h2>Criptomonedas</h2>
      <ul>
        {cryptos.map(crypto => (
          <li
            key={crypto.id}
            className={selectedCrypto?.id === crypto.id ? 'selected' : ''}
            onClick={() => onSelect(crypto)}
          >
            <div className="crypto-name">{crypto.name}</div>
            <div className="crypto-details">
              <span>${crypto.price_usd.toLocaleString()}</span>
              <span className={crypto.percent_change_24h >= 0 ? 'positive' : 'negative'}>
                {Number(crypto.percent_change_24h).toFixed(2)}%
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CryptoList;