
import axios from 'axios';

const API_URL = 'http://localhost:3001/api'; 

export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  price_usd: number;
  percent_change_24h: number;
  volume_24h: number;
  last_updated: string;
}

export const fetchCryptos = async (): Promise<CryptoData[]> => {
  const response = await axios.get(`${API_URL}/cryptos`);
  return response.data.map(crypto => ({
    ...crypto,
    percent_change_24h: Number(crypto.percent_change_24h), 
    price_usd: Number(crypto.price_usd)
  }));
};

export const fetchCryptoHistory = async (symbol: string): Promise<{
  prices: { timestamp: string; price: number }[];
  volume: { timestamp: string; volume: number }[];
}> => {
  const response = await axios.get(`${API_URL}/history/${symbol}`);
  return response.data;
};