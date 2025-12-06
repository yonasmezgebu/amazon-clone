import { type } from "./action.type";

export const initialState = {
  basket: [],
  user:null
};

export const reducer = (state, action) => {
  switch (action.type) {
    case type.ADD_TO_BASKET:
      const existingItem = state.basket.find((item) => item.id === action.item.id);
      if (!existingItem) {
        return {
          ...state,
          basket: [...state.basket, { ...action.item, amount: 1 }],
        };
      } else {
        const updateBasket = state.basket.map((item) =>
          item.id === action.item.id ? { ...item, amount: item.amount + 1 } : item
        );
        return {
          ...state,
          basket: updateBasket,
        };
      }

    case 'INCREASE_QTY':
      return {
        ...state,
        basket: state.basket.map((item) =>
          item.id === action.id ? { ...item, amount: item.amount + 1 } : item
        ),
      };

    case 'DECREASE_QTY':
      return {
        ...state,
        basket: state.basket
          .map((item) =>
            item.id === action.id ? { ...item, amount: item.amount - 1 } : item
          )
          .filter((item) => item.amount > 0), // remove if amount becomes 0


      };

      case type.EMPTY_BASKET:
        return{
          ...state,
          basket :[],
        }

      case type.SET_USER:
        return{
          ...state,
          user :action.user,
        };

    default:
      return state;
  }
};
