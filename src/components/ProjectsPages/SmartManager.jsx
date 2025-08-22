import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';
import { Helmet } from 'react-helmet-async';

//import projectdetails from '../../assets/images/resource/project-details.jpg';

function ProjectsDetails() {
	return (
		<>
			<Helmet>
				<title>ERP for SMEs | Smart Manager ERP Software in Kolkata, India | AV Solutions</title>
				<meta name="description" content="AV Solutions offers Smart Manager ERP software for SMEs in Kolkata, India. Streamline operations, manage accounts, inventory, HR & more with our tailored ERP solutions for small & medium businesses." />
				<link rel="canonical" href="https://www.avsolutions.in/smart-manager/erp-for-sme"></link>
				<meta property="og:title" content="ERP for SMEs | Smart Manager ERP Software in Kolkata, India | AV Solutions" />
				<meta property="og:description" content="AV Solutions offers Smart Manager ERP software for SMEs in Kolkata, India. Streamline operations, manage accounts, inventory, HR & more with our tailored ERP solutions for small & medium businesses." />
				{/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
				<meta property="og:url" content="https://www.avsolutions.in/smart-manager/erp-for-sme" />
				<meta property="og:type" content="website" />
				{/* <meta name="twitter:card" content="summary_large_image" />
								<meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
								<meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
								<meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
			</Helmet>
			<Header />
			<PageTitle
				title="SMART MANAGER"
				breadcrumb={[
					{ link: '/', title: 'Home' },
					{ link: '/portfolio', title: 'SaaS Products of AV Solutions' },
				]}
			/>
			<section className="project-details pt-120 pb-120">
				<div className="container-lg">
					<div className="project-two__wrp">
						{/* <div className="row">
							<div className="col-xl-12">
								<div className="project-details__top">
									<div className="project-details__img"> <img src={projectdetails}
											alt="Image"/> </div>
								</div>
							</div>
						</div> */}
						{/* <div className="row justify-content-center">
							<div className="col-xl-10">
								<div className="project-details__content-right">
									<div className="project-details__details-box pb-30">
										<div className="row">
											<div className="col-6 col-md-3">
												<p className="project-details__client">Date</p>
												<h4 className="project-details__name">10 January, 2025</h4>
											</div>
											<div className="col-6 col-md-3">
												<p className="project-details__client">Client</p>
												<h4 className="project-details__name">Kodesolution Ltd</h4>
											</div>
											<div className="col-6 col-md-3">
												<p className="project-details__client">Website</p>
												<h4 className="project-details__name">www.domain.com</h4>
											</div>
											<div className="col-6 col-md-3">
												<p className="project-details__client">Location</p>
												<h4 className="project-details__name">New York, USA</h4>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div> */}
						<div className="project-details__content">
							<div className="row">
								<div className="col-xl-12">
									<div className="project-details__content-left">
										<h3 className="mb-4 mt-5">Know More About This Web Application</h3>
										<p className="">SMART MANAGER is a fully customized ERP solution designed specifically for SMEs to streamline operations, enhance productivity, and drive business growth. Unlike generic ERP systems, SMART MANAGER adapts to your unique business processes, offering seamless integration, real-time data insights, and automation across departments. Whether it's inventory management, finance, HR, sales, or procurement, this tailored ERP ensures efficiency, accuracy, and scalability, empowering small and medium enterprises to make data-driven decisions and stay competitive in a dynamic market.<br></br><br></br></p>
										<h4>MODULES COVERED</h4>
										<ul className="list-style-two mb-0">
											<li><i className="fa fa-check-circle"></i> <b>Admin:</b> The ADMIN Module of SMART MANAGER provides complete control over user management, role-based access, security settings, and system configurations to ensure smooth ERP operations. Designed for SMEs, it allows administrators to define permissions, monitor activities, and customize workflows for enhanced security and efficiency. With centralized control and real-time oversight, businesses can effectively manage users, maintain compliance, and optimize system performance with ease.</li>
											<li><i className="fa fa-check-circle"></i> <b>Company:</b> The COMPANY DETAILS Module of SMART MANAGER serves as a centralized hub for storing and managing key business information, including company profile, registration details, tax information, and compliance records. This module ensures easy access to critical data, enhances security, and integrates seamlessly with other ERP modules for smooth business operations. With customizable settings, businesses can maintain accurate and up-to-date company records effortlessly.</li>
											<li><i className="fa fa-check-circle"></i> <b>Payroll:</b> The PAYROLL Module of SMART MANAGER simplifies and automates salary processing, tax calculations, compliance management, and employee benefits for SMEs. It ensures accurate payroll execution, handles PF, ESI, TDS deductions, and generates payslips with ease. With seamless integration across HR and finance, businesses can efficiently manage employee compensation, attendance, and statutory compliance, reducing manual efforts and ensuring timely payments.</li>
											<li><i className="fa fa-check-circle"></i> <b>Finance:</b> The FINANCE Module of SMART MANAGER provides SMEs with a comprehensive financial management system, enabling real-time tracking of income, expenses, invoices, and cash flow. It streamlines accounting processes, tax compliance, and financial reporting, ensuring accuracy and transparency. With automated bank reconciliations, GST calculations, and multi-currency support, businesses can make data-driven financial decisions and maintain a healthy bottom line effortlessly.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Accounts:</b> The ACCOUNTS Module of SMART MANAGER simplifies bookkeeping, ledger management, and financial reporting for SMEs. It ensures accurate tracking of transactions, automated reconciliations, and real-time insights into profits and expenses. With seamless GST compliance, invoice generation, and tax calculations, businesses can maintain error-free financial records and make informed decisions for sustainable growth.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Additional Features:</b> SEAMLESS INTEGRATION OF SMART MANAGER WITH 3rd PARTY ACCOUNTING SOFTWARES LIKE TALLY SMART MANAGER offers seamless integration with third-party accounting software like Tally, enabling SMEs to synchronize financial data, automate transactions, and ensure real-time accuracy across platforms. This integration eliminates manual data entry, reduces errors, and enhances financial reporting and compliance. With smooth data exchange between ERP and Tally, businesses can streamline accounting, taxation, and audits, ensuring efficient and hassle-free financial management.
											</li>
										</ul>
									</div>
									<div className="feature-list mt-4">
										<h4>BENEFITS</h4>
										<ul className="list-point padding-top-15 wow fadeInUp">
											<li>Fully customizable</li>
											<li>Safe & Secure</li>
											<li>Automatic Backup</li>
											<li>Access defined role wise to users</li>
											<li>Modules can be added / removed as per requirement</li>
											<li>Business Intelligence Reports help you to take critical decisions</li>
											<li>Sector wise company growth / performance available in a snapshot</li>
										</ul>
									</div>

									<div className="feature-list mt-4">
										<h4>BUSINESS REPORTS FOR EVERYONE</h4>
										<ul className="list-point padding-top-15 wow fadeInUp">
											<li>Analyse 14+ business reports and make strategic decisions</li>
											<li>Send rate list, quotations to your customers/clients</li>
											<li>Digitise your business operations & grow 2X</li>
											<li>Get ahead of the competition</li>
											<li>Enhance business presence with professionalism</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
						<div className="row">
							<div className="col-xl-12">
								<div className="project-details__pagination-box">
									<ul className="project-details__pagination list-unstyled clearfix">
										<li className="next">
											<div className="icon"> <a href="#" aria-label="Previous"><i
												className="far fa-arrow-left"></i></a> </div>
											<div className="content">Previous</div>
										</li>
										<li><a href="#"></a></li>
										<li><a href="#"></a></li>
										<li><a href="#"></a></li>
										<li><a href="#"></a></li>
										<li className="previous">
											<div className="content">Next</div>
											<div className="icon"> <a href="#" aria-label="Previous"><i
												className="far fa-arrow-right"></i></a> </div>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<Footer />
			<BackToTop />
		</>
	);
}

export default ProjectsDetails;
