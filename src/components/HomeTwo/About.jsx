import React from 'react';
import { Link } from 'react-router-dom';
import AboutImage1 from '../../assets/images/about/about-860x455-1.jpg';

function AboutSection({ className }) {

    return (
        <section id="about" className={`about-two-area bg-sub pt-50 pb-50 ${className || ''}`}>
            <div className="container">
                <div className="row g-5">
                    <div className="col-xl-6">
                        <div className="about-two-left">
                            <div className="section-header mb-50">
                                <h6>ABOUT AV SOLUTIONS</h6>
                                <h2 className="wow splt-txt" data-splitting>Dreaming to grow, aiming to achieve</h2>
                            </div>
                            <div className="about-two__image wow gsap__parallax">
                                <img src={AboutImage1} alt="image" />
                                <div className="about-two__rectangle">
                                    <div className="item-one wow"></div>
                                    <div className="item-two wow"></div>
                                    <div className="item-three wow"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="about-two-right">
                            <div className="section-header mb-40">
                                <h2 className="wow splt-txt" data-splitting>We offer solutions that create Significant
                                    opportunities for the growth of your business.</h2>
                                <p className="wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    AV Solutions took shape in the year 2007. The company provides end to end solution in the field of website designing, web application development, web & network security, online marketing & branding, ecommerce application, customized MIS applications etc. With more than a decade of dedicated work and know how, the company has come a long way in the field of information technology services. Started with a small clientele the company today boasts of an esteemed clients' list. Our team is proficient enough to handle projects on Windows / Linux platforms.
                                </p>
                            </div>
                            <div className="about-two__content">
                                <ul className="wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                                    <li><i className="fa-light fa-check"></i>Website Development Services</li>
                                    <li><i className="fa-light fa-check"></i>E-Commerce Development Services</li>
                                    <li><i className="fa-light fa-check"></i>Mobile App Development Services</li>
                                    <li><i className="fa-light fa-check"></i>Software & Web Development</li>
                                </ul>
                                <ul className="wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <li><i className="fa-light fa-check"></i>Social Media Marketing</li>
                                    <li><i className="fa-light fa-check"></i>Digital Marketing</li>
                                    <li><i className="fa-light fa-check"></i>Search Engine Optimization</li>
                                    <li><i className="fa-light fa-check"></i>Integrate Tally with ERP Solutions</li>
                                </ul>
                            </div>
                            {/* <Link to="/page-about" className="btn-one mt-50 wow fadeInUp" data-wow-delay="400ms"
                                data-wow-duration="1500ms" data-splitting data-text="Discover More">Discover
                                More</Link> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
