import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoShape from '../../assets/images/shape/footer-shape-left.png';
import logoLight from '../../assets/images/logo/logo-light.png';

function FooterHomeOne({ className }) {
    const [email, setEmail] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted Email:", email);
        // Add form submission logic here
    };
    const currentYear = new Date().getFullYear();

    return (


        <footer className={`footer-area ${className || ''}`}>
            <div className="footer__shape-left">
                <img src={logoShape} alt="shape" />
            </div>
            <div className="container">
                <div className="footer__wrp pt-60 pb-60">
                    <div className="footer__left">
                        <Link to="/" className="logo">
                            <img src={logoLight} alt="logo" />
                        </Link>
                        <h4 className="mt-30 text-white font-bold">Dreaming to grow, aiming to achieve.</h4>
                        <p className='mt-10'>
                            AV Solutions took shape in the year 2007. The company provides end to end solution in the field of website designing, web application development, web & network security, online marketing & branding, ecommerce application, customized MIS applications etc.
                        </p>
                    </div>
                    <div className="footer__right">
                        <div className="footer__item-wrp">
                            <div className="footer__item">
                                <h4 className="title">Service</h4>
                                <ul>
                                    <li><Link to="/services">Overview</Link></li>
                                    <li><Link to="/services/website-designing-company-kolkata-india">Website Designing</Link></li>
                                    <li><Link to="/services/mobile-apps-development-company-kolkata">Mobile App Development</Link></li>
                                    <li><Link to="/services/best-management-information-system-company-kolkata">Customized MIS Solutions</Link></li>
                                    <li><Link to="/services/best-ecommerce-application-company-kolkata">Ecommerce Development</Link></li>
                                    <li><Link to="/services/social-media-marketing-company-kolkata">Social Media Marketing</Link></li>
                                    {/* <li><Link to="/services/best-search-engine-optimization-company">Search Engine Optimization</Link></li>
                                    <li><Link to="/services/custom-automation-solutions">Automation Services</Link></li>
                                    <li><Link to="/services/page-speed-optimization">Page Speed Optimization</Link></li>
                                    <li><Link to="/services/business-analytic-reports">Business Analytical Reports</Link></li>
                                    <li><Link to="/services/sync-tally-data-with-your-erp">Sync Data between Tally & ERP</Link></li> */}
                                </ul>
                            </div>
                            <div className="footer__item">
                                <h4 className="title">Company</h4>
                                <ul>
                                    <li><Link to="/about-av-solutions">Overview</Link></li>
                                    <li><Link to="/overview/career-avsolutions-web-development-company-kolkata">Career</Link></li>
                                    <li><Link to="/testimonials/best-affordable-website-company-kolkata">Testimonials</Link></li>
                                </ul>
                            </div>
                            <div className="footer__item-last">
                                <h4 className="title">Contact Us</h4>
                                <Link to="mailto:sales@avsolutions.in"><i className="fa-light fa-envelope-open-text"></i> sales@avsolutions.in</Link><br />
                                <Link to="tel:+919830169163"><i className="fa-light fa-mobile-phone"></i> +91-9830169163</Link>
                                <h4 className="title mt-20">Follow Us</h4>
                                <div className="socials">
                                    {/* <Link to="#"><i className="fa-brands fa-facebook-f"></i></Link>
                                    <Link to="#"><i className="fa fa-x"></i></Link>
                                    <Link to="#"><i className="fa-brands fa-instagram"></i></Link> */}
                                    <Link to="https://www.linkedin.com/company/av-solutions-information-technology" target='_blank'><i className="fa-brands fa-linkedin-in"></i></Link>
                                </div>
                            </div>
                        </div>
                        {/* <div className="footer__item-wrp mt-80">
                            <div className="footer__item">
                                <h4 className="title">New York</h4>
                                <ul>
                                    <li><Link to="#0">2464 Royal Ln. Mesa, New Jersey 45463</Link></li>
                                    <li><a href="#0">(000) 222-0000
                                        info@yourwebsite.com</a></li>
                                </ul>
                            </div>
                            <div className="footer__item">
                                <h4 className="title">London</h4>
                                <ul>
                                    <li><Link to="#0">1901 Thornridge Cir. Shiloh, Hawaii 81063</Link></li>
                                    <li><a href="#0">(229) 555-0109
                                        info@yourwebsite.com</a></li>
                                </ul>
                            </div>
                            <div className="footer__item-last">                                
                                <h4 className="title">Newsletter</h4>
                                <p>Feel free to reach out if you want to collaborate with us, or simply chat.</p>
                                <div className="mailUs mt-30">
                                    <span><i className="fa-light fa-envelope"></i></span>
                                    <input type="email" placeholder="Enter your email" />
                                    <button><i className="fa-sharp fa-solid fa-paper-plane"></i></button>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
            <div className="footer__copyright">
                <div className="container">
                    <div
                        className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-between gap-1 gap-sm-4">
                        <p>&copy; {currentYear} <Link to="https://www.avsolutions.in">AV SOLUTIONS</Link></p>
                        <Link to="#0" className="policy">Privacy & Cookie Policy</Link>
                    </div>
                </div>
            </div>
            {/* <div className="footer__rectangle">
                <div className="item wow"></div>
                <div className="item-dark wow"></div>
            </div> */}
        </footer>
    );
}

export default FooterHomeOne;
