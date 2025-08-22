import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Clients(className) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://webapi.avsolutions.in/api/Project/ListOfClients'); // Replace with your API endpoint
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
            <section className={`blog-area pt-50 pb-50 ${className || ''}`}>
                <div className="container-lg">
                    <div className="row g-5">
                        {data.map((item, index) => (
                            <div key={index} className="col-lg-3 wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="blog__item">
                                    <div className="blog__image">
                                        <img src={item.url} alt={item.name} />
                                            <img src={item.url} alt={item.name} />
                                    </div>
                                    <div className="blog__content">
                                        <h4 className='text-center'>{item.name}</h4>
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

export default Clients;
