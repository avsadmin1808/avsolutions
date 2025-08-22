import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
//import Clients from './ClientsPage.jsx';
import Clients from './InfiniteScrollClientsPage.jsx';
//import Marquee from '../HomeThree/Marquee2.jsx';

function ClientsPage() {
    return (
        <>
            <Header />
            <PageTitle
                title="Clients at AV Solutions"
                breadcrumb={[
                    { link: '/', title: 'Home' },
                    { link: '/clients/custom-web-applications-company-kolkata', title: 'Clients' },
                ]}
            />
            <Clients />
            {/* <Marquee /> */}
            <Footer />
            <BackToTop />
        </>
    );
}

export default ClientsPage;
