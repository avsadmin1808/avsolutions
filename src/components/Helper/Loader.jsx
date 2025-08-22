import React from 'react';

function Loader() {
    return (
        <div id="preloader">
        <div className="animation-preloader">
            <div className="spinner"></div>
            <div className="txt-loading">
                <span data-text-preloader="A" className="letters-loading">
                    A
                </span>
                <span data-text-preloader="V" className="letters-loading">
                    V
                </span>
                <span data-text-preloader="" className="letters-loading">
                    &nbsp;
                </span>
                <span data-text-preloader="S" className="letters-loading">
                    S
                </span>
                <span data-text-preloader="O" className="letters-loading">
                    O
                </span>
                <span data-text-preloader="L" className="letters-loading">
                    L
                </span>
                <span data-text-preloader="U" className="letters-loading">
                    U
                </span>
                <span data-text-preloader="T" className="letters-loading">
                    T
                </span>
                <span data-text-preloader="I" className="letters-loading">
                    I
                </span>
                <span data-text-preloader="O" className="letters-loading">
                    O
                </span>
                <span data-text-preloader="N" className="letters-loading">
                    N
                </span>
                <span data-text-preloader="S" className="letters-loading">
                    S
                </span>
            </div>
            <p className="text-center">Loading...</p>
        </div>
        <div className="loader">
            <div className="row">
                <div className="col-3 loader-section section-left">
                    <div className="bg"></div>
                </div>
                <div className="col-3 loader-section section-left">
                    <div className="bg"></div>
                </div>
                <div className="col-3 loader-section section-right">
                    <div className="bg"></div>
                </div>
                <div className="col-3 loader-section section-right">
                    <div className="bg"></div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Loader;
