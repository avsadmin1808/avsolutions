import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import MarqueeImage1 from '../../assets/images/clients/1.jpg';
import MarqueeImage2 from '../../assets/images/clients/2.jpg';
import MarqueeImage3 from '../../assets/images/clients/3.jpg';
import MarqueeImage4 from '../../assets/images/clients/5.jpg';
import MarqueeImage5 from '../../assets/images/clients/7.jpg';
import MarqueeImage6 from '../../assets/images/clients/10.jpg';


const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 6,
    spaceBetween: 30,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    loop: true,
    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        575: {
            slidesPerView: 1,
        },
        767: {
            slidesPerView: 2,
        },
        991: {
            slidesPerView: 3,
        },
        1199: {
            slidesPerView: 5,
        },
        1350: {
            slidesPerView: 6,
        },
    },
};

function MarqueeSection({ className }) {

    return (
        <>
            <div className={`marqueeSwiper-area brand-two-area pt-50 pb-50 ${className || ''}`}>
                <div className="container">
                    <Swiper {...swiperOptions} className="swiper marqueeSwiper__slider">
                        <div className="swiper-wrapper">
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item">
                                    <img src={MarqueeImage1} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item">
                                    <img src={MarqueeImage2} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item">
                                    <img src={MarqueeImage3} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item">
                                    <img src={MarqueeImage4} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item">
                                    <img src={MarqueeImage5} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item">
                                    <img src={MarqueeImage6} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className="swiper-slide">
                                <div className="brand-two__item"> 
                                    <img src={MarqueeImage1} alt="icon" width={150}/>
                                </div>
                            </SwiperSlide>
                        </div>
                    </Swiper>
                </div>
            </div>
        </>
    );
}

export default MarqueeSection;
