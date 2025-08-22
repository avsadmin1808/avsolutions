import React, { useState } from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeThree/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import Marquee from '../HomeTwo/Marquee2.jsx';
import PageTitle from '../PageTitle.jsx';
function Faq({ className }) {
    // Manage the state to track which accordion is open
    const [activeIndex, setActiveIndex] = useState(null);

    // Toggle function for accordion items
    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    // Accordion data
    const faqs = [
        {
            question: "What services do you offer?",
            answer: "We provide a full suite of digital solutions including website design, web development, social media promotion, and custom SaaS (Software as a Service) product development. Simply reach out to us via our contact form or email. We'll schedule a free consultation to understand your needs and recommend the best solutions."
        },
        {
            question: "Do you offer free consultations or project quotes?",
            answer: "Yes, we offer a no-obligation consultation and provide a customized project quote based on your specific requirements. Our team has over 17 years of combined experience in IT services, successfully delivering projects for businesses of all sizes."
        },
        {
            question: "Can you work with clients from different countries or time zones?",
            answer: "Absolutely! We work with clients globally and can accommodate meetings across various time zones."
        },
        {
            question: "How much does a new website cost?",
            answer: "Pricing depends on your project's size and complexity. We offer flexible packages and custom quotes to match your budget and goals."
        },
    ];

    return (
        <>
        <Header />
        <PageTitle
            title="FAQ"
            breadcrumb={[
                { link: '/', title: 'Home' },
                { link: '/faq', title: 'FAQ' },
            ]}
        />
        <section className={`faq-one-area pt-130 pb-0 ${className || ''}`}>
            <div className="container-lg">
                <div className="faq-one__wrp">
                    <div className="row justify-content-between">
                        <div className="col-lg-6">
                            <div className="faq-one__accordion">
                                <div className="section-header mb-30">
                                    <h3>Knowledge about business</h3>
                                </div>
                                <div className="accordion" id="accordionExample">
                                    {faqs.map((faq, index) => (
                                    <li key={index} className={`accordion-item ${activeIndex === index ? 'active-block' : ''}`} >
                                        <div className={`accordion-header ${activeIndex === index ? 'active' : ''}`} onClick={() => toggleAccordion(index)} >
                                            {faq.question}
                                        </div>
                                        <div className={`accordion-collapse ${activeIndex === index ? 'show' : ''}`}>
                                            <div className="content">
                                                <div className="text">{faq.answer}</div>
                                            </div>
                                        </div>
                                    </li>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="faq-one__accordion">
                                <div className="section-header mb-30">
                                    <h3>Knowledge about invesment</h3>
                                </div>
                                <div className="accordion" id="accordionExample2">
                                    {faqs.map((faq, index) => (
                                    <li key={index} className={`accordion-item ${activeIndex === index ? 'active-block' : ''}`} >
                                        <div className={`accordion-header ${activeIndex === index ? 'active' : ''}`} onClick={() => toggleAccordion(index)} >
                                            {faq.question}
                                        </div>
                                        <div className={`accordion-collapse ${activeIndex === index ? 'show' : ''}`}>
                                            <div className="content">
                                                <div className="text">{faq.answer}</div>
                                            </div>
                                        </div>
                                    </li>
                                    ))}
                                </div>
                            </div>
                        </div>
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

export default Faq;
