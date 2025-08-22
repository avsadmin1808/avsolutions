import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import ServiceDetailsImage from '../../assets/images/service/services-780x450-mobile-apps.jpg';
import { Helmet } from 'react-helmet-async';

function MobileApps() {
    const [showQues, setQues] = useState(1);
    const openQuestion = (value) => {
        setQues(value);
    };
    // Manage the state to track which accordion is open
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <>
        <Helmet>
                        <title>Mobile App Development Company in Kolkata, India | AV Solutions</title>
                        <meta name="description" content="AV Solutions is a top mobile app development company in Kolkata, India. We build custom Android & iOS apps that are scalable, user-friendly, and business-driven." />
                        <link rel="canonical" href="https://www.avsolutions.in/services/mobile-apps-development-company-kolkata"></link>
                        <meta property="og:title" content="Mobile App Development Company in Kolkata, India | AV Solutions" />
                        <meta property="og:description" content="AV Solutions is a top mobile app development company in Kolkata, India. We build custom Android & iOS apps that are scalable, user-friendly, and business-driven." />
                        {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                        <meta property="og:url" content="https://www.avsolutions.in/services/mobile-apps-development-company-kolkata" />
                        <meta property="og:type" content="website" />
                        {/* <meta name="twitter:card" content="summary_large_image" />
                                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
                    </Helmet>
            <Header />
            <PageTitle
                title="Mobile Apps Development"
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
                                                <li><Link to="/services/website-designing-company-kolkata-india"><i
                                                    className="fas fa-angle-right"></i><span>Website Designing</span></Link></li>
                                                <li className="current"><Link to="/services/mobile-apps-development-company-kolkata"><i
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
                                    <h3 className="mt-4">Mobile Application Development</h3>
                                    <p>We develop apps both for Android & IOS platforms. These apps are developed using native as well as hybrid technologies like Cordova. These apps have been built for companies engaged in service, trading industries and also educational institutions.</p>
                                    <p>With the advent of smart phones and tabs across all the operating systems i.e. Android, IOS (iPhone & iPad) & Windows, people have started spending most of their quality time on their phones as compared to desktop & laptops. Thus mobile apps are very useful to build customer base / reach a bigger audience.</p>
                                    <p>Consider the following benefits of developing an Android app for your business.</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>The Advantages of Mobile Apps</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Improves Efficiency</li>
                                                <li>Offers high scalability</li>
                                                <li>Secures the company’s data</li>
                                                <li>Integrates with the existing application database</li>
                                                <li>Easy to maintain</li>
                                                <li>Helps in improving relationship with existing customers, and addition of new clients</li>
                                                <li>Helps in real time access of reports and project data</li>
                                                <li>Ease in project management</li>
                                                <li>Record digital files for accountability</li>
                                                <li>Reach all the age groups, as the customer base in increasing in all the age brackets.</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>Points To Remember While Getting An App Developed</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Faster completion of the project to penetrate at the right time</li>
                                                <li>All the features required should be in place</li>
                                                <li>Multiple network compatibility</li>
                                                <li>Data security</li>
                                                <li>Ensure higher battery life</li>
                                                <li>Impressive user interface (UI) / user experience (UX)</li>
                                                <li>Efficient data synchronization</li>
                                                <li>Streamlined communication channel</li>
                                            </ul>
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

export default MobileApps;
