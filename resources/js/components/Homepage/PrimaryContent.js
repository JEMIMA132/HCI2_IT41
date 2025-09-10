import React from 'react';
import blueBackWave from '../../../Img/blueback.svg';
import catDogIcon from '../../../Img/catdog.svg';
import confettiIcon from '../../../Img/confetti.svg';
import dogCatIcon from '../../../Img/dogcat.svg';
import pawLeftIcon from '../../../Img/pawleft.svg';
import pawRightIcon from '../../../Img/pawright.svg';

const PrimaryContent = () => {
    const achievements = [
        {
            id: 1,
            number: "150",
            title: "total pets adopted",
            icon: dogCatIcon,
            pawIcon: pawLeftIcon
        },
        {
            id: 2,
            number: "250,000",
            title: "Donation raised",
            icon: null,
            pawIcon: null
        },
        {
            id: 3,
            number: "60",
            title: "Pets Rehabilitated",
            icon: catDogIcon,
            pawIcon: pawRightIcon
        }
    ];

    return (
        <section className="primary-content">
            {/* Header Section */}
            <div className="primary-header">
                <h2 className="primary-title">Our Achievements</h2>
            </div>

            {/* Wave Background Above Blue Section */}
            <div className="wave-section">
                <img src={blueBackWave} alt="Blue wave background" className="wave-image" />
            </div>

            {/* Blue Background Section */}
            <div className="achievements-section">
                <div className="achievements-container">
                    <div className="achievements-grid">
                        {achievements.map((achievement) => (
                            <div key={achievement.id} className="achievement-card">
                                {achievement.pawIcon && (
                                    <img 
                                        src={achievement.pawIcon} 
                                        alt="Paw decoration" 
                                        className="paw-decoration"
                                    />
                                )}
                                
                                <div className="achievement-content">
                                    <div className="achievement-number">{achievement.number}</div>
                                    <div className="achievement-title">{achievement.title}</div>
                                    
                                    {achievement.icon && (
                                        <div className="achievement-icon">
                                            <img 
                                                src={achievement.icon} 
                                                alt={achievement.title}
                                                className="icon-image"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Learn More Button Outside Blue Background */}
            <div className="learn-more-section">
                <div className="learn-more-container">
                    <button className="learn-more-btn">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PrimaryContent;
