import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
import ServiceDetailsImage from '../../assets/images/service/services-780x450-page-speed-optimization.jpg';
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
                <title>Website Speed Optimization Services in Kolkata, India | AV Solutions</title>
                <meta name="description" content="AV Solutions offers professional website speed optimization services in Kolkata, India. Improve load time, boost SEO, and enhance user experience with our performance solutions." />
                <link rel="canonical" href="https://www.avsolutions.in/services/page-speed-optimization"></link>
                <meta property="og:title" content="Website Speed Optimization Services in Kolkata, India | AV Solutions" />
                <meta property="og:description" content="AV Solutions offers professional website speed optimization services in Kolkata, India. Improve load time, boost SEO, and enhance user experience with our performance solutions." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/page-speed-optimization" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Page Speed Optimization"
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
                                                <li className="current"><Link to="/services/page-speed-optimization"><i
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
                                    <img className="w-100" src={ServiceDetailsImage} alt="Page Speed Optimization" />
                                    <h3 className="mt-4">Page Speed Optimization</h3>
                                    <p>Often overlooked, website speed optimization services are very crucial for a great SEO. More than 50% of web searchers would leave the page if it takes more than 3 seconds to load. Your website will most likely lose conversions and revenues if it fails to load fast.</p>
                                    <p><b>Is your website fast enough?</b><br></br>
                                        If not, speed optimization from AV Solutions is your answer. Reach out at 9830169163 and we ensure a near nil bounce rate for your site.</p>
                                    <p><b>Is your website built for speed?</b><br></br>
                                        Want to enhance your site’s user experience and rankings by improving your website speed? We offer three website speed optimization service plans that can help your website load at top speeds. After implementing our services you’ll see a decreased bounce rate and an extended time-on-page.</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>A snapshot of what goes in from our end to get your site optimized:</h4>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li>Website/CSS optimization</li>
                                                <li>Set and/or Reduction in http(s) requests</li>
                                                <li>Removal of unused code</li>
                                                <li>Combine, Prioritization, & minification of CSS and JavaScript files</li>
                                                <li>Gzip compression</li>
                                                <li>Website & Browser Caching setup and/or configuration</li>
                                                <li>Optimize/reduce number of redirects</li>
                                                <li>Font delivery optimization</li>
                                                <li>Performance Testing</li>
                                                <li>Host Recommendations</li>
                                                <li>Setup and/or configuration of a CDN</li>
                                                <li>Host Migration</li>
                                                <li>UX & UI optimizations</li>
                                            </ul>
                                        </div>

                                        <div className="feature-list mt-4">
                                            <h4>The difference between page speed and site speed</h4>
                                            <p>Page speed and site speed both relate to how quickly the content on your website loads, but there is a technical difference between the two terms.<br></br><br></br>
                                                Page speed refers to how quickly the content on a specific page loads. It may be defined as either,<br></br>
                                                <b>Page load time:</b> How long it takes to fully display a page's content<br></br>
                                                OR<br></br>
                                                <b>Time to first byte:</b> How long it takes a browser to receive the first byte of information from your server<br></br><br></br>

                                                <b>Site speed</b> on the other hand is a measurement of how quickly the entire website loads. It's calculated by taking the average page speed for a sample of page views on your site, and it impacts the site's user experience and rankings.<br></br><br></br>

                                                Other user experience factors include things like readability and ease of navigation.<br></br>

                                                Pages that load quickly appeal to site visitors decrease bounce rate — another indicator to Google whether or not your site is a good one. When your site loads slowly, (takes longer than 3 seconds to fully load), users will become frustrated and bounce from your website to find one that provides the information they need more quickly. If users consistently bounce from your site, Google will start to notice, and you will see a drop in search engine rankings. That’s because Google sees a correlation between high bounce rate and a bad user experience, so they subsequently drop you in the rankings. This makes page speed even more crucial. Website speed can keep users from entering your site in the first place, which means they won’t learn about your business, see your products and services, or read your informative, beneficial information. Most of all, they won’t convert.<br></br><br></br>

                                                In January 2018, Google announced its Speed Update, which says that mobile speed is now a ranking factors. Because of this, both the desktop and mobile rankings can change due to site speed.<br></br><br></br>

                                                Optimizing page speed for mobile devices works the same way as it does on a desktop. And of course, you want to ensure that your site is mobile responsive in the first place! This means that your website is effective and easy to use on smaller screens, too!</p>
                                        </div>

                                        <div className='feature-list mt-4'>
                                            <h4>Initial / Ongoing Site Speed Optimization?</h4>
                                            <p>
                                                We offer two packages - initial and ongoing - but there are reasons why ongoing page speed optimization is the more apt choice:<br></br><br></br>

                                                As Google and other search engines continue to evolve, it's crucial to your website's success that site speed optimization is prioritized on an ongoing basis. In addition, site evolution — including plugin and CMS updates, require you to keep up with page speed audits.<br></br>

                                                Site speed optimization is a technical service that requires dedicated time from expert developers to uncover hidden issues in code that may be slowing down your site.<br></br>

                                                The larger issues are addressed upfront and incremental gains noticed over time, but small, incremental gains will keep the site’s page speed in check.</p>
                                        </div>

                                        <div className='feature-list mt-4'>
                                            <h4>Benefits of Site Speed Optimization</h4>
                                            <p><b>Improved Google Rankings</b><br></br>
                                                Google considers page speed as a ranking factor, so it's important that you keep your site optimized. When your site loads quickly for users, you'll have a better chance at ranking higher in search since you provide users with a great experience.</p>
                                            <p><b>Users will spend more time on your site</b><br></br>
                                                Since fast-loading pages provide users with the instant gratification that they desire, they'll stay on your site longer if your pages load quickly. This also goes hand-in-hand with the next benefit.</p>
                                            <p><b>Users won't bounce to competitor sites</b><br></br>
                                                One of the top reasons users bounce to a competitor's site is because the site wouldn't load. If your site loads quickly and users can find the info they're looking for, there's no reason for them to bounce to a competitor's website.</p>
                                            <p><b>Increased leads, conversions, and revenue over time</b><br></br>
                                                With higher rankings due to a fast load time, more site visitors staying on your site, and more - you'll see an increase in leads, conversions, and revenue over time when you keep up with your website speed optimization.</p>
                                        </div>

                                        <div className='feature-list mt-4'>
                                            <h4>4 factors that contribute to slow load time</h4>
                                            <ul>
                                                <li>Sloppy HTML coding</li>
                                                <li>Huge, unoptimized graphics</li>
                                                <li>Too many redirects</li>
                                                <li>Server location and performance</li>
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
