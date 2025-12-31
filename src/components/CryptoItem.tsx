import React, { memo, useRef } from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles/styles';
import { Crypto } from '../data/cryptoData';

type Props = {
  item: Crypto;
};

const CryptoItem = ({ item }: Props) => {
  const prevPrice = useRef(item.price);
  const priceUp = item.price > prevPrice.current;

  prevPrice.current = item.price;

  return (
    <View style={styles.row}>
      <Text style={styles.pair}>{item.pair}</Text>

      <Text
        style={[
          styles.price,
          { color: priceUp ? 'green' : 'red' },
        ]}
      >
        {item.price}
      </Text>

      <Text
        style={[
          styles.change,
          { color: item.change24h >= 0 ? 'green' : 'red' },
        ]}
      >
        {item.change24h}%
      </Text>
    </View>
  );
};

export default memo(CryptoItem);
