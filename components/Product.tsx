import React, { useEffect } from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./redux/rootReducer";
import { addToCart, removeFromCart } from './redux/action'; // Adjust path
import { ProductType } from "./redux/types";

export interface ProductProps {
  item: ProductType;
}

export default function Product({ item }: ProductProps) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart ?? []);
  const [isAdded, setIsAdded] = React.useState(false);

  const handleAddToCart = () => {
    Alert.alert("Added to Cart", `Added ${item.name} to cart`);
    dispatch(addToCart(item));
  };

  const handleRemoveFromCart = () => {
    Alert.alert("Removed from Cart", `Removed ${item.name} from cart`);
    dispatch(removeFromCart(item.id));
  };

  useEffect(() => {
    const result = cartItems.filter((prod: ProductType) => prod.id === item.id);
    setIsAdded(result.length > 0);
  }, [cartItems, item.id]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>Color: {item.color}</Text>
      <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      {isAdded ? (
        <Button title="Remove from Cart" onPress={handleRemoveFromCart} color="#d32f2f" />
      ) : (
        <Button title="Add to Cart" onPress={handleAddToCart} color="#388e3c" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#333',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
    alignItems: "flex-start",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
    color: '#222',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
    color: '#555',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#000',
  },
});
