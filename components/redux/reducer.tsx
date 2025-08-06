import { ADD_TO_CART, REMOVE_FROM_CART } from "./constants";
import { ProductType } from "./types";

interface Action {
  type: string;
  payload?: ProductType | string;
}

const initialState: ProductType[] = [];

export const reducer = (
  state: ProductType[] = initialState,
  action: Action
): ProductType[] => {
  switch (action.type) {
    case ADD_TO_CART:
      if (action.payload && typeof action.payload !== "string") {
        return [...state, action.payload];
      }
      return state;

    case REMOVE_FROM_CART:
      if (action.payload && typeof action.payload === "string") {
        return state.filter(item => item.id !== action.payload);
      }
      return state;

    default:
      return state;
  }
};

export default reducer;
