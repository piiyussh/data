import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },
  pair: {
    fontWeight: '600',
    width: '35%',
  },
  price: {
    width: '30%',
    textAlign: 'right',
  },
  change: {
    width: '25%',
    textAlign: 'right',
  },
});
