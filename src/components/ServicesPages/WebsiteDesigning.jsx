import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import ServiceDetailsImage from '../../assets/images/service/services-780x450-website-designing.jpg';
import responsiveImg from '../../assets/images/service/website-450x250-responsive.jpg';
import staticImg from '../../assets/images/service/website-450x250-static.jpg';
import cmsImg from '../../assets/images/service/website-450x250-cms.jpg';
import dynamicImg from '../../assets/images/service/website-450x250-dynamic.jpg';
import singlePgImg from '../../assets/images/service/website-450x250-singlepage.jpg';
import { Helmet } from 'react-helmet-async';

function WebsiteDesigning() {
    const [showQues, setQues] = useState(1);
    const openQuestion = (value) => {
        setQues(value);
    };
    // Manage the state to track which accordion is open
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <>
            <Helmet>
                <title>Website Designing Company in Kolkata, India | AV Solutions</title>
                <meta name="description" content="AV Solutions is a leading website designing company in Kolkata, India. We create responsive, SEO-friendly, and affordable websites to help businesses grow online." />
                <link rel="canonical" href="https://www.avsolutions.in/services/website-designing-company-kolkata-india"></link>
                <meta property="og:title" content="Website Designing Company in Kolkata, India | AV Solutions" />
                <meta property="og:description" content="AV Solutions is a leading website designing company in Kolkata, India. We create responsive, SEO-friendly, and affordable websites to help businesses grow online." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/website-designing-company-kolkata-india" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                        <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                        <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                        <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Website Designing Services"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/services', title: 'Services' },
                ]}
            />
            <section className="services-details position-relative overflow-hidden pt-120 pb-120">
                <div className="container-lg">
                    <div className="offer__wrp">
                        <div className="row">
                            <div className="col-xl-4 col-lg-4">
                                <div className="service-sidebar">
                                    <div className="sidebar-widget service-sidebar-single">
                                        <div className="sidebar-service-list">
                                            <ul>
                                                <li className="current"><Link to="/services/website-designing-company-kolkata-india"><i
                                                    className="fas fa-angle-right"></i><span>Website Designing</span></Link></li>
                                                <li><Link to="/services/mobile-apps-development-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>Mobile Apps Development</span></Link></li>
                                                <li><Link to="/services/best-management-information-system-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>Customized MIS Solutions</span></Link>
                                                </li>
                                                <li><Link to="/services/best-ecommerce-application-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>E-commerce Development</span></Link>
                                                </li>
                                                <li><Link to="/services/social-media-marketing-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>Social Media Marketing</span></Link>
                                                </li>
                                                <li><Link to="/services/best-search-engine-optimization-company"><i
                                                    className="fas fa-angle-right"></i><span>Search Engine Optimization</span></Link>
                                                </li>
                                                <li><Link to="/services/custom-automation-solutions"><i
                                                    className="fas fa-angle-right"></i><span>Automation Services</span></Link>
                                                </li>
                                                <li><Link to="/services/page-speed-optimization"><i
                                                    className="fas fa-angle-right"></i><span>Page Speed Optimization</span></Link>
                                                </li>
                                                <li><Link to="/services/business-analytic-reports"><i
                                                    className="fas fa-angle-right"></i><span>Business Intelligence / Analytical Reports</span></Link>
                                                </li>
                                                <li><Link to="/services/sync-tally-data-with-your-erp"><i
                                                    className="fas fa-angle-right"></i><span>Sync Data between Tally & ERP</span></Link>
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="service-details-help">
                                            <div className="help-shape-1"></div>
                                            <div className="help-shape-2"></div>
                                            <h2 className="help-title">Contact with <br /> us for any <br /> advice</h2>
                                            <div className="help-icon">
                                                <span className="fa-regular fa-headset"></span>
                                            </div>
                                            <div className="help-contact">
                                                <p>Need help? Talk to Us</p>
                                                <a href="tel:+919830169163">+91-9830169163</a>
                                            </div>
                                        </div>

                                        {/* <div className="sidebar-widget service-sidebar-single mt-4">
                                            <div className="service-sidebar-single-btn wow fadeInUp" data-wow-delay="0.5s" data-wow-duration="1200m">
                                                <Link to="#" className="theme-btn btn-one d-flex align-items-center"><span className="fas fa-file-pdf opacity-100"></span> download pdf file</Link>
                                            </div>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-8 col-lg-8">
                                <div className="services-details__content position-relative overflow-hidden px-3">
                                    <img className="w-100" src={ServiceDetailsImage} alt="Image" />
                                    <h3 className="mt-4">Build A Unique Website To Convert Visitors Into Customers</h3>
                                    <p>A website can be designed in various ways</p>
                                    <ul>
                                        <li>Writing codes on the page itself, normally called a static site</li>
                                        <li>Fetching codes from the database, normally called a dynamic site</li>
                                        <li>Using plugins, tools & widgets provided by many platforms, like WordPress, Joomla, Magento, Drupal, normally called CMS sites.</li>
                                    </ul>
                                    <p>All of the above are widely used depending on the usage & needs of the customers.</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                    <img className="mb-3 w-100" src={responsiveImg}
                                                        alt="images" />
                                                    <h4>Responsive Web Design</h4>
                                                    <p>A website conveys your true moral and ethical values and thoughts that revolve around your entire business prodigy. At AV Solutions, we acknowledge that every single website, be it static or dynamic, responsive or an e-commerce website, the design is the most crucial part of it.</p>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                    <img className="mb-3 w-100" src={cmsImg}
                                                        alt="images" />
                                                    <h4>CMS Based Websites</h4>
                                                    <p>A CMS or a 'Content Management System' quite literally allows you to control and manage the content within your web site - without technical training. Using this uncomplicated system you can very easily add, delete images and edit text in your web site on the fly. You can also have an unlimited number of pages and a full site-search engine.</p>
                                                </div>
                                            </div>

                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                    <img className="mb-3 w-100" src={staticImg}
                                                        alt="images" />
                                                    <h4>Static Website Design</h4>
                                                    <p>In simplest term, static web pages are those with content that cannot change without a developer editing its source code, while dynamic web pages can display different content from the same source code. When it comes to using static or dynamic pages for parts of your company's website, having the most advanced code on each of your pages is important.</p>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                    <img className="mb-3 w-100" src={singlePgImg}
                                                        alt="images" />
                                                    <h4>Single Page Website</h4>
                                                    <p>Single page designs can be an excellent technique for tackling smaller websites, even those that you might not think could ever be done without multiple pages. There are tons of reasons for using a single page site, from ease of maintenance to reduced bandwidth needs. If you’re tackling a shorter site, one that would normally have a handful of pages, consider using a single page.</p>
                                                </div>
                                            </div>

                                            <div className="row clearfix">
                                                <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                    <img className="mb-3 w-100" src={dynamicImg}
                                                        alt="images" />
                                                    <h4>Dynamic Website Design</h4>
                                                    <p>Dynamic Web pages are capable of producing different content for different visitors from the same source code file. The website can display different content based on what operating system or browser the visitor is using, whether she is using a PC or a mobile device, or even the source that referred the visitor. A dynamic Web page is not necessarily better than a static Web page. The two simply serve different purposes.</p>
                                                </div>
                                                {/* <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                    <img className="mb-3 w-100" src={ServiceImage2}
                                                        alt="images" />
                                                    <h4>Single Page Website</h4>
                                                    <p>Single page designs can be an excellent technique for tackling smaller websites, even those that you might not think could ever be done without multiple pages. There are tons of reasons for using a single page site, from ease of maintenance to reduced bandwidth needs. If you’re tackling a shorter site, one that would normally have a handful of pages, consider using a single page.</p>
                                                </div> */}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="innerpage mt-25">
                                        <h3>What makes a Website of high quality</h3>
                                        <p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est
                                            qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae
                                            vitae dicta sunt explicabo.</p>

                                        <div className="row clearfix">
                                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                <h4>Great UI / UX</h4>
                                                <p>A good user interface makes a website more pleasing to the eye of the visitor, and helps him stay longer.</p>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                <h4>SEO Friendly</h4>
                                                <p>A well optimized website helps in higher ranking of the website on the search engines with the targeted keywords.</p>
                                            </div>
                                        </div>

                                        <div className="row clearfix">
                                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                <h4>Responsive Design</h4>
                                                <p>A properly designed website helps the user to have a better experience irrespective of the device he / she accesses it from.</p>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                                                <h4>Clean Coding</h4>
                                                <p>A well coded website reduces latency and helps in faster downloads, thus giving the visitor a better user experience.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
            <BackToTop />
        </>
    );
}

export default WebsiteDesigning;
