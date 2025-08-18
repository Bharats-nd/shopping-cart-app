import React from 'react';
import ProductWrapper from './components/ProductWrapper';
import Cart from './components/Cart';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import UserList from './components/UserList';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={ProductWrapper} />
        <Stack.Screen name="Cart" component={Cart} />
        {/* <Stack.Screen name="User" component={UserList} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
