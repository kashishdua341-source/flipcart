import React from "react";
//import slick slider and css files

import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import minutes from"./assets/img2.jpg";
import mobiles from"./assets/img3.jpg";
import fashion from "./assets/img4.jpg";
import electronics from"./assets/img5.jpg";
import home from "./assets/img6.jpg";
import tv from "./assets/img7.jpg";
import flight from "./assets/img8.jpg";
import beauty from "./assets/img9.jpg";
import grocery from "./assets/img10.jpg";
function SliderCart(){

    const Settings={
        dots:true,
        infinite:true,
        speed:500,
        slidesToShow:1,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000,
        // responsive breakpoints for
        // different screen sizes(mobile,tablet,desktop)
        breakpoints:[
            {
                breakpoint:1024,
                settings:{
                    slidesToShow:3,
                    slidesToScroll:3,
                    infinite:true,

                }
            },
            {
                breakpoint:600,
                settings:{
                    slidesToShow:2,
                    slidesToScroll:2,
                    initialSlide:2
                }
            },
        ]

    }
    return(
        <div>
            
          <div className='container mt-5'>

            <Slider {...Settings}>
             
            <div>
                <img src={minutes} alt='slider1'
                className="w-full h-[800px] object-cover rounded-xl"/>

            </div>

            <div>
               <img src={mobiles} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>

           <div>
               <img src={fashion} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>

          <div>
               <img src={electronics} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>

          <div>
               <img src={home} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>

          <div>
               <img src={tv} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>

          <div>
               <img src={flight} alt='slider2'
               className="w-full h-[800px] bject-cover rounded-xl"/>
          </div>

          <div>
               <img src={beauty} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>
          
          <div>
               <img src={grocery} alt='slider2'
               className="w-full h-[800px] object-cover rounded-xl"/>
          </div>

            </Slider>
          </div>
       
       </div> 
    )
}
export default SliderCart