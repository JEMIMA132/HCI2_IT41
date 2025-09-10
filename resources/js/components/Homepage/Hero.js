import React from 'react';
import heroImage from '../../../Img/hero.svg';
import quoteImage from '../../../Img/quote.svg';
import lineImage from '../../../Img/line.svg';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title">
                            <span className="title-line-with-quote">
                                <span className="title-text">Give a Loving</span>
                                <img src={quoteImage} alt="Quote decoration" className="quote-decoration" />
                            </span>
                            <span className="title-line">Home to a Pet in</span>
                            <span className="title-line">Need</span>
                        </h1>
                        <p className="hero-subtitle">
                            <span className="subtitle-line">Find your new best friend today and change</span>
                            <span className="subtitle-line">two lives forever.</span>
                        </p>
                        <div className="hero-button-container">
                            <button className="hero-btn">
                                Get Started
                            </button>
                            <img src={lineImage} alt="Line decoration" className="line-decoration" />
                        </div>
                    </div>
                    
                    <div className="hero-visual">
                        <div className="hero-image">
                            <img src={heroImage} alt="Pet in need of adoption" className="hero-img" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
