import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// Import images
import Image1 from '../../assets/images/project/about-1920x722.webp';
import Image2 from '../../assets/images/project/about-1920x722.webp';
import Image3 from '../../assets/images/project/about-1920x722.webp';
import Image4 from '../../assets/images/project/about-1920x722.webp';
import Image5 from '../../assets/images/project/about-1920x722.webp';
import Image6 from '../../assets/images/project/about-1920x722.webp';
import Image7 from '../../assets/images/project/about-1920x722.webp';
import Image8 from '../../assets/images/project/about-1920x722.webp';

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 4,
    spaceBetween: 30,
    autoplay: {
        delay: 1500,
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
            slidesPerView: 2,
        },
        1199: {
            slidesPerView: 3,
        },
        1350: {
            slidesPerView: 4,
        },
    },
};


const slides = [
    { id: "tab-1", subtitle: "01", title: "Connect", text: "Reach out and tell us what you need.", image: Image1 },
    { id: "tab-2", subtitle: "02", title: "Understand", text: "We listen and grasp your vision.", image: Image2 },
    { id: "tab-3", subtitle: "03", title: "Plan", text: "Get a clear strategy & project roadmap.", image: Image3 },
    { id: "tab-4", subtitle: "04", title: "Design", text: "Creative concepts that match your brand.", image: Image4 },
    { id: "tab-5", subtitle: "05", title: "Develop", text: "Build fast, secure, and scalable solutions.", image: Image5 },
    { id: "tab-6", subtitle: "06", title: "Review", text: "You approve every key milestone.", image: Image6 },
    { id: "tab-7", subtitle: "07", title: "Launch", text: " Go live with confidence.", image: Image7 },
    { id: "tab-8", subtitle: "08", title: "Support", text: "Continuous help & growth strategies.", image: Image8 },
];

function ProjectSlider({ className }) {
    const [activeTab, setActiveTab] = useState("tab-1");
    const [activeIndex, setActiveIndex] = useState(2);
    const handleOnClick = (index) => {
        setActiveIndex(index);
    };
    return (
        <section id="project" className={`project-area pt-130 ${className || ''}`}>
            <div className="container">
                <div className="section-header__flex mb-50">
                    <div>
                        <h6>HOW WE WORK</h6>
                        <h2 className="wow splt-txt" data-splitting>8 Easy Steps to Achieve <br /> Your Business Goal</h2>
                    </div>
                    <p className="wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">Find in us your outsourcing partner with multiple domain experience.</p>
                </div>
            </div>
            <div className="project__wrp">
                <Swiper {...swiperOptions} className="swiper project__slider">
                    <div className="swiper-wrapper">
                        {slides.map((slide) => (
                            <SwiperSlide key={slide.id} className="swiper-slide" onMouseEnter={() => setActiveTab(slide.id)}>
                                <Link to="/page-project-details" className="project__item">
                                    <div className="content">
                                        <span>{slide.subtitle}</span>
                                        <h4>{slide.title}</h4>
                                        <p>{slide.text}</p>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </div>
                </Swiper>
                <div className="project__slider-arrys">
                    <button className="project__arry-prev"><i className="fa-regular fa-arrow-left"></i></button>
                    <button className="project__arry-next"><i className="fa-regular fa-arrow-right"></i></button>
                </div>
                <div className="project__image">
                    {slides.map((slide) => (
                        <img
                            key={slide.id}
                            className={`tab-img ${activeTab === slide.id ? "active" : ""}`}
                            src={slide.image}
                            alt={slide.title}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ProjectSlider;