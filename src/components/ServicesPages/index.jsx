import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx'
import Services from './Services.jsx';
import Marquee from '../HomeTwo/Marquee2.jsx';
import { Helmet } from 'react-helmet-async';

function ServicesPages() {

    return (
        <>
        <Helmet>
                        <title>Our Services | Web Design, SEO, Mobile Apps & Automation - AV Solutions Kolkata</title>
                        <meta name="description" content="Explore AV Solutions’ services in Kolkata – website design, development, SEO, digital marketing, mobile apps, and automation solutions to grow your business online." />
                        <link rel="canonical" href="https://www.avsolutions.in/services"></link>
                        <meta property="og:title" content="Our Services | Web Design, SEO, Mobile Apps & Automation - AV Solutions Kolkata" />
                        <meta property="og:description" content="Explore AV Solutions’ services in Kolkata – website design, development, SEO, digital marketing, mobile apps, and automation solutions to grow your business online." />
                        {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                        <meta property="og:url" content="https://www.avsolutions.in/services" />
                        <meta property="og:type" content="website" />
                        {/* <meta name="twitter:card" content="summary_large_image" />
                        <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                        <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                        <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
                    </Helmet>
            <Header />
            <PageTitle
                title="Services"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/services', title: 'Services' },
                ]}
            />
            <Services />
            <Marquee />
            <Footer />
            <BackToTop />
        </>
    );
}

export default ServicesPages;
