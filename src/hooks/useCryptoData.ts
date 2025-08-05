import { useEffect, useState } from 'react';
import { fetchCryptos, fetchCryptoHistory, Crypto } from '../services/api';

export const useCryptoData = () => {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [selectedCrypto, setSelectedCrypto] = useState<Crypto | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCryptos();
        setCryptos(data);
        if (data.length > 0) {
          setSelectedCrypto(data[0]);
        }
        setError(null);
      } catch (err) {
        setError('Error al cargar criptomonedas');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 60000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!selectedCrypto) return;

    fetchCryptoHistory(selectedCrypto.symbol)
      .then(setHistory)
      .catch(err => {
        console.error('Error al cargar histórico:', err);
      });
  }, [selectedCrypto]);

  return { cryptos, selectedCrypto, setSelectedCrypto, history, loading, error };
};