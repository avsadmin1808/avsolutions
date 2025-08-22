import React from 'react';
import { Link } from 'react-router-dom';
import CounterUp from '../../lib/CounterUp.jsx';

function AboutSection({ className }) {
    const countOffer = 200;
    return (

        <section id="about" className={`about-area ${className || ''}`}>
            <div className="about__wrp">
                <div className='container'>
                    <div className="row g-0">
                        {/* <div className="col-lg-4">
                            <div className="about__item about__content">
                                <h4 className="color-light wow splt-txt" data-splitting>Mission Statement</h4>
                                <p>To deliver innovative, scalable, and secure IT solutions that empower businesses to thrive in the digital era. We are committed to exceeding client expectations through technology, integrity, and continuous improvement.</p>
                            </div>
                        </div> */}
                        <div className="col-lg-6">
                            <div className="about__item about__content">
                                <h4 className="color-light wow splt-txt" data-splitting>Mission</h4>
                                <p>To deliver innovative, scalable, and secure IT solutions that empower businesses to thrive in the digital era. We are committed to exceeding client expectations through technology, integrity, and continuous improvement.</p>
                                <p>&nbsp;</p>
                                <h4 className="color-light wow splt-txt" data-splitting>Vision</h4>
                                <p>To be a globally recognized leader in IT services, shaping the future through cutting-edge technology, customer-centric innovation, and a commitment to excellence.</p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="about__item about__content">
                                <h4 className="color-light wow splt-txt" data-splitting>Quality Policy</h4>
                                <p>We are dedicated to providing high-quality IT solutions and services that meet or exceed customer expectations. Our commitment to quality is achieved through:</p>
                                <ul>
                                    <li>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 0.5C7.66563 7.39062 7.39062 7.66563 0.5 8C7.39062 8.33437 7.66563 8.60938 8 15.5C8.33437 8.60938 8.60938 8.33437 15.5 8C8.60938 7.66563 8.33437 7.39062 8 0.5Z" fill="white" />
                                        </svg>
                                        Customer focus and satisfaction.
                                    </li>
                                    <li>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 0.5C7.66563 7.39062 7.39062 7.66563 0.5 8C7.39062 8.33437 7.66563 8.60938 8 15.5C8.33437 8.60938 8.60938 8.33437 15.5 8C8.60938 7.66563 8.33437 7.39062 8 0.5Z" fill="white" />
                                        </svg>
                                        Continual improvement of our processes and systems.
                                    </li>
                                    <li>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 0.5C7.66563 7.39062 7.39062 7.66563 0.5 8C7.39062 8.33437 7.66563 8.60938 8 15.5C8.33437 8.60938 8.60938 8.33437 15.5 8C8.60938 7.66563 8.33437 7.39062 8 0.5Z" fill="white" />
                                        </svg>
                                        Compliance with applicable standards and best practices.
                                    </li>
                                    <li>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 0.5C7.66563 7.39062 7.39062 7.66563 0.5 8C7.39062 8.33437 7.66563 8.60938 8 15.5C8.33437 8.60938 8.60938 8.33437 15.5 8C8.60938 7.66563 8.33437 7.39062 8 0.5Z" fill="white" />
                                        </svg>
                                        Empowering our team through training, collaboration, and innovation.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="about__rectangle">
                <div className="item wow" />
                <div className="item-dark wow" />
            </div>
        </section>
    );
}

export default AboutSection;
