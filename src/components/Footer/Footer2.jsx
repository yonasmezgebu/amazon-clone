import React from 'react'
import classes from './Footer.module.css'
import usFlag from '../../assets/usflag.svg'
import { LuDollarSign } from "react-icons/lu";
import { IoIosGlobe } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import amazondarklogo from '../../assets/amazon-dark-logo-png-transparent.png'
import { IoIosArrowForward } from "react-icons/io";
function Footer2() {
  return (
    <div>
    <div className={classes.footer2}>
        
<div>


    <h3>Get to Know Us</h3>
    <a href="">Careers</a><br />
    <a href="">Blog</a><br />
    <a href="">About Amazon</a><br />
    
    
    
    <a href="">Investor Relations</a><br />
    <a href="">Amazon Devices</a><br />

    <a href="">Amazon Science</a>

</div>


<div>
    <h3>Make Money with Us</h3>
    <a href="">Sell products on Amazon</a><br />
    <a href="">Sell on Amazon Business</a><br />
    <a href="">Sell apps on Amazon</a><br />
    <a href="">Become an Affiliate</a><br />
    <a href="">Advertise Your Products</a><br />
    <a href="">Self-Publish with Us</a><br />
    <a href="">Host an Amazon Hub</a><br />
    <div className={classes.span}><span><IoIosArrowForward /></span>
    <span><a href="">See More Make Money with Us</a></span></div>
</div>


<div>
    <h3>Amazon Payment Products</h3>
    <a href="">Amazon Business Card</a> <br />
    <a href="">Shop with Points</a><br />
    <a href="">Reload Your Balance</a><br />
    <a href="">Amazon Currency Converter</a>
</div>


<div>
    <h3>Let Us Help You</h3>
    <a href="">
        <p>Amazon and COVID-</p>
        <p>19</p>
    </a>
    <a href="">
        <p>Your Account</p>
    </a>
    <a href="">
        <p>Your Orders</p>
    </a>
    <a href="">
        <p>Shipping Rates &</p>
        <p>Policies</p>
    </a>
    <a href="">
        <p>Returns &</p>
        <p>Replacements</p>
    </a>
    <a href="">
        <p>Manage Your</p>
        <p>Content and Devices</p>
    </a>
    <a href="">
        <p>Help</p>
    </a>
</div>

 </div>


 <div className={classes.subfooter2}>
    <hr/>
    <br/>
    <div>
        <div className={classes.subfooter2logo}>
            <a href="">
                <img src={amazondarklogo} alt="amazone logo" />
            </a>
        </div>
        <div className={classes.subfooter2links}>
            <a href=""><IoIosGlobe /><span>English</span><IoMdArrowDropdown />
</a>
            <a href=""><LuDollarSign />
<span>USD-U.S. Dollar</span></a>
            <a href=""><img src={usFlag} alt="" /><span>United States</span></a>
        </div>
    </div>
 </div>
 
    </div>
    
  )
}

export default Footer2