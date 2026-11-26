import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type ProductsStackParamList = {
  ProductsList: undefined;
  AddProduct: undefined;
  ProductDetails: {
    productId: string;
  };
  EditProduct: { productId: string };
  StockMovements: undefined;
};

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

export type EditProductScreenProps = NativeStackScreenProps<
  ProductsStackParamList,
  'EditProduct'
>;