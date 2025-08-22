import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
import Blog from './BlogHome.jsx';
//import Marquee from '../HomeThree/Marquee2.jsx';

function NewsPages() {

    return (
        <>
            <Header />
            <PageTitle
                title="Blogs"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '', title: 'Blog' },
                ]}
            />
            <Blog />
            {/* <Marquee /> */}
            <Footer />
            <BackToTop />
        </>
    );
}

export default NewsPages;
