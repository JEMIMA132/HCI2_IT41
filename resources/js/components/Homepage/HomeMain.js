import React from 'react';
import Header from '../Headers/Header';
import Hero from './Hero';
import Features from './Features';
import CalltoAction from './CalltoAction';
import PrimaryContent from './PrimaryContent';
import Footer from '../Footers/Footer';

const HomeMain = () => {
    return (
        <div className="home-main">
            <Header />
            <Hero />
            <Features />
            <CalltoAction />
            <PrimaryContent />
            <Footer />
            
            {/* Additional content sections will be added here */}
            <main className="main-content">
                {/* Other content sections will be implemented as separate components */}
            </main>
        </div>
    );
};

export default HomeMain;
