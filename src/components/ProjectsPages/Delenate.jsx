import React from 'react';
import BackToTop from '../BackToTop.jsx';
import Header from '../HomeOne/Header.jsx';
import Footer from '../HomeOne/Footer.jsx';
import PageTitle from './PageTitle.jsx';

//import projectdetails from '../../assets/images/portfolio/delenate-316x576.jpg';

function ProjectsDetails() {
    return (
        <>
            <Header />
            <PageTitle
                title="DELENATE"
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
										<h3 className="mb-4 mt-5">Know About Delenate - Comprehensive Task Management Software</h3>
										<p className="">Delenate offers to manage tasks assigned to yourself & your colleagues in an organization. Each employee / user becomes accountable and responsible to finish the jobs assigned to him by his peers / boss within the stipulated date. The user benefits by completing his task with the target date by getting bonus points which in turn increases his chance for a better appraisal.</p>
										<h4>THE BASIC STEPS:</h4>
										<ul className="list-style-two mb-0">
											<li><i className="fa fa-check-circle"></i> <b>Delegate & Coordinate:</b> Tasks are regularly assigned by the boss / colleague to his subordinates / peers. Delenate helps to maintain a detailed record of all the jobs assigned within the group.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Accountability:</b> Tasks are regularly assigned by the boss / colleague to his subordinates / peers. Delenate helps to maintain a detailed record of all the jobs assigned within the group. The assignee becomes accountable to execute the job within the target date. This affects his yearly appraisal.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Maintain:</b> Delenate helps in maintaining professional relations, managing personnel & finances along with quality assurance. Timely execution of goals enable accurate performance based appraisal.
											</li>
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
