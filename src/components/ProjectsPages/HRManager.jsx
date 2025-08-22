import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';

//import projectdetails from '../../assets/images/resource/project-details.jpg';

function ProjectsDetails() {
    return (
        <>
            <Header />
            <PageTitle
                title="HR MANAGER"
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
										<h3 className="mb-4 mt-5">Know About Our Online Payroll Web Application</h3>
										<p className="">HR Manager is a web application which is used for processing employee salary within an organization. It also manages leaves & tax implications on part of the employer and employees. It is a complete "Payroll Management System".</p>
										<p className="mb-5">This can be integrated with our in house accounting management system, so not only is the salary processed but it's reflection in the company's accounting system is also done simultaneously.</p>
										<h4>FEATURES</h4>
										<ul className="list-style-two mb-0">
											<li><i className="fa fa-check-circle"></i> <b>Employee Master:</b> Exhaustive Employee Master Data. Facility to import Employee Master from Excel.</li>
											<li><i className="fa fa-check-circle"></i> <b>Salary Components:</b> Unlimited Earning & Deduction components. Unlimited formula & conditions and unlimited slabs possible.</li>
											<li><i className="fa fa-check-circle"></i> <b>Attendance:</b> Attendance data can be imported through Excel. Attendance data can optionally include leave and Over Time details.</li>
											<li><i className="fa fa-check-circle"></i> <b>Standard Reports:</b> The standard reports available in HR Manager are Pay Slip, Pay Sheet, Mode Of Pay Statement (Cash, Cheque & A/c Transfer), PT Report, ESI Report, PF Report, PF Calculation Report, Pay Statement-Summary, TDS Report, TDS Report - Summary, IT Computation sheet, IT Computation Sheet Horz. Out of these reports Pay Slip can be sent through email from the package.</li>
											<li><i className="fa fa-check-circle"></i> <b>Statutory Reports:</b> The statutory reports available are IT (Form 16, Form 12BA & Form 24Q eTDS), ESI ( Form5, Form 6 & Form 7), PF (Form 3-A, Form 6-A, Form 10, Form 5 & Form 12-A), PT (monthly & annual returns)</li>
											<li><i className="fa fa-check-circle"></i> <b>Special Reports:</b> The special reports available in HR Manager are consolidated IT Computation sheet.</li>
											<li><i className="fa fa-check-circle"></i> <b>Query Builder:</b> A powerful utility using which user can generate reports by creating queries on Employee, Salary and YTD data. User can further define different criteria (filter, sort, group by & formula) using the available fields for the query created.</li>
											<li><i className="fa fa-check-circle"></i> <b>Income Tax:</b> The web application is delivered with the latest IT calculation rules. New investment/saving & Other Income components can be defined by user.</li>
											<li><i className="fa fa-check-circle"></i> <b>Salary Processing:</b> Salary can be processed Division, Branch, Location or Department wise. New employees, Resignations, LOP, Reverse LOP, Inactive employees, Arrears and Adjustments are taken care of during salary processing.</li>
											<li><i className="fa fa-check-circle"></i> <b>Settlement:</b> HR Manager handles Full and Final Settlement and can be done any time after resignation/retirement details entry. Based on the last day present, last salary paid, enhanceable leave & loan balance, notice period given etc., the final settlement is done.</li>
											<li><i className="fa fa-check-circle"></i> <b>Leave Module:</b> Leave and Leave types can be defined by the user. Leave data is available for formula creation.</li>
											<li><i className="fa fa-check-circle"></i> <b>User Access Control:</b> Administrator can define different user groups with different functional level access. Also for each function, different privileges can be given (Add, Edit, Delete).</li>
											<li><i className="fa fa-check-circle"></i> <b>Utilities:</b> Built-in Complete Back-up / Complete Restore, Compress Database, Check & Correct Database, Purge Data, User defined Document Designer, Update Version etc are some of the utility functions available in HR Manager.</li>
											<li><i className="fa fa-check-circle"></i> <b>Import / Export of Data:</b> Almost all the inputs to the system (Employee Master, Attendance, Salary details, IT entries etc) can be imported to HR Manager from Excel file. Similarly almost all the outputs are available in Excel, PDF etc forms.</li>
											<li><i className="fa fa-check-circle"></i> <b>Database Size and Speed:</b> HR Manager uses MS SQL Server at the back-end. This is a full fledged RDBMS package and is capable of handling large data without affecting speed.</li>
											<li><i className="fa fa-check-circle"></i> <b>Implementation & Support:</b> The implementation and customization normally takes one week - one month (depending on the time taken by the customer to provide the required data in the prescribed format in Excel). AV Solutions processes one month data and send the processed data (Pay Slip, Pay Sheet etc) for verification by customer. Once the data is found correct, the implementation is done. The company gives all necessary back-end support through email/phone afterwards.</li>
										</ul>
									</div>
								</div>
								<div className="feature-list mt-4">
										<h4>ADVANTAGES OF THE APPLICATION ARE:</h4>
										<ul className="list-point padding-top-15 wow fadeInUp">
											<li>It is a simple and effective solution with highly evolved methodology which addresses an organization's needs more relevant.</li>
											<li>The application provides a complete suite of solution to design / develop HR policies and improve effectiveness by organizational restructuring.</li>
											<li>Manages the entire information of the Employees from the time they joined. Simple to learn & operate by non-computer background users.</li>
										</ul>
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
