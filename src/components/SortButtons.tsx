import { View, Button } from 'react-native';

type Props = {
  onSortPrice: () => void;
  onSortChange: () => void;
};

export default function SortButtons({
  onSortPrice,
  onSortChange,
}: Props) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
      <Button title="Sort by Price" onPress={onSortPrice} />
      <Button title="Sort by 24h %" onPress={onSortChange} />
    </View>
  );
}
