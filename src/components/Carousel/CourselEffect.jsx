import React from 'react'
import { img } from './img/Data';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import classes from './Carousel.module.css'
function CourselEffect() {
  return ( 
    <div className={classes.carousel__img} id='goback'>
        <Carousel
        showThumbs={false}
        autoPlay={true}
        infiniteLoop={true}
        showStatus={false}
        interval={2000}
        >
            {img.map((imageItemLink)=> {
                return <img src={imageItemLink} />
            })
            }
                    </Carousel>

    
    </div>
  )
}

export default CourselEffect