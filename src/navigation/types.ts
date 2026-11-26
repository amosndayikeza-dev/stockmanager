import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { ProductsStackParamList as ProductsStackParamListBase } from '../features/products/navigation/types';

export type MainTabParamList = {
  Dashboard: undefined;
  Products: NavigatorScreenParams<ProductsStackParamListBase>;
  Alerts: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Products: undefined;
  Onboarding: undefined;
  SignIn: undefined;
  SignUp: undefined;
};

// Re-export products navigation types for convenience
export type ProductsStackParamList = ProductsStackParamListBase;
export type ProductsListScreenProps = NativeStackScreenProps<
  ProductsStackParamList,
  'ProductsList'
>;

export type AddProductScreenProps = NativeStackScreenProps<
  ProductsStackParamList,
  'AddProduct'
>;

export type ProductDetailsScreenProps = NativeStackScreenProps<
  ProductsStackParamList,
  'ProductDetails'
>;

// Re-export EditProductScreenProps from products navigation
export type EditProductScreenProps = import('../features/products/navigation/types').EditProductScreenProps;