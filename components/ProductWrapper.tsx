import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import Header from './Header';
import Product from './Product';
import { useSelector } from 'react-redux';

export default function ProductWrapper({ navigation }: { navigation: any }) {
  const products = [
    {
      id: '1',
      name: 'iPhone 14 Pro',
      color: 'Silver',
      price: 999,
      image: require('./assets/apple-iphone-14-pro-3.jpg'),
    },
    {
      id: '2',
      name: 'Samsung S23 Ultra',
      color: 'Black',
      price: 899,
      image: require('./assets/s23.jpg'),
    },
    {
      id: '3',
      name: 'Google Pixel 7',
      color: 'Blue',
      price: 799,
      image: require('./assets/google-pixel7-2.jpg'),
    },
  ];

  const cartItems = useSelector((state: any) => state.cart ?? []);
  const availableProducts = products.filter(
    prod => !cartItems.find((item: any) => item.id === prod.id),
  );

  return (
    <View style={styles.container}>
      <Header onCartPress={() => navigation.navigate('Cart')} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {availableProducts.length === 0 ? (
          <View style={{ marginTop: 40, alignItems: 'center' }}>
            <Text style={{ fontSize: 18, color: '#666' }}>
              No further item available!
            </Text>
          </View>
        ) : (
          availableProducts.map(item => <Product key={item.id} item={item} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e3f2fd' },
  scrollContent: { paddingVertical: 10 },
});
