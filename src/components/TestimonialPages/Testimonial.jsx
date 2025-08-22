import React from 'react';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import Testimonial from '../HomeOne/Testimonial.jsx';
import Marquee from '../HomeTwo/Marquee2.jsx';
import BackToTop from '../BackToTop.jsx';
import PageTitle from './PageTitle.jsx';
import { Helmet } from 'react-helmet-async';

function TestimonialPage() {
    return (
        <>
            <Helmet>
                <title>Testimonials received from satisfied customers | AV Solutions | Web Development Company in Kolkata, India</title>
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
                title="Testimonial"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/testimonials/best-affordable-website-company-kolkata', title: 'Testimonial' },
                ]}
            />
            <Testimonial className="pb-0" />
            <Marquee />
            <Footer />
            <BackToTop />
        </>
    );
}
export default TestimonialPage;