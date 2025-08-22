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
                title="SWIFTBUY"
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
										<h3 className="mb-4 mt-5">Know About This SaaS based E-Commerce Platform</h3>
										<p className="">An easily customizable SaaS based e-commerce platform which helps business owners to run their online store without any botheration of paying expensive fees to set up and maintainence charges.</p>
										<h4>FEATURES</h4>
										<p className="mb-5">The trend of shopping online has been on a constant increase and will continue to grow in the foreseeable future. But, how will your online store stand apart from your competitors? What will make your visitors turn into customers? An impressive design, easy navigation and search, security of customers data and financial information are some of the key factors for the success of an eCommerce store.</p>
										<ul className="list-style-two mb-0">
											<li><i className="fa fa-check-circle"></i> <b>Choose you own layout</b> Choose from a variety of UIs available to build your shopping site.</li>
											<li><i className="fa fa-check-circle"></i> <b>Build your own Cart</b> Categorize your products according to your needs and display on the page
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Choose your own filters</b> Give the flexibility to your users to use filters while selecting their products.</li>
											<li><i className="fa fa-check-circle"></i> <b>Ready to use Razorpay Payment Gateway</b> The shopping platform is integrated with Razorpay payment gateway. Start selling immediately after adding your products online.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Admin Module</b> Check the critical insights of the business by using our BI tool.
											</li>
											<li><i className="fa fa-check-circle"></i> <b>Post Blogs</b> Add SEO friendly keywords in your blog posts and enhance your website for the search engines.
											</li>
										</ul>
									</div>

									<div className="feature-list mt-4">
										<h4>ADD-ONS</h4>
										<ul className="list-point padding-top-15 wow fadeInUp">
											<li>Easy to use interface</li>
											<li>Create sub categories within main category to display products in the most appropriate section</li>
											<li>Categorize products with size / without size</li>
											<li>Deactivate products which become obsolete/ get out of stock</li>
											<li>Allow registered users to store their preferred products in the "Wishlist", so they do not have to look for them again</li>
											<li>Upload monthly newsletter / product guide / company policy helping your buyers understand the guidelines</li>
											<li>Get customized URL on signing up</li>
											<li>Create sub categories up to 3 levels within the main category</li>
											<li>Add products in respective sub categories</li>
											<li>Add brand with each product detail so that visitors can buy products of brands of their choice</li>
											<li>Maintain inventory of stocks</li>
											<li>Customize "Welcome Note / Message", and send out promotional offers whenever required</li>
											<li>Customized designs on demand</li>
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
