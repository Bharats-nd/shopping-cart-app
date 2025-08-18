import React from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './redux/rootReducer';
import { addToCart, removeFromCart } from './redux/action';
import { ProductType } from './redux/types';

export default function Product({ item }: { item: ProductType }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart ?? []);
  const isAdded = !!cartItems.find(prod => prod.id === item.id);

  return (
    <View style={styles.container}>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>Color: {item.color}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        {isAdded ? (
          <Button
            title="Remove from Cart"
            onPress={() => dispatch(removeFromCart(item.id))}
            color="#d32f2f"
          />
        ) : (
          <Button
            title="Add to Cart"
            onPress={() => dispatch(addToCart(item))}
            color="#388e3c"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 18,
    marginVertical: 10,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 14,
    shadowColor: '#333',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
    alignItems: 'center',
  },
  image: { width: 100, height: 90, borderRadius: 10, marginRight: 10 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 6, color: '#222' },
  subtitle: { fontSize: 14, fontWeight: '500', marginBottom: 3, color: '#555' },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0d0d0d',
  },
});
