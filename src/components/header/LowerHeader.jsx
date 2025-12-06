import React from 'react'
import { MdMenu } from "react-icons/md";
import classes from './Header.module.css'

function LowerHeader() {
  return (
    <div className={classes.lower__container}>
       
  <a href=''>
    <MdMenu size={24}/>
    <p>All</p>
    </a>
  <a href=''>Today's Deals</a>
 <a href=''>Prime Video</a>
  <a href=''>Registry</a>
  <a href=''>Gift Cards</a>
  
  <a href=''>Gift Cards</a>
   <a href=''>Customer Service</a>
  <a href=''>Sell</a>


    </div>
  )
}

export default LowerHeader