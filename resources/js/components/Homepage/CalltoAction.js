import React from 'react';
import { Search, FileText, Users, Heart } from 'lucide-react';

const CalltoAction = () => {
    const steps = [
        {
            id: 1,
            icon: Search,
            title: "Browse",
            description: "Look through our available pets and find one that catches your heart."
        },
        {
            id: 2,
            icon: FileText,
            title: "Apply",
            description: "Fill out our adoption application with your information and preferences."
        },
        {
            id: 3,
            icon: Users,
            title: "Meet",
            description: "Schedule a meet-and-greet with your potential new family member."
        },
        {
            id: 4,
            icon: Heart,
            title: "Adopt",
            description: "Complete the adoption process and welcome your new pet home!"
        }
    ];

    return (
        <section className="cta">
            <div className="cta-container">
                {/* Header Section */}
                <div className="cta-header">
                    <h2 className="cta-title">
                        <span className="title-black">How</span>{' '}
                        <span className="title-blue">Adoption</span>{' '}
                        <span className="title-red">Works</span>
                    </h2>
                    <p className="cta-subtitle">
                        Our simple 4-step process makes it easy to find and adopt your perfect companion.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="steps-grid">
                    {steps.map((step) => {
                        const IconComponent = step.icon;
                        return (
                            <div key={step.id} className="step-card">
                                <div className="step-icon-container">
                                    <IconComponent size={32} className="step-icon" />
                                </div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-description">{step.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CalltoAction;

