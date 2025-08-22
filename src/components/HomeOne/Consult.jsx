//import React from 'react';
// import ProgressBar from '../../lib/ProgressBar';
// import ConsultImage1 from '../../assets/images/consult/experience-bar.png';
// import ConsultImage2 from '../../assets/images/consult/consult-image.jpg';
// import ConsultImage3 from '../../assets/images/icon/consult-icon.png';
import React, { useEffect, useRef } from "react";
//import './WorldMap.css';
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

const countryData = {
    US: { name: "United States", projects: 12, capacity: "850 MW", status: "Active Development" },
    GB: { name: "United Kingdom", projects: 12, capacity: "850 MW", status: "Active Development" },
    IE: { name: "Ireland", projects: 12, capacity: "850 MW", status: "Active Development" },
    DK: { name: "Denmark", projects: 12, capacity: "850 MW", status: "Active Development" },
    ZW: { name: "Zimbabwe", projects: 12, capacity: "850 MW", status: "Active Development" },
    MZ: { name: "Mozambique", projects: 12, capacity: "850 MW", status: "Active Development" },
    SD: { name: "Sudan", projects: 12, capacity: "850 MW", status: "Active Development" },
    // ET: { name: "Ethiopia", projects: 12, capacity: "850 MW", status: "Active Development" },
    KE: { name: "Kenya", projects: 8, capacity: "620 MW", status: "Operational" },
    IN: { name: "India", projects: 25, capacity: "2100 MW", status: "Multi-Phase Development" },
    // AE: { name: "UAE", projects: 10, capacity: "750 MW", status: "Operational" },
};

function Consult({ className }) {
    const chartRef = useRef(null);
    const popupRef = useRef(null);
    const rootRef = useRef(null);
    useEffect(() => {
        let isMounted = true;

        // ✅ Load worldLow.js script dynamically
        const script = document.createElement("script");
        script.src = "https://cdn.amcharts.com/lib/5/geodata/worldLow.js";
        script.async = true;
        script.onload = () => {
            if (!isMounted || !chartRef.current) return;

            if (rootRef.current) {
                rootRef.current.dispose();
            }

            const root = am5.Root.new(chartRef.current);
            rootRef.current = root;

            root.setThemes([am5themes_Animated.new(root)]);

            const chart = root.container.children.push(
                am5map.MapChart.new(root, {
                    panX: "rotateX",
                    panY: "rotateY",
                    projection: am5map.geoMercator(),
                })
            );

            const polygonSeries = chart.series.push(
                am5map.MapPolygonSeries.new(root, {
                    geoJSON: window.am5geodata_worldLow, // ✅ global provided by script
                    exclude: ["AQ"],
                })
            );

            polygonSeries.mapPolygons.template.setAll({
                tooltipText: "{name}",
                interactive: true,
            });

            // Highlight specific countries
            polygonSeries.mapPolygons.template.adapters.add("fill", function (fill, target) {
                const id = target.dataItem.dataContext.id;
                if (countryData[id]) {
                    return am5.color(0x008000);
                }
                return fill;
            });

            const popup = popupRef.current;

        //     polygonSeries.mapPolygons.template.events.on("pointerover", function (ev) {
        //         const id = ev.target.dataItem.dataContext.id;
        //         const country = countryData[id];
        //         if (country) {
        //             popup.innerHTML = `
        //     <h3>${country.name}</h3>
        //     <p><strong>Projects:</strong> ${country.projects}</p>
        //     <p><strong>Capacity:</strong> ${country.capacity}</p>
        //     <p><strong>Status:</strong> ${country.status}</p>
        //   `;
        //             popup.style.display = "block";
        //         }
        //     });

            polygonSeries.mapPolygons.template.events.on("pointermove", function (ev) {
                popup.style.left = `${ev.originalEvent.clientX + 10}px`;
                popup.style.top = `${ev.originalEvent.clientY + 10}px`;
            });

            polygonSeries.mapPolygons.template.events.on("pointerout", function () {
                popup.style.display = "none";
            });

            chart.appear(1000, 100);
        };

        document.body.appendChild(script);

        return () => {
            isMounted = false;
            if (rootRef.current) {
                rootRef.current.dispose();
                rootRef.current = null;
            }
            document.body.removeChild(script);
        };
    }, []);

    return (
        <section id="services" className={`consult-area ${className || ''}`}>
            <div className="row g-0">
                <div className="col-xl-6 order-2 order-xl-1">
                    <div className="consult-left">
                        <div className="section-header">
                            <h2 className="wow splt-txt" data-splitting>AV SOLUTIONS - A thriving business with Genuine professionals</h2>
                            <p className="wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">AV Solutions took shape in the year 2007. The company provides end to end solutions in the field of website designing, web application development, online marketing & branding, ecommerce applications, customized MIS applications etc.</p>
                        </div>
                        <div className="consult__service mt-5">
                            <ul className="wow fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                                <li><i className="fa-light fa-plus"></i>Innovative</li>
                                <li><i className="fa-light fa-plus"></i>Analytics</li>
                                <li><i className="fa-light fa-plus"></i>User Experience</li>
                                <li><i className="fa-light fa-plus"></i>Promotion</li>
                            </ul>
                            <div className="consult-count wow fadeInRight" data-wow-delay="200ms"
                                data-wow-duration="1500ms">
                                <div className="head">
                                    <h2><span>17</span>+</h2>
                                    <h5>Years of <br /> Experience</h5>
                                </div>
                                <p className="mt-50">With more than a decade of dedicated work and know how, the company has come a long way in the field of information technology services.</p>
                            </div>
                        </div>
                        {/* <div className="consult__experience mt-60 mb-60">
                            <h4 className="mb-20 wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">Our Success
                            </h4>
                            <p className="wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">Started with a small clientele the company today boasts of an esteemed clients' list.</p>
                            <ProgressBar title="Project Complete" targetPercentage={55} />
                            <ProgressBar title="Happy Clients" targetPercentage={93} />
                            <ProgressBar title="Our Company Growth" targetPercentage={67} />
                        </div> */}
                        <div className="consult__experience-bar">
                            {/* <h4 className="mb-20 wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">Our Economic
                                Graph</h4> */}
                            <p className="wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">We are
                                ever-evolving, constantly learning, and enhancing our capabilities, with growth
                                being a continuous journey.
                                Reaching the milestone of completing 200 projects highlights.</p>
                            {/* <div className="image wow fadeInLeft mt-30" data-wow-delay="200ms" data-wow-duration="1500ms">
                                <img src={ConsultImage1} alt="image" />
                            </div> */}
                        </div>
                    </div>
                </div>
                <div className="col-xl-6 order-1 order-xl-2">
                    <div className="relative w-full h-screen">
                        <div ref={chartRef} style={{ width: "100%", height: "50vh" }} /> {/*style={{ width: "100%", height: "600px" }} */}
                        <div
                            ref={popupRef}
                            className="absolute bg-white border border-gray-300 rounded-lg shadow-lg p-3"
                            style={{ display: "none", pointerEvents: "none" }}
                        />
                    </div>
                    {/* <div className="consult__image wow">
                        <div className="relative w-full h-screen">
                            <div ref={chartRef} className="w-full h-full" />
                            <div
                                ref={popupRef}
                                className="absolute bg-white border border-gray-300 rounded-lg shadow-lg p-3"
                                style={{ display: "none", pointerEvents: "none" }}
                            />
                        </div>
                        <img src={ConsultImage1} alt="image" />
                        <div className="icon">
                            <img className="animation__sunMove" src={ConsultImage3} alt="icon" />                            
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    );
}

export default Consult;
