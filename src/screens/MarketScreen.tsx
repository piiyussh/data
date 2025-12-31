import { FlatList, View } from 'react-native';
import { useMemo, useState } from 'react';
import { initialCryptoData } from '../data/cryptoData';
import { useCryptoPrices } from '../hooks/useCryptoPrices';
import CryptoItem from '../components/CryptoItem';
import SortButtons from '../components/SortButtons';
import { styles } from '../styles/styles';

type SortType = 'price' | 'change';

export default function MarketScreen() {
  const prices = useCryptoPrices(initialCryptoData);
  const [sortType, setSortType] = useState<SortType>('price');

  const sortedData = useMemo(() => {
    return [...prices].sort((a, b) =>
      sortType === 'price'
        ? b.price - a.price
        : b.change24h - a.change24h
    );
  }, [prices, sortType]);

  return (
    <View style={styles.container}>
      <SortButtons
        onSortPrice={() => setSortType('price')}
        onSortChange={() => setSortType('change')}
      />

      <FlatList
        data={sortedData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <CryptoItem item={item} />}
      />
    </View>
  );
}
