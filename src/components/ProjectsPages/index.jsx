import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
import Projects from './Projects.jsx';
import { Helmet } from 'react-helmet-async';

function ProjectsPages() {

    return (
        <>
            <Helmet>
                <title>Our Portfolio | Web Design & Development Projects | AV Solutions Kolkata, India</title>
                <meta name="description" content="Explore AV Solutions portfolio of web design, mobile app development, eCommerce, SEO, and automation projects in Kolkata, India. Discover our client success stories and digital solutions." />
                <link rel="canonical" href="https://www.avsolutions.in/portfolio"></link>
                <meta property="og:title" content="Our Portfolio | Web Design & Development Projects | AV Solutions Kolkata, India" />
                <meta property="og:description" content="Explore AV Solutions portfolio of web design, mobile app development, eCommerce, SEO, and automation projects in Kolkata, India. Discover our client success stories and digital solutions." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/portfolio" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                        <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                        <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                        <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>

            <Header />
            <PageTitle
                title="Customizable / SaaS based Products"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '', title: 'Portfolio' },
                ]}
            />
            <Projects />
            <Footer />
            <BackToTop />
        </>
    );
}

export default ProjectsPages;
