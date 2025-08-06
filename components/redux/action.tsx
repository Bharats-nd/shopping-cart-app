import { ADD_TO_CART, REMOVE_FROM_CART } from "./constants";
import { ProductType } from "./types";


export const addToCart = (item: ProductType) => ({
  type: ADD_TO_CART,
  payload: item,
});


export const removeFromCart = (id: string) => ({
  type: REMOVE_FROM_CART,
  payload: id,
});
