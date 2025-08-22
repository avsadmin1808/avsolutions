import { useState, useEffect, useRef } from "react";
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Clients(className) {
    const [data, setData] = useState([]);     // all fetched rows
    const [page, setPage] = useState(1);      // current page
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loaderRef = useRef(null);

    // Fetch data from backend
    const fetchData = async () => {
        if (loading || !hasMore) return;

        setLoading(true);

        try {
            const res = await axios.get(`https://localhost:7267/api/Project/ListOfClientsWithPagination?pageNumber=${page}&pageSize=20`);
            const newData = await res.data;

            setData((prev) => [...prev, ...newData]);
            setHasMore(newData.length === 20); // assume API returns <20 when no more data
            setPage((prev) => prev + 1);
        } catch (err) {
            console.error("Error fetching data:", err);
        } finally {
            setLoading(false);
        }
    };

    // Intersection Observer for infinite scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !loading) {
                    fetchData();
                }
            },
            { threshold: 1 }
        );

        if (loaderRef.current) observer.observe(loaderRef.current);

        return () => {
            if (loaderRef.current) observer.unobserve(loaderRef.current);
        };
    }, [loaderRef, hasMore, loading]);

    if (loading) {
        //console.log(data);
        //return <div>Loading...</div>;
        return (
            <div className="loader-container">
                <i className="fas fa-circle-notch fa-spin loader-icon"></i>
            </div>
        );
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
                                    {/* <div className="blog__content">
                                        <h4 className='text-center'>{item.name}</h4>
                                    </div> */}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Loader */}
                    {loading && (
                        <div className="flex justify-center items-center py-6">
                            <i className="fas fa-circle-notch fa-spin text-2xl text-blue-600"></i>
                        </div>
                    )}

                    {/* Invisible trigger element for observer */}
                    <div ref={loaderRef} className="h-10"></div>

                    {!hasMore && (
                        <p className="text-center text-gray-500 mt-4">No more data</p>
                    )}
                </div>
            </section>
        </div>
    );
}
