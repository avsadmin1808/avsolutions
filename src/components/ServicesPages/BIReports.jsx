import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
import ServiceDetailsImage from '../../assets/images/service/services-780x450-business-analytical-reports.jpg';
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
                <title>Business Analytics & Reporting Services in Kolkata, India | AV Solutions</title>
                <meta name="description" content="AV Solutions offers business analytics and reporting services in Kolkata, India. Get powerful data insights, dashboards, and BI solutions to make smarter business decisions." />
                <link rel="canonical" href="https://www.avsolutions.in/services/business-analytic-reports"></link>
                <meta property="og:title" content="Business Analytics & Reporting Services in Kolkata, India | AV Solutions" />
                <meta property="og:description" content="AV Solutions offers business analytics and reporting services in Kolkata, India. Get powerful data insights, dashboards, and BI solutions to make smarter business decisions." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/business-analytic-reports" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                        <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                        <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                        <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Business Intelligence / Analytical Reports"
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
                                                <li className="current"><Link to="/services/business-analytic-reports"><i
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
                                    <img className="w-100" src={ServiceDetailsImage} alt="Business Intelligence / Analytical Reports" />
                                    <h3 className="mt-4">Business Intelligence / Analytical Reports</h3>
                                    <p>Understand your business like never before, with intricate report, highlighting hidden facets of your business!<br></br><br></br>
                                        Power BI is an advanced reporting tool, which when properly harnessed by our team of experts, helps businesses and companies make critical and strategic decisions, helping them grow and multifold their operations and understand key performance and difficult areas.<br></br><br></br>
                                        We help collate and condense information stored in various different formats and sources, spread out over different channels, and translate them into usable and interactive insights. The data can be stored in excel sheets, sql databases, pdf formats, or virtually any other source, but the same can be transmitted into reports which can be morphed into a unique format, your company might need, and connect on a much more objective level, spreading the information and tweaking it to cater to specific departmental requirements, so that the entire business enterprise can work as one, from a singular data source.</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>Why AV SOLUTIONS for This?</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Experience spread out over different business, such as manufacturing, advertising, warehousing and many more</li>
                                                <li>Years of experience in all things IT related, from web development, SEO optimizations, software engineering, ensuring a well-rounded and comprehensive experience for our clients</li>
                                                <li>Customer centric operations, stemming from the core ideology of the “customer is the king”</li>
                                                <li>Successful reporting working with our clients, providing tangible benefits to them</li>
                                                <li>One of the best hands on experience in data analytics reporting</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>What we provide to Companies?</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Data analytics tools to understand data in humane and interactive dashboards</li>
                                                <li>A chance to get a much deeper understanding of your business and usign hard data to make key decisions to help scale operations and multifold your business</li>
                                                <li>Data analysis softwares and tools leveraged to help your business, to run at the most optimal level that it can</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>What's in it for our Clients?</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Customized and business centric reports which are per departmental requirements</li>
                                                <li>Deeper understanding of business indicators, helping take better and strategic decisions</li>
                                                <li>Interactive reports offering an immersive experience, helping take actionable steps and levering business intelligence and making objective decisions</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>Our Implementation Process</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Understanding client requirements in-depth</li>
                                                <li>Getting a deeper understanding of client’s business operations</li>
                                                <li>Gathering data and collating and condensing them</li>
                                                <li>Warehousing information gathers</li>
                                                <li>Using a plethora of tools and industry experience in developing power bi reports</li>
                                                <li>Getting client feedback and applying necessary tweaks to tailor the experience</li>
                                                <li>Documenting and noting pertinent information</li>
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
