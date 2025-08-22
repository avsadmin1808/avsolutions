import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import ServiceDetailsImage from '../../assets/images/service/services-780x450-software.jpg';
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
                <title>Best Management Information System (MIS) Company in Kolkata, India | AV Solutions</title>
                <meta name="description" content="AV Solutions is a leading MIS company in Kolkata, India. We design custom Management Information Systems for reporting, data analysis, and business growth." />
                <link rel="canonical" href="https://www.avsolutions.in/services/best-management-information-system-company-kolkata"></link>
                <meta property="og:title" content="Best Management Information System (MIS) Company in Kolkata, India | AV Solutions" />
                <meta property="og:description" content="AV Solutions is a leading MIS company in Kolkata, India. We design custom Management Information Systems for reporting, data analysis, and business growth." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/best-management-information-system-company-kolkata" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Customized MIS Solutions"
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
                                                <li className="current"><Link to="/services/best-management-information-system-company-kolkata"><i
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
                                    <h3 className="mt-4">Are you looking to make the most of your company's technology investment?</h3>
                                    <p>MIS Solutions can guide you to choose and implement the right technology for your business. MIS solutions integrate business processes and improve productivity and efficiency within enterprises. Customized MIS solutions may include HR & Payroll Management, Customer Relationship Management, Sales Tracking System, Operations Management, Accounting Management, Asset Management, Projects Management and Admin portal etc</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>Benefits for Reporting and Analysis:</h4>
                                            <p>Reporting can be conceived as a system of inter company statements and reports, utilized not only for controlling and evaluating results achieved in past period. Outputs in the form of statements and reports should also be used for decisions about measures for improving company performance in the future. Unfortunately, even nowadays, many companies see the regular reporting as routine, exhausting and not very popular activity. We often see a "fight for data" every time after accounts final. These data are then filled into many more or less standardized tables. As the complexity and size of the company grows, the “bottom-up journey” of the data, ergo the process of getting the data from lower-level organization units to the top management, which should be the user of these reports, is more and more thorny and lengthy.</p>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>Benefits for Planning:</h4>
                                            <p>So far, we have discussed the benefits of management information systems mainly in the context of reporting improvements and proper information structuring. Benefits for planning, however, are no less important. Modern MIS can offer various tools for efficient planning support. Planning is a key activity in the majority of nowadays companies. A well known proverb says: <br></br>
                                                <b>“The key characteristic of winners is the ability to plan their success”</b>.<br></br> According to classical concept, plans can be classified by planning period length as long-term (strategic–usually a couple of years), mid-term (tactical–the most common example is annual plan) and short-term (operative–the planning period can be a couple of months in this case). The annual plan plays a key role in most companies, so we will focus on it further.</p>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>Motivation for MSI Deployment:</h4>
                                            <p>Comprehensible, quick and anytime-available reporting. Reducing exhausting routine work and unblocking staff capacities for really creative activities. Properly structured information Faster planning, capability of variant planning and modeling impacts of various market situations.</p>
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
