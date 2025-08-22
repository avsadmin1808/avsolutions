//import React from 'react';
import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function NewsSection({ className }) {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://webapi.avsolutions.in/api/Project/BlogsForHomePage'); // Replace with your API endpoint
                setData(response.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        //console.log(data);
        //return <div>Loading...</div>;
        return (
            <div className="loader-container">
                <i className="fas fa-circle-notch fa-spin loader-icon"></i>
            </div>
        );
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (!data) {
        return <div>No data to display</div>;
    }

    return (
        <div>
            {/* Display your data here, example: */}
            {/* {Array.isArray(data) ? (
            <ul>
              {data.map((item, index) => (
                <li key={index}>
                  Access properties of each item
                  {JSON.stringify(item)}
                </li>
              ))}
            </ul>
          ) : (
            <pre>{JSON.stringify(data, null, 2)}</pre>
          )} */}

            <section id="news" className={`blog-area pt-130 pb-130 ${className || ''}`}>
                <div className="container">
                    <div className="section-header text-center mb-50">
                        <h2 className="wow splt-txt" data-splitting>Check our latest Blog Posts</h2>
                    </div>
                    <div className="row g-5">
                        {data.map((item, index) => (
                            <div className="col-lg-3 col-md-4 wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms" key={index}>
                                <div className="blog__item">
                                    <div className="blog__image">
                                        <img src={item.bannerImg} alt={item.blogTitle} />
                                        <img src={item.bannerImg} alt={item.blogTitle} />
                                    </div>
                                    <div className="blog__content">
                                        <ul>
                                            <li>{item.categoryName}</li>
                                            <li className="date">{item.postDateString}</li>
                                        </ul>
                                        {/* <h4><Link to={`/${item.urlText}`}>{item.blogTitle}</Link></h4> */}
                                        <h4><Link to={`/post/${item.blogId}-${item.urlText}`}>{item.blogTitle}</Link></h4>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >
        </div>
    );
}

export default NewsSection;
