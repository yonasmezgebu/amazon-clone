import React, { useEffect, useState } from 'react';
import classes from './Results.module.css';
import LayOut from '../../components/LayOut/LayOut';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { productUrl } from '../../Api/endPoint';
import ProductCard from '../../components/Product/ProductCard';
import LoadingExample from '../../components/Loader/LoadingExample';

function Results() {
  const[isLoading, setIsLoading] = useState(false); //  added loading state
  const [results, setResults] = useState([]);   
  const { categoryName } = useParams();
  console.log(categoryName);                    

  useEffect(() => {
    setIsLoading(true);
    axios.get(`${productUrl}/products/category/${categoryName}`)
      .then((res) => {
        setResults(res.data);
        setIsLoading(false);
        console.log(res.data);
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
      });
  }, [categoryName]);   // dependency added

  return (
    <LayOut>
      <section>
        <h1 style={{ padding: '30px' }}>Results</h1>
        <h3 style={{ padding: '30px' }}>Category/{categoryName}</h3>
        <hr />
{isLoading?(<LoadingExample/>):(<div className={classes.products__container}>
          {results?.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              renderAdd={true}
            />


        
          ))}
        </div>
)}
      </section>
    </LayOut>
  );
}

export default Results;
