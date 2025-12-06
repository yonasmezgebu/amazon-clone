import React, { useContext } from 'react';
import CurrencyFormat from '../CurrencyFormat/CurrencyFormat';
import Classes from './Product.module.css';
import { Link } from 'react-router-dom';
import ProductRating from './ProductRating';
import { DataContext } from '../DataProvider/DataProvider';
import { type } from '../../Utility/action.type';

function ProductCard({ product, flex, renderDesc,renderAdd }) {
  const { image, title, id, rating, price, description } = product;
  const [state, dispatch] = useContext(DataContext);

  const addToCart = () => {
    dispatch({
      type: type.ADD_TO_BASKET,
      item: { image, title, id, rating, price, description },
    });
  };
 

  return (
    <div className={`${Classes.card__container} ${flex ? Classes.product_flexed : ''}`}>
      <div className={Classes.flex11}>
        <Link to={`/product/${id}`} className={Classes.img_wrapper}>
          <img src={image} alt={title} className={Classes.img_container} />
        </Link>

        <div className={Classes.product_content}>
          <h4>{title}</h4>
          {renderDesc && <p className={Classes.product_description}>{description}</p>}
          <div className={Classes.rating}>{rating && <ProductRating rating={rating} />}
          </div>
          <CurrencyFormat amount={price} />


          {
            renderAdd && <button className={Classes.button} onClick={addToCart}>Add to cart</button>
          }

        </div>
      </div>
    </div>
  );
}

export default ProductCard;

