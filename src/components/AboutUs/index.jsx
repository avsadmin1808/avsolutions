import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from '../HomeTwo/AboutPageTitle.jsx';
import About from '../HomeTwo/About.jsx';
import ProjectSlider from '../HomeTwo/ProjectSlider.jsx';
import Service from '../HomeTwo/Service.jsx';
// import Pricing from '../HomeTwo/Pricing.jsx';
import Marquee from '../HomeTwo/Marquee2.jsx';
import { Helmet } from 'react-helmet-async';

function AboutUs() {

    return (
        <>
            <Helmet>
                <title>Affordable Website Design Company in Kolkata | AV Solutions</title>
                <meta name="description" content="Looking for an affordable website design company in Kolkata? AV Solutions offers custom, responsive, and SEO-friendly websites to help your business grow online." />
                <link rel="canonical" href="https://www.avsolutions.in/about-av-solutions"></link>
                <meta property="og:title" content="Affordable Website Design Company in Kolkata | AV Solutions" />
                <meta property="og:description" content="Looking for an affordable website design company in Kolkata? AV Solutions offers custom, responsive, and SEO-friendly websites to help your business grow online." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/about-av-solutions" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                            <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                            <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                            <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>

            <Header />
            <PageTitle
                title="About Us"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/about-us', title: 'About Us' },
                ]}
            />
            <About />
            <ProjectSlider />
            <Service />
            {/* <Pricing className="pb-0" /> */}
            <Marquee />
            <Footer />
            <BackToTop />
        </>
    );
}

export default AboutUs;
