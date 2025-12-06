import React from 'react';
import { Categoryinfos } from './Categoryfullfos'; 
import CatagoryCard from './CatagoryCard';
import classes from './Category.module.css';

function Category() {
  return (
    <section className={classes.category__container}>
      {Categoryinfos.map((info, index) => (
        <CatagoryCard key={index} data={info} />
        
      ))}
    </section>
    
  );
}

export default Category;
