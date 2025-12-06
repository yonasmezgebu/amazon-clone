import React, { useContext } from 'react';
import { BiCart } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import usflag from '../../assets/usflag.svg';
import classes from './Header.module.css';
import amazonlogo from '../../assets/amalogo.png';
import LowerHeader from './LowerHeader';
import { Link } from 'react-router-dom';
import { DataContext } from '../DataProvider/DataProvider';

function Header() {
  const [{ basket }, dispatch] = useContext(DataContext);
  // console.log(basket);
  const totalItem=basket?.reduce((amount,item)=>{
    return item.amount + amount
  },0)

  return (
   
   
      <div className={classes.fixed} >
        <div className={classes.header__container}>
          {/* logo */}
          <div className={classes.logo__container}>
            <Link to='/'>
              <img src={amazonlogo} alt='logo' />
            </Link>
            <div className={classes.delivery}>
              <span><CiLocationOn /></span>
              <div>
                <p>delivered to</p>
                <span>Ethiopia</span>
              </div>
            </div>
          </div>

          {/* search */}
          <div className={classes.search}>
            <select><option>All</option></select>
            <input type='text' placeholder='search product' />
            <FaSearch size={25} />
          </div>

          {/* right side */}
          <div className={classes.order__container}>
            <Link to='' className={classes.language}>
              <img src={usflag} alt='flag' />
              <select><option>EN</option></select>
            </Link>

            <Link to='/auth'>
              <p>Hello, sign In</p>
              <span>Account & Lists</span>
            </Link>

            <Link to='/orders'>
              <p>returns</p>
              <span>& Orders</span>
            </Link>

            <Link to='/cart' className={classes.cart}>
              <BiCart size={35} />
              <span>{totalItem}</span>
            </Link>
          </div>
          
          
        </div>
         <LowerHeader />
    </div>
  );
}

export default Header;
