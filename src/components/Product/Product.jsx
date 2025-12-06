import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../Product/ProductCard.jsx';
import LoadingExample from '../Loader/LoadingExample.jsx';

function Product() {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setIsLoading(true);
    axios.get('https://fakestoreapi.com/products')
      .then((res) => {
        setProducts(res.data);
        setIsLoading(false);
        console.log(res.data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setIsLoading(false);
      });
  }, []);

  return (
    <div>
      {isLoading ? (
        <LoadingExample />
      ) : (
        <section>
          {products.map((singleProduct) => (
            <ProductCard key={singleProduct.id} renderAdd={true} product={singleProduct} />
          ))}
        </section>
      )}
    </div>
  );
}

export default Product;