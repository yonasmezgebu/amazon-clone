import React, { useContext } from 'react';
import classes from './Cart.module.css';
import LayOut from '../../components/LayOut/LayOut';
import { DataContext } from '../../components/DataProvider/DataProvider';
import ProductCard from '../../components/Product/ProductCard';
import CurrencyFormat from '../../components/CurrencyFormat/CurrencyFormat';
import { Link } from 'react-router-dom';


function Cart() {
  const [{ basket }, dispatch] = useContext(DataContext);

  const total = basket.reduce((amount, item) => {
    return item.price * item.amount + amount;
  }, 0);

  const increaseQty = (id) => {
    dispatch({
      type: 'INCREASE_QTY',
      id,
    });
  };

  const decreaseQty = (id) => {
    dispatch({
      type: 'DECREASE_QTY',
      id,
    });
  };

  return (
    <LayOut>
      <div className={classes.container}>
        <div className={classes.cart_container}>
          <h1>HELLO!!</h1>
          <h2>Your Shopping Basket!</h2>
          <hr />
          {basket?.length === 0 ? (
            <p>Opps! No item in your Cart</p>
          ) : (
            basket?.map((item, index) => {
              return (
                <div key={index} className={classes.cartItem}>
                  <ProductCard
                    product={item}
                    renderDesc={true}
                    flex={true}
                    renderAdd={false} // no add-to-cart button here
                  />
                  <div className={classes.qtyControls}>
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.amount}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {basket?.length !== 0 && (
          <div className={classes.subtotal}>
            <div>
              <p>Subtotal ({basket?.length} items)</p>
              <CurrencyFormat amount={total} />
            </div>
            <span>
              <input type="checkbox" />
              <small>This order contains a gift</small>
            </span>
            

            <Link to="/payment"className={classes.checkout}>
              Continue to checkout
            </Link>
           
          </div>
        )}
      </div>
    </LayOut>
  );
}


export default Cart;
