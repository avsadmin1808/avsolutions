import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
import Team from './Team.jsx';
import { Helmet } from 'react-helmet-async';

function TeamPages() {

    return (
        <>
            <Helmet>
                <title>Meet Our Team | AV Solutions – Web Design & Development Experts in Kolkata</title>
                <meta name="description" content="Discover the expert team behind AV Solutions, Kolkata. Our web designers, developers, SEO specialists & digital marketers create solutions that drive growth." />
                <link rel="canonical" href="https://www.avsolutions.in/"></link>
                <meta property="og:title" content="Meet Our Team | AV Solutions – Web Design & Development Experts in Kolkata" />
                <meta property="og:description" content="Discover the expert team behind AV Solutions, Kolkata. Our web designers, developers, SEO specialists & digital marketers create solutions that drive growth." />
                {/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
                <meta property="og:url" content="https://www.avsolutions.in/" />
                <meta property="og:type" content="website" />
                {/* <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
                <meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
                <meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
            </Helmet>
            <Header />
            <PageTitle
                title="Team Grid"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/team', title: 'Team at AV Solutions' },
                ]}
            />
            <Team />
            <Footer />
            <BackToTop />
        </>
    );
}

export default TeamPages;
