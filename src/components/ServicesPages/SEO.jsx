import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import ServiceDetailsImage from '../../assets/images/service/services-780x450-seo.jpg';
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
                <title>Best SEO Company in Kolkata, India | AV Solutions – Search Engine Optimization Services</title>
                <meta name="description" content="AV Solutions is the best SEO company in Kolkata, India. We offer expert search engine optimization services to improve Google ranking, traffic, and online visibility." />
                <link rel="canonical" href="https://www.avsolutions.in/services/best-search-engine-optimization-company"></link>
                <meta property="og:title" content="Best SEO Company in Kolkata, India | AV Solutions – Search Engine Optimization Services" />
                <meta property="og:description" content="AV Solutions is the best SEO company in Kolkata, India. We offer expert search engine optimization services to improve Google ranking, traffic, and online visibility." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/services/best-search-engine-optimization-company" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <Header />
            <PageTitle
                title="Search Engine Optimization"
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
                                                <li className="current"><Link to="/services/best-search-engine-optimization-company"><i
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
                                    <h3 className="mt-4">Reach out to millions by getting the website search engine optimized</h3>
                                    <p>Search Engine Optimization (SEO) as the name suggests is getting a good ranking when searched for in reputed search engines like Google, Yahoo & Bing. Everyone wants their websites ranked higher on the search engine result page whenever someone searches for their product or service. The earlier & more frequently a website appears in the search results list; the visibility of the website increases thus resulting in more number of hits by the visitors. More the number of hits, the prospect of the hits turning into revenue become high.<br></br><br></br></p>
                                    <p>Most of the web designers design the websites keeping in mind just the design appeal and ignore the more important issue of getting listed in the search engines when searched for their related line of product & service. The designers give more importance to the visual look & feel & try to attract the visitors by adding more animations & graphics, videos & ignore to add the text content, as they feel that people read very little content & find the visual content more attractive.<br></br><br></br></p>
                                    <p>They fail to understand that more text rich is the website with appropriate content; the more it will be read and indexed by the search engines. A beautifully designed website, without too many hits becomes useless. Websites are designed to make people across the world aware of the products / services rendered by the companies. It is mainly designed for people who do not know the company’s activities rather than the ones who already know them. In this case, they are mainly dependant on the search engines listing them high, because any unknown person will rely on the search engine results more than anything else. A general notion is if the ranking of a website is high, the company must be reliable and thus registers immediately in the mind of the visitor. Another very important reason of the high listing in search engines is that the visitors normally get what they look for in the first page itself, and are very impatient to follow the results on the subsequent pages while making a search.<br></br><br></br></p>
                                    <p>From internet marketing strategy standpoint, SEO considers the way search engines work, what people search, keywords, key phrases, which search engine is preferred over another etc.<br></br><br></br></p>
                                    <p>The results in the search engines are of two types; paid / sponsored and unpaid /free. The sponsored results are shown on the right hand side of the search results and are not dependant on the content of the website, but on how well has the campaign been designed and also the bid amount for each click on the advertisement. The free listing on the other hand is totally opposite, and is dependent on how much informative the website is about the products / services mentioned within it. The search engines give a lot of priority to the content of a website before indexing it in their search results. Optimizing the website involves editing the HTML code of the pages within the website, increasing the relevance to specific keywords, increase back links, inbound links etc.<br></br><br></br></p>
                                    <p>We at AV Solutions give priority to the content part of the website along with the quality look & feel and thus ensuring that the company is indexed high in the search engine ranking. Along with it all the other aspects of optimization are kept under consideration to render best results.</p>
                                    <div className="content mt-40">
                                        <div className="feature-list mt-4">
                                            <h4>For Real Online Exposure & Top SEO result, You Need a Great Plan.</h4>
                                            <p>In order to generate the maximum ROI, our SEO services for business websites include the latest SEO techniques that are customized to your business requirements. These have been delivering real online exposure and top SEO results time after time for our returning global clientèle.</p>
                                            <ul className="list-point padding-top-15 wow fadeInUp">
                                                <li><b>Web analytics</b> is the measurement, collection, analysis and reporting of web data for purposes of understanding and optimizing web usage. ... Web analytics provides information about the number of visitors to a website and the number of page views.</li>
                                                <li><b>Keyword research</b> is a critical component for search engine optimization because when used correctly it provides a road map for both the design and execution of building websites and developing content. Keywords are usually broken up and grouped based on the number of words within the query phrases.</li>
                                                <li><b>Content marketing</b> is a strategic marketing approach focused on creating and distributing valuable, relevant, and consistent content to attract and retain a clearly defined audience — and, ultimately, to drive profitable customer action.</li>
                                                <li><b>Competitor Analysis</b> - Obtaining information about your competitors. Brand awareness - the % of your target market that are aware of your competitors. Evaluating their strategies. Determine their strengths and weaknesses relative to your brand's.</li>
                                                <li><b>Website optimization</b> is important because it helps your website visitors be more successful with their visits to your website. ... When you optimize your website you are making it easier for your site visitors to accomplish those tasks.</li>
                                                <li><b>Performance Monitoring</b> - A system performance monitor (SPM) is a type of application that identifies, collects, monitors and reports on the overall operational health of a computer system. It is a performance monitoring tool that enables end users, administrators and organizations to gauge and evaluate the performance of a given system.</li>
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
