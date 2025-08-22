import React from 'react';
import useToggle from '../../Hooks/useToggle.js';
import BackToTop from '../BackToTop.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Banner from './Banner.jsx';
import Feature from './Feature.jsx';
import Consult from './consult.jsx';
import Accordion from './Accordion.jsx';
import Professional from './Professional.jsx';
import ChooseUs from './ChooseUs.jsx';
import Video from './Video.jsx';
import About from './About.jsx';
import Team from './Team.jsx';
import Faqs from './Faqs.jsx';
import Brand from './Brand.jsx';
import Contact from './Contact.jsx';
import Blog from './Blog.jsx';
import { Helmet } from 'react-helmet-async';

function HomeOne() {
    const [drawer, drawerAction] = useToggle(false);

    return (
        <>
            <Helmet>
                <title>AV Solutions – Website Design, SEO, Mobile Apps & Automation Services</title>
                <meta name="description" content="AV Solutions: Expert web design, mobile app development, SEO, digital marketing & automation services for businesses in Kolkata and India. Grow your brand online." />
                <link rel="canonical" href="https://www.avsolutions.in/"></link>
                <meta property="og:title" content="AV Solutions – Comprehensive IT & Digital Services" />
                <meta property="og:description" content="From website design and mobile apps to SEO, marketing & automation—AV Solutions delivers digital growth solutions for businesses in Kolkata and beyond." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>

            <Header action={drawerAction.toggle} />
            <Banner />
            <Feature />
            <Consult />
            <Accordion />
            {/* <Professional /> */}
            <ChooseUs />
            {/* <Video /> */}
            <About />
            {/* <Team /> */}
            <Faqs />
            <Brand />
            {/* <Contact /> */}
            <Blog />
            <Footer />
            <BackToTop />
        </>
    );
}

export default HomeOne;