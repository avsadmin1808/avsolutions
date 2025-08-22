import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <nav>
            <ul>
                {/* <li>
                    <Link to="#0">Home <i className="fa-solid fa-angle-down"></i></Link>
                    <ul className="sub-menu">
                        <li>
                            <Link className="arrow" to="/">Home Page 01</Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/index-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-2">Home Page 02</Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/index-2-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-3">Home Page 03</Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/index-3-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-4">Home Page 04</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-4-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-5">Home Page 05</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-5-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-6">Home Page 06</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-6-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-7">Home Page 07</Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/index-7-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-8">Home Page 08</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-8-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-9">Home Page 09</Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/index-9-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-10">Home Page 10</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-10-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-11">Home Page 11</Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/index-11-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-12">Home Page 12</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-12-single">Single Layout</Link></li>
                            </ul>
                        </li>
                        <li>
                            <Link className="arrow" to="/index-13">Home Page 13</Link>
                            <ul className="sub-sub-menu new-badge">
                                <li><Link to="/index-13-single">Single Layout</Link></li>
                            </ul>
                        </li>
                    </ul>
                </li> */}
                <li><Link to="/">Home</Link></li>
                <li>
                    <Link to="#0">About Us<i className="fa-solid fa-angle-down"></i></Link>
                    <ul className="sub-menu">
                        <li><Link to="/about-av-solutions">Overview</Link></li>
                        <li><Link to="/overview/career-avsolutions-web-development-company-kolkata">Career</Link></li>
                        <li><Link to="/testimonials/best-affordable-website-company-kolkata">Testimonials</Link></li>
                        {/* <li><Link to="/page-team">Team at AV Solutions</Link></li> */}
                        {/* <li>
                            <Link to="#0">Project <i className="fa-solid fa-angle-down"></i></Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/page-projects">Project Grid</Link></li>
                                <li><Link to="/page-project-details">Project Details</Link></li>
                            </ul>
                        </li> */}
                        {/* <li>
                            <Link to="#0">Team <i className="fa-solid fa-angle-down"></i></Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/page-team">Team Grid</Link></li>
                                <li><Link to="/page-team-details">Team Details</Link></li>
                            </ul>
                        </li> */}
                        {/* <li><Link to="/page-faq">FAQ’s</Link></li>
                        <li><Link to="/page-pricing">Pricing Table</Link></li>
                        <li>
                            <Link to="#0">Shop <i className="fa-solid fa-angle-down"></i></Link>
                            <ul className="sub-sub-menu">
                                <li><Link to="/shop-products">Shop Product</Link></li>
                                <li><Link to="/shop-products-sidebar">Products Sidebar</Link></li>
                                <li><Link to="/shop-product-details">Product Details</Link></li>
                                <li><Link to="/shop-checkout">Checkout</Link></li>
                                <li><Link to="/shop-cart">Cart</Link></li>
                            </ul>
                        </li>
                        <li><Link to="/page-404">404 Error</Link></li> */}
                    </ul>
                </li>

                <li>
                    <Link to="#0">Services <i className="fa-solid fa-angle-down"></i></Link>
                    <ul className="sub-menu">
                        <li><Link to="/services">Overview</Link></li>
                        <li><Link to="/services/website-designing-company-kolkata-india">Website Designing</Link></li>
                        <li><Link to="/services/mobile-apps-development-company-kolkata">Mobile App Development</Link></li>
                        <li><Link to="/services/best-management-information-system-company-kolkata">Customized MIS Solutions</Link></li>
                        <li><Link to="/services/best-ecommerce-application-company-kolkata">Ecommerce Development</Link></li>
                        <li><Link to="/services/social-media-marketing-company-kolkata">Social Media Marketing</Link></li>
                        <li><Link to="/services/best-search-engine-optimization-company">Search Engine Optimization</Link></li>
                        <li><Link to="/services/custom-automation-solutions">Automation Services</Link></li>
                        <li><Link to="/services/page-speed-optimization">Page Speed Optimization</Link></li>
                        <li><Link to="/services/business-analytic-reports">Business Analytical Reports</Link></li>
                        <li><Link to="/services/sync-tally-data-with-your-erp">Sync Data between Tally & ERP</Link></li>
                        {/* <li><Link to="/services">Service Grid</Link></li>
                        <li><Link to="/page-service-details">Service Details</Link></li> */}
                    </ul>
                </li>

                <li>
                    <Link to="page-portfolio">Portfolio <i className="fa-solid fa-angle-down"></i></Link>
                    <ul className="sub-menu">
                        <li><Link to="/portfolio">Portfolio</Link></li>
                        <li><Link to="/smart-manager/erp-for-sme">Smart Manager</Link></li>
                        <li><Link to="/vantage-crm/best-CRM-application">Vantage CRM</Link></li>
                        <li><Link to="/school-manager/fully-integrated-ERP-school-software">School Manager</Link></li>
                        <li><Link to="/swiftbuy/simple-ecommerce-platform-provider-kolkata">SwiftBuy</Link></li>
                        <li><Link to="/hr-manager/best-online-human-resource-management-software">HR Manager</Link></li>
                        <li><Link to="/delenate/free-task-management-software">Delenate</Link></li>
                        {/* <li><Link to="/page-portfolio-details">Portfolio Details</Link></li> */}
                    </ul>
                </li>

                <li><Link to="/clients/custom-web-applications-company-kolkata">Clients</Link></li>

                <li><Link to="/blog">Blog</Link></li>

                {/* <li>
                    <Link to="#0">Blog <i className="fa-solid fa-angle-down"></i></Link>
                    <ul className="sub-menu">
                        <li><Link to="/news-grid">Blog Grid</Link></li>
                        <li><Link to="/news-details">Blog Details</Link></li>
                    </ul>
                </li> */}
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </nav>
    );
}

export default Navigation;