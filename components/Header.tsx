import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useSelector, TypedUseSelectorHook } from 'react-redux';
import { RootState } from './redux/rootReducer'; // Adjust import path

const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector;

export default function Header() {
  const cartData = useTypedSelector((state) => state.cart ?? []);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setCartCount(cartData.length);
  }, [cartData]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Cart</Text>
      <View style={styles.cartContainer}>
        <Text style={styles.cartIcon}>🛒</Text>
        {cartCount > 0 && (
          <View style={styles.cartCountBadge}>
            <Text style={styles.cartCountText}>{cartCount}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  cartContainer: {
    position: 'relative',
    padding: 10,
  },
  cartIcon: {
    fontSize: 28,
    color: '#fff',
  },
  cartCountBadge: {
    position: 'absolute',
    right: 4,
    top: 4,
    minWidth: 20,
    height: 20,
    backgroundColor: 'red',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  cartCountText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
