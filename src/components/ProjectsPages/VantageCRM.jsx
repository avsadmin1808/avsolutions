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
				<title>Best CRM Application | Vantage CRM Software in Kolkata, India | AV Solutions</title>
				<meta name="description" content="Discover Vantage CRM by AV Solutions – the best CRM application in Kolkata, India. Manage leads, sales, customer support, and business relationships with our powerful CRM software." />
				<link rel="canonical" href="https://www.avsolutions.in/vantage-crm/best-CRM-application"></link>
				<meta property="og:title" content="Best CRM Application | Vantage CRM Software in Kolkata, India | AV Solutions" />
				<meta property="og:description" content="Discover Vantage CRM by AV Solutions – the best CRM application in Kolkata, India. Manage leads, sales, customer support, and business relationships with our powerful CRM software." />
				{/* <meta property="og:image" content="https://www.avsolutions.in/assets/images/og-home-banner.jpg" /> */}
				<meta property="og:url" content="https://www.avsolutions.in/vantage-crm/best-CRM-application" />
				<meta property="og:type" content="website" />
				{/* <meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="AV Solutions – Digital Services Agency (Web, SEO, Apps & More)" />
				<meta name="twitter:description" content="Get tailored web development, SEO, app solutions & automation from AV Solutions. Empowering businesses across Kolkata and India." />
				<meta name="twitter:image" content="https://www.avsolutions.in/assets/images/twitter-home-banner.jpg" /> */}
			</Helmet>
			<Header />
			<PageTitle
				title="VANTAGE CRM"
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
										<p className="">VANTAGE CRM is a SaaS-based application designed to empower businesses by tracking, analyzing, and optimizing promotions and marketing strategies. It provides real-time business insights to monitor the performance of campaigns, customer interactions, and sales conversions. With intelligent data analytics, customizable dashboards, and automated reporting, VANTAGE CRM helps businesses make data-driven decisions, improve customer engagement, and maximize ROI from marketing efforts.<br></br><br></br></p>
										<h4>Features: SaaS based application to track and give Business Insights for promotions and building marketing strategies</h4>
										<ul className="list-style-two mb-0">
											<li><i className="fa fa-check-circle"></i> <b>Campaign Tracking:</b> Monitor the performance of all marketing campaigns in real-time.</li>
											<li><i className="fa fa-check-circle"></i> <b>Customer Data Management</b> Store, organize, and access detailed customer profiles and interaction history.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Lead Management</b> Capture, nurture, and track leads through the sales pipeline.</li>
											<li><i className="fa fa-check-circle"></i> <b>Marketing Insights & Analytics</b> Generate detailed reports on campaign performance, customer behavior, and ROI.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Automated Follow-Ups</b> Schedule and send automated emails, SMS, and notifications to leads and customers.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Customizable Dashboards</b> Visualize key metrics and data with personalized reports and charts.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Multi-Channel Integration</b> Connect and manage promotions across email, social media, and SMS platforms.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Task Management</b> Assign and track tasks for the sales and marketing team.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Sales Funnel Tracking</b> Get a clear view of the sales journey from inquiry to conversion.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Role-Based Access Control</b> Set different permission levels for users based on their roles.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Real-Time Notifications</b> Get instant alerts on new inquiries, follow-ups, and customer responses.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Data Security & Backup</b> Secure sensitive business information with regular data backups.
											</li>
										</ul>
										<br></br><br></br>
										<b>VANTAGE CRM helps businesses stay organized, improve productivity, and drive marketing success!</b>
										<br></br><br></br>
										<h4>Advantages: SaaS based application to track and give business insights for promotions and marketing strategies</h4>
										<ul className="list-style-two mb-0">
											<li><i className="fa fa-check-circle"></i> <b>Centralized Data Management:</b> Store all customer information, leads, and campaign data in one place.</li>
											<li><i className="fa fa-check-circle"></i> <b>Real-Time Business Insights</b> Access instant reports and analytics to measure the effectiveness of marketing strategies.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Improved Lead Conversion</b> Track leads efficiently and ensure timely follow-ups to boost conversion rates.</li>
											<li><i className="fa fa-check-circle"></i> <b>Automation of Tasks</b> Automate repetitive tasks like follow-up emails, reminders, and report generation.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Cost-Effective Solution</b> No need for expensive hardware or software installation – fully cloud-based.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Enhanced Customer Engagement</b> Personalized communication with customers through automated messages and alerts.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Multi-Channel Promotion Tracking</b> Manage and monitor promotions across multiple platforms like email, SMS, and social media.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>User-Friendly Interface</b> Easy-to-use dashboards and intuitive design for seamless user experience.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Data-Driven Decision Making</b> Gain actionable insights to refine marketing strategies and improve ROI.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Scalable & Customizable</b> Suitable for businesses of all sizes with the flexibility to customize features.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Security & Backup</b> Secure cloud-based storage with regular data backups to prevent data loss.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Improved Team Collaboration</b> Assign tasks, set reminders, and monitor progress across sales and marketing teams.
											</li>
										</ul>
										<br></br><br></br>
										<b>VANTAGE CRM empowers businesses to optimize marketing efforts, improve customer relationships, and drive growth!</b>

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
