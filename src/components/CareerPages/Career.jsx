import React from "react";
import { Link } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import Marquee from '../HomeThree/Marquee2.jsx';
import PageTitle from './PageTitle.jsx';
import ContactImage1 from '../../assets/images/contact/map.png';
import ContactImage2 from '../../assets/images/contact/map-location.png';
import { Helmet } from 'react-helmet-async';

function Career() {

    return (
        <>

        <Helmet>
                        <title>Careers at AV Solutions | Web Development Jobs in Kolkata</title>
                        <meta name="description" content="Explore exciting career opportunities at AV Solutions, a leading web development company in Kolkata. Join our team of designers, developers & digital experts." />
                        <link rel="canonical" href="https://www.avsolutions.in/overview/career-avsolutions-web-development-company-kolkata"></link>
                        <meta property="og:title" content="Careers at AV Solutions | Web Development Jobs in Kolkata" />
                        <meta property="og:description" content="Explore exciting career opportunities at AV Solutions, a leading web development company in Kolkata. Join our team of designers, developers & digital experts." />
                        {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                        <meta property="og:url" content="https://www.avsolutions.in/overview/career-avsolutions-web-development-company-kolkata" />
                        <meta property="og:type" content="website" />
                        {/* <meta name="twitter:card" content="summary_large_image" />
                                    <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                                    <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                                    <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
                    </Helmet>

            <Header />
            <PageTitle
                title="Career at AV Solutions"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/overview/career-avsolutions-web-development-company-kolkata', title: 'Career' },
                ]}
            />
             <section className="contact-two-area pt-130 pb-130 bg-sub">
                <div className="container-lg">
                    <div className="row g-4 g-xl-0 align-items-center">
                        <div className="col-xl-12 order-2 order-xl-1 text-center">
                            <h1>This page is under construction</h1>
                        </div>
                    </div>
                </div>
            </section>
            <Marquee />
            <Footer />
            <BackToTop />
        </>
    );
}

export default Career;
