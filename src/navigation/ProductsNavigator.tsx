import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductsListScreen from '../features/products/screens/ProductsListScreen';
import AddProductScreen from '../features/products/screens/AddProductScreen'; 
import ProductDetailsScreen from '../features/products/screens/ProductDetailScreen'; 
import EditProductScreen from '../features/products/screens/EditProductScreen';
import type { ProductsStackParamList } from '../features/products/navigation/types';
import StockMovementsScreen from '../features/stock/screens/StockMovementsScreen';

const Stack = createNativeStackNavigator<ProductsStackParamList>();

export default function ProductsNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="ProductsList"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: {
          backgroundColor: '#F8FAF5',
        },
      }}
    >
      <Stack.Screen
        name="ProductsList"
        component={ProductsListScreen}
      />

      <Stack.Screen
        name="AddProduct"
        component={AddProductScreen}
      />

      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
      />
      <Stack.Screen
        name="EditProduct"
        component={EditProductScreen}
      />

      <Stack.Screen name="StockMovements" component={StockMovementsScreen} />
    </Stack.Navigator>
  );
}