import React from 'react';
import { View, Text, StyleSheet, Button, Image, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from './redux/action';
import Header from './Header';

export default function Cart({ navigation }: { navigation: any }) {
  const cartItems = useSelector((state: any) => state.cart ?? []);
  const dispatch = useDispatch();
  const total = cartItems.reduce((a: number, b: any) => a + b.price, 0);

  return (
    <View style={styles.container}>
      <Header cartPage onCartPress={() => navigation.goBack()} />
      <Text style={styles.title}>Items in your cart:</Text>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {cartItems.length === 0 ? (
          <Text style={styles.emptyCart}>Your cart is empty!</Text>
        ) : (
          cartItems.map((item: any) => (
            <View style={styles.cartItem} key={item.id}>
              <Image source={item.image} style={styles.img} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.desc}>Color: {item.color}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <Button
                  title="Remove"
                  color="#d32f2f"
                  onPress={() => dispatch(removeFromCart(item.id))}
                />
              </View>
            </View>
          ))
        )}
      </ScrollView>
      <View style={styles.totalView}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e3f2fd' },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 16,
    alignSelf: 'center',
    color: '#222',
  },
  emptyCart: {
    color: '#999',
    fontSize: 16,
    marginVertical: 24,
    textAlign: 'center',
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 18,
    marginBottom: 14,
    padding: 18,
    borderRadius: 12,
    shadowColor: '#333',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 6,
  },
  img: {
    width: 70,
    height: 60,
    borderRadius: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 2,
  },
  desc: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  price: {
    fontSize: 15,
    color: '#212121',
    marginBottom: 7,
  },
  totalView: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    elevation: 10,
    shadowColor: '#222',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#388e3c',
  },
  totalPrice: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
});
