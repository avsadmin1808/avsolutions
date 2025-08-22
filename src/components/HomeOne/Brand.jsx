import React from 'react';
import { Link } from 'react-router-dom';
import BrandImage1 from '../../assets/images/portfolio/smart-manager-home.webp';
import BrandImage2 from '../../assets/images/portfolio/school-manager-home.webp';
import BrandImage3 from '../../assets/images/portfolio/swiftbuy-home.webp';
import BrandImage4 from '../../assets/images/portfolio/vantage-crm-home.webp';
import BrandImage5 from '../../assets/images/portfolio/hr-manager-home.webp';
import BrandImage6 from '../../assets/images/portfolio/delenate-home.webp';

function BrandSection({ className }) {
    return (
        <div className={`brand-area ${className || ''}`}>
            <div className="row g-0">
                <div className="col-6 col-lg-2">
                    <div className="brand__item">
                        <Link to="/smart-manager/erp-for-sme"><img src={BrandImage1} alt="Smart Manager"/></Link>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className="brand__item">
                        <Link to="/school-manager/fully-integrated-ERP-school-software"><img src={BrandImage2} alt="School Manager"/></Link>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className="brand__item">
                        <Link to="/swiftbuy/simple-ecommerce-platform-provider-kolkata"><img src={BrandImage3} alt="SwiftBuy - SaaS based E-Commerce Application"/></Link>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className="brand__item">
                        <Link to="/vantage-crm/best-CRM-application"><img src={BrandImage4} alt="Vantage CRM"/></Link>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className="brand__item">
                        <Link to="/hr-manager/best-online-human-resource-management-software"><img src={BrandImage5} alt="HR Manager"/></Link>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className="brand__item">
                        <Link to="/delenate/free-task-management-software"><img src={BrandImage6} alt="Delenate"/></Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BrandSection;
