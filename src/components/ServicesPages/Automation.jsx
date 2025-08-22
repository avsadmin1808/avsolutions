import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import ServiceDetailsImage from '../../assets/images/service/services-780x450-automation.jpg';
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
                <title>Automation Services in Kolkata, India | AV Solutions – Business & IT Automation</title>
                <meta name="description" content="AV Solutions provides expert automation services in Kolkata, India. From business process automation to IT workflows, we help companies save time, cut costs, and boost efficiency." />
                <link rel="canonical" href="https://www.avsolutions.in/services/custom-automation-solutions"></link>
                <meta property="og:title" content="Automation Services in Kolkata, India | AV Solutions – Business & IT Automation" />
                <meta property="og:description" content="AV Solutions provides expert automation services in Kolkata, India. From business process automation to IT workflows, we help companies save time, cut costs, and boost efficiency." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/custom-automation-solutions" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                        <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                        <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                        <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Automation Services"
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
                                                <li className="current"><Link to="/services/custom-automation-solutions"><i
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
                                    <img className="w-100" src={ServiceDetailsImage} alt="Automation Services" />
                                    <h3 className="mt-4">Automate. Engage. Celebrate.</h3>
                                    <p>At AV Solutions, we build intelligent background services that work silently yet powerfully to simplify your business operations. From automated payment reminders to personalized customer greetings and employee recognition alerts, our solutions ensure you never miss a moment that matters.<br></br></p>

                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>Why Choose Our Background Automation Services?</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>✅Automated Reminders - Send timely payment reminders to clients without manual follow-ups, ensuring steady cash flow.</li>
                                                <li>✅ Customer Engagemen - Strengthen relationships by sending personalized birthday and anniversary wishes directly from your system.</li>
                                                <li>✅ Employee Motivation - Celebrate milestones, targets, and achievements with automatic alerts that recognize and appreciate your team’s success.</li>
                                                <li>✅ Seamless Integration - Our services integrate smoothly with your existing CRM, ERP, or HR software.</li>
                                                <li>✅ Time & Cost Savings - Reduce manual effort and focus on growing your business while our systems handle repetitive tasks.</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>How It Works</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li><b>Set Rules & Triggers</b> - Define the conditions (e.g., due date, special date, sales goal achieved).</li>
                                                <li><b>Automated Execution</b> - Our background services track, trigger, and send notifications instantly.</li>
                                                <li><b>Personalized Communication</b> - Messages can be tailored with names, dates, and custom templates.</li>
                                                <li><b>Real-Time Tracking</b> - Stay updated with reports and insights on sent reminders, greetings, and alerts.</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>Benefits for Your Business</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li><b>Enhanced Customer Loyalty</b> - Build strong emotional connections with thoughtful greetings.</li>
                                                <li><b>Improved Cash Flow</b> - Never miss a due payment with smart reminders.</li>
                                                <li><b>Motivated Workforce</b> - Keep employees inspired with instant recognition of their achievements.</li>
                                                <li><b>Scalable & Reliable</b> - From startups to enterprises, our solutions grow with your business.</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>Industries We Serve</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li><b>Banking & Finance</b> - Automated payment and EMI reminders.</li>
                                                <li><b>Retail & E-commerce</b> - Customer loyalty greetings and promotions.</li>
                                                <li><b>HR & Corporate Teams</b> - Employee engagement and recognition alerts.</li>
                                                <li><b>Healthcare & Wellness</b> - Appointment reminders and patient care messages.</li>
                                            </ul>
                                        </div>
                                        <div className="feature-list mt-4">
                                            <h4>Why AV Solutions?</h4>
                                            <p>
                                                We are more than just an IT services company—we are your automation partner. Our goal is to help businesses save time, reduce manual errors, and improve engagement through intelligent background services.<br></br><br></br>

                                                📩 Ready to automate your business communications?<br></br><br></br>
                                                Contact us at <b>+91 98301 69163</b> today to schedule a free consultation!</p></div>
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