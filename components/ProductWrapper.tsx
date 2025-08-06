import { ScrollView, StyleSheet, View } from 'react-native';
import React from 'react';
import Header from './Header';
import Product from './Product';

export default function ProductWrapper() {
  const products = [
    { name: 'Product 1', id: '1', color: 'red', price: 100 },
    { name: 'Product 2', id: '2', color: 'blue', price: 150 },
    { name: 'Product 3', id: '3', color: 'green', price: 200 },
  ];

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {products.map(item => (
          <Product key={item.id} item={item} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
  },
  scrollContent: {
    paddingVertical: 10,
  },
});
