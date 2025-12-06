import React from 'react'
import CourselEffect from '../../components/Carousel/CourselEffect'
import Category from '../../components/Category/Category'
import Product from '../../components/Product/Product'
import LayOut from '../../components/LayOut/LayOut'




function Landing() {
  return (
    <div>
        <LayOut>
<CourselEffect />
       <Category/>
        <Product/>
        </LayOut>
    </div>
  )
}

export default Landing