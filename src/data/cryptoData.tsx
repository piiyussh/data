export type Crypto = {
  id: string;
  pair: string;
  price: number;
  change24h: number;
};

export const initialCryptoData: Crypto[] = [
  { id: '1', pair: 'BTC/USDT', price: 42000, change24h: 1.2 },
  { id: '2', pair: 'ETH/USDT', price: 2300, change24h: -0.5 },
  { id: '3', pair: 'SOL/USDT', price: 98, change24h: 2.1 },
  { id: '4', pair: 'BNB/USDT', price: 310, change24h: -1.1 },
  { id: '5', pair: 'XRP/USDT', price: 0.62, change24h: 0.8 },
  { id: '6', pair: 'ADA/USDT', price: 0.52, change24h: -0.3 },
  { id: '7', pair: 'DOGE/USDT', price: 0.081, change24h: 1.6 },
  { id: '8', pair: 'AVAX/USDT', price: 37, change24h: -2.0 },
];
