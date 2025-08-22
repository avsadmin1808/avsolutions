import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Blogs(className) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://webapi.avsolutions.in/api/Project/ListOfBlogs'); // Replace with your API endpoint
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
            <section className={`blog-area pt-130 pb-130 ${className || ''}`}>
                <div className="container-lg">
                    <div className="row g-5">
                        {data.map((item, index) => (
                            <div key={index} className="col-lg-4 wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="blog__item">
                                    <div className="blog__image">
                                        <Link to={`/post/${item.blogId}-${item.urlText}`}>{item.blogTitle}
                                            <img src={item.bannerImg} alt={item.blogTitle} />
                                            <img src={item.bannerImg} alt={item.blogTitle} />
                                        </Link>
                                    </div>
                                    <div className="blog__content">
                                        <ul>
                                            {/* <li>{item.blogTitle}</li> */}
                                            <li className="date">{new Date(item.postDate).toLocaleDateString('en-GB')}</li>
                                        </ul>
                                        <h4><Link to={`/post/${item.blogId}-${item.urlText}`}>{item.blogTitle}</Link></h4>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Blogs;
