import { useEffect, useState } from 'react';
import { Crypto } from '../data/cryptoData';

export const useCryptoPrices = (data: Crypto[]) => {
  const [prices, setPrices] = useState<Crypto[]>(data);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev =>
        prev.map(item => {
          const delta = (Math.random() - 0.5) * 2;
          const newPrice = +(item.price + delta).toFixed(2);
          const newChange = +(
            item.change24h + (Math.random() - 0.5)
          ).toFixed(2);

          return {
            ...item,
            price: newPrice,
            change24h: newChange,
          };
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return prices;
};
