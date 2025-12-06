import React, { useState, useEffect } from 'react';
import LayOut from '../../components/LayOut/LayOut';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { productUrl } from '../../Api/endPoint';
import ProductCard from '../../components/Product/ProductCard';
import LoadingExample from '../../components/Loader/LoadingExample';

function ProductDetail() {
  const [isLoading, setIsLoading] = useState(false);
  const { productId } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    setIsLoading(true);
    axios.get(`${productUrl}/products/${productId}`)
      .then((res) => {
        setProduct(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, [productId]);

  return (
    <LayOut>
      {isLoading ? (
        <LoadingExample />
      ) : (
        <ProductCard 
          product={product} 
          flex={true}   // triggers flex layout for single product
          renderDesc={true} 
          renderAdd={true}
        />
      )}
    </LayOut>
  );
}

export default ProductDetail;
