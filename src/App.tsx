import React, { useState, useEffect } from 'react';
import { fetchCryptos, fetchCryptoHistory, CryptoData } from './services/api.tsx';
import CryptoList from './components/CryptoList.tsx';
import CryptoChart from './components/CryptoChart.tsx';
import './App.css';

const App = () => {
  const [cryptos, setCryptos] = useState<CryptoData[]>([]);
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoData | null>(null);
  const [history, setHistory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCryptos();
        setCryptos(data);
        if (data.length > 0 && !selectedCrypto) {
          setSelectedCrypto(data[0]);
        }
        setError(null);
      } catch (error) {
        setError("Error al cargar los datos");
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 60000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedCrypto) {
      fetchCryptoHistory(selectedCrypto.symbol)
        .then(setHistory)
        .catch(err => {
          console.error("Error fetching history:", err);
          setHistory(null);
        });
    }
  }, [selectedCrypto]);

  if (loading) return <div className="loading">Cargando datos...</div>;
  if (error) return <div className="error">{error}</div>;

  const safeToLocaleString = (value: unknown) => {
    if (value === undefined || value === null) return 'N/A';
    return Number(value).toLocaleString();
  };

  return (
    <div className="app">
      <header>
        <h1>CryptoInvestment </h1>
      </header>
      
      <main>
        <div className="crypto-container">
          <CryptoList 
            cryptos={cryptos} 
            selectedCrypto={selectedCrypto} 
            onSelect={setSelectedCrypto} 
          />
          
          <div className="dashboard">
            {selectedCrypto && (
              <>
                <div className="crypto-header">
                  <h2>{selectedCrypto.name} ({selectedCrypto.symbol})</h2>
                  <div className="price-info">
                    <span>Precio: ${safeToLocaleString(selectedCrypto.price_usd)}</span>
                    <span className={Number(selectedCrypto.percent_change_24h) >= 0 ? 'positive' : 'negative'}>
                      {Number(selectedCrypto.percent_change_24h).toFixed(2)}% (24h)
                    </span>
                    <span>Volumen: ${safeToLocaleString(selectedCrypto.volume_24h)}</span>
                  </div>
                </div>
                
                {history?.prices && (
                  <div className="chart-container">
                    <CryptoChart history={history.prices} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;