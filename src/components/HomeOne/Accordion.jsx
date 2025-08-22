import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AccordionImage1 from '../../assets/images/shape/hz-accordion-shape.png';
// import ServiceImage1 from '../../assets/images/service/website-designing-home.jpg';
// import ServiceImage2 from '../../assets/images/service/web-applications-home.jpg';
// import ServiceImage3 from '../../assets/images/service/ecommerce-application-home.jpg';
// import ServiceImage4 from '../../assets/images/service/seo-smo-home.jpg';

const AccordionItem = ({ title, number, content, imageSrc, delay, isActive, onClick }) => (
  <div
    className={`hzAccordion__item ${isActive ? 'active' : ''}`}
    style={{ animationDelay: delay }}
    onClick={onClick}
  >
    <div className="head">
      <h3 className="head-title">
        <span className="title">{title}</span>
        <span className="number">{number}</span>
      </h3>
    </div>
    {isActive && (
      <div className="content">
        <div className="wrp">
          <div className="content-wrp">
            <p className="text">{content}</p>
            <Link className="arry-btn" to="#0">
              <i className="fa-thin fa-arrow-up-right" />
            </Link>
          </div>
          <div className="shape">
            <img src={AccordionImage1} alt="shape" />
          </div>
          <div className="image">
            {/* <img src={ServiceImage1} alt="image" /> */}
            <img src={imageSrc} alt={title} />
          </div>
        </div>
      </div>
    )}
  </div>
);

const HorizontalAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const accordionData = [
    {
      title: 'Website Designing & Development',
      number: '01',
      content: 'As one of the top web development company in India, we build SEO friendly, mobile responsive websites precisely tailored to your requirement. We provide all round services in designing, developing and maintaining an effective web presence for your business. You can select the most appropriate website development services that are applicable to your needs from the ones offered. In case you are not sure how to make the right choice, get in touch with us and we can help you understand technical aspects for the scope of work and also provide a relevant cost estimate.',
      delay: '0ms',
      imageSrc: 'https://www.avsolutions.in/assets/images/service/website-designing-home.jpg'
    },
    {
      title: 'Customized Web / MIS Applications for SMEs',
      number: '02',
      content: 'MIS Solutions can guide you to choose and implement the right technology for your business. MIS solutions integrate business processes and improve productivity and efficiency within enterprises. Customized MIS solutions may include HR & Payroll Management, Customer Relationship Management, Sales Tracking System, Operations Management, Accounting Management, Asset Management, Projects Management and Admin portal etc.',
      delay: '200ms',
      imageSrc: 'https://www.avsolutions.in/assets/images/service/web-applications-home.jpg',
    },
    {
      title: 'Saas based E-Commerce Solutions ',
      number: '03',
      content: 'E-commerce does not necessarily mean conducting commerce through the Internet, but also includes other forms of electronic communication. Technologies like Electronic Data Interchange (EDI) and Electronic Funds Transfer (EFT) predate the advent of e-commerce using the Internet and put the foundations for the growth of e-commerce we see today. The point here is that these older and high-powered technologies have been used to connect one business house to one another business.',
      delay: '400ms',
      imageSrc: 'https://www.avsolutions.in/assets/images/service/ecommerce-application-home.jpg',
    },
    {
      title: 'SEO & Social Media Marketing',
      number: '04',
      content: 'Search Engine Optimization (SEO) as the name suggests is getting a good ranking when searched for in reputed search engines like Google, Yahoo & Bing. Everyone wants their websites ranked higher on the search engine result page whenever someone searches for their product or service. The earlier & more frequently a website appears in the search results list; the visibility of the website increases thus resulting in more number of hits by the visitors. More the number of hits, the prospect of the hits turning into revenue become high.',
      delay: '600ms',
      imageSrc: 'https://www.avsolutions.in/assets/images/service/seo-smo-home.jpg',
    },
  ];

  return (
    <section className="hzAccordion-area pt-130 pb-130">
      <div className="container">
        <div className="section-header mb-60">
          <h2 className="wow splt-txt text-white" data-splitting>
            Our Services
          </h2>
        </div>
        <div className="hzAccordion__wrp">
          {accordionData.map((item, index) => (
            <AccordionItem
              key={index}
              title={item.title}
              number={item.number}
              content={item.content}
              imageSrc={item.imageSrc}
              delay={item.delay}
              isActive={activeIndex === index}
              onClick={() => setActiveIndex(activeIndex === index ? 0 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HorizontalAccordion;
