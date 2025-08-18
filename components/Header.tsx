import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from './redux/rootReducer';

export default function Header({
  onCartPress,
  cartPage = false,
}: {
  onCartPress?: () => void;
  cartPage?: boolean;
}) {
  const cartData = useSelector((state: RootState) => state.cart ?? []);
  const cartCount = cartData.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Cart</Text>
      <View style={styles.rightContainer}>
        <View style={styles.cartIconContainer}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.cartCountBadge}>
              <Text style={styles.cartCountText}>{cartCount}</Text>
            </View>
          )}
        </View>
        <TouchableOpacity style={styles.cartBtn} onPress={onCartPress}>
          <Text style={styles.cartBtnText}>{cartPage ? 'Home' : 'Cart'}</Text>
        </TouchableOpacity>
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
    elevation: 6,
    shadowColor: '#222',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartIconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    fontSize: 28,
    color: '#fff',
    marginRight: 10,
  },
  cartCountBadge: {
    position: 'absolute',
    right: 0,
    top: -8,
    minWidth: 20,
    height: 20,
    backgroundColor: 'red',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    paddingHorizontal: 5,
  },
  cartCountText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  cartBtn: {
    marginLeft: 10,
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 100,
  },
  cartBtnText: {
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
