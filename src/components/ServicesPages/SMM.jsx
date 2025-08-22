import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import ServiceDetailsImage from '../../assets/images/service/services-780x450-smm.jpg';
import { Helmet } from 'react-helmet-async';

function ServiceName() {
    const [showQues, setQues] = useState(1);
    const openQuestion = (value) => {
        setQues(value);
    };
    // Manage the state to track which accordion is open
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <>
            <Helmet>
                <title>Best Social Media Marketing Company in Kolkata, India | AV Solutions</title>
                <meta name="description" content="AV Solutions is a leading social media marketing company in Kolkata, India. We help brands grow with result-driven SMM strategies, content, and campaigns." />
                <link rel="canonical" href="https://www.avsolutions.in/services/social-media-marketing-company-kolkata"></link>
                <meta property="og:title" content="Best Social Media Marketing Company in Kolkata, India | AV Solutions" />
                <meta property="og:description" content="AV Solutions is a leading social media marketing company in Kolkata, India. We help brands grow with result-driven SMM strategies, content, and campaigns." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/social-media-marketing-company-kolkata" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Social Media Marketing"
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
                                                <li><Link to="/services/mobile-apps-development-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>Mobile Apps Development</span></Link></li>
                                                <li><Link to="/services/best-management-information-system-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>Customized MIS Solutions</span></Link>
                                                </li>
                                                <li><Link to="/services/best-ecommerce-application-company-kolkata"><i
                                                    className="fas fa-angle-right"></i><span>E-commerce Development</span></Link>
                                                </li>
                                                <li className="current"><Link to="/services/social-media-marketing-company-kolkata"><i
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
                                    <h3 className="mt-4">Social Media Marketing</h3>
                                    <p>Social Media Marketing or ‘buzz’ marketing allows your company to create conversations in a targeted market segment, facilitating greater brand awareness and thus add measurable value to your brand. During this period of economic crisis, social media marketing is the most cost-effective method of marketing.</p>
                                    <p>
                                        With an in-depth study of your product or offering, we make a marketing strategy based on market pulse, top influencers, top buzz centers and changing market sentiments regarding your brand.</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>Our Custom Social Media Management Services</h4>
                                            <p>All social media platforms are unique and should be treated accordingly when optimizing them for individual brands. For example, a retail business will do good on Facebook, a web agency will generate more leads on LinkedIn and photography website will create havoc on Instagram. Our social media management services leverage the different flavours of each platform to build you a strong presence in the social media. We launch, develop and monitor campaigns based on your target demographic roping in your business specifics.</p><br></br>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Increased brand awareness</li>
                                                <li>Generation of relevant traffic to the company website</li>
                                                <li>Identifying customer and market sentiment which helps develop accurate marketing strategy</li>
                                                <li>Get increased traffic</li>
                                                <li>Build long term sustainable traffic</li>
                                                <li>Capture of a increasing and quality leads</li>
                                                <li>Cost effective</li>
                                                <li>By managing your account, we will do daily checks of your account, frequently post new updates; interact with customers, and more</li>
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

export default ServiceName;
