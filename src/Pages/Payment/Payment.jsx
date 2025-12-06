import React,{useContext, useState} from 'react'
import { DataContext } from '../../components/DataProvider/DataProvider'
import classes from './Payment.module.css'
import LayOut from '../../components/LayOut/LayOut'
import ProductCard from '../../components/Product/ProductCard'
import { useStripe, useElements,CardElement} from '@stripe/react-stripe-js';
import CurrencyFormat from '../../components/CurrencyFormat/CurrencyFormat'
import { type } from '../../Utility/action.type'


function Payment() {
  const [{user, basket},dispatch] =useContext(DataContext);
  console.log(user ? user : "No user logged in");

  const totalItem=basket?.reduce((amount,item)=>{
    return item.amount + amount
  },0)

  const total = basket.reduce((amount, item) => {
    return item.price * item.amount + amount;
  }, 0);

  const [cardError, setCardError] = useState(null)
  const stripe = useStripe();
  const Elements =useElements();


 
  const handleChange =(e)=>{
    console.log(e)
    e?.error?.message? setCardError(e?.error?.message):setCardError('')
  };
//  dispatch({type:type.EMPTY_BASKET})
  return (
    <LayOut>
      {/* header */}

       <div className={classes.payment__header}>
    Checkout ({totalItem}) items 
    </div>
    {/* payment methed */}
    <div className={classes.Payment}>
      {/* address */}
      <div className={classes.flex}>
        <h3>Delivery Address</h3>
        <div>
          <div>{user?.email}</div>
          <div>INJIBARA 01 KEBELE</div>
          <div>INJIBARA INTOTO</div>
        </div>
      </div>
      <hr />
      {/* product */}
      <div className={classes.flex}>
        <h3>Reviw and delivery</h3>
        <div>
        {
          basket?.map((item)=><ProductCard product={item} flex={true} />)
        }
</div>
      </div>
      <hr />
{/* card form  */}
<div className={classes.flex}>
  <h3>Pyment methods</h3>
  <div className={classes.Payment__card__container}>
    <div className={classes.Payment__details}>
      <form action="">
        {cardError && <small style={{color:"red"}}>{cardError}</small>}
<CardElement onChange={handleChange}/>

{/* price  */}
<div className={classes.Payment__price}>
  <div>
    <span style={{display:"flex",gap:"10px"}}>
      Total Order | <CurrencyFormat amount={total}/>
    </span>
  </div>
  <button>Pay Now</button>
</div>
      </form>
    </div>
  </div>

</div>



    </div>
    </LayOut>
    
  )
}

export default Payment