import React from 'react';
import { Heart } from 'lucide-react';
import dogIcon from '../../../Img/dogicon.svg';
import catIcon from '../../../Img/caticon.svg';
import dog1Image from '../../../Img/dog1.svg';
import dog2Image from '../../../Img/dog2.svg';
import cat1Image from '../../../Img/cat1.svg';
import cat2Image from '../../../Img/cat2.svg';

const Features = () => {
    const pets = [
        {
            id: 1,
            name: "Tung Tung",
            type: "DOG",
            age: "1 year old",
            gender: "Male",
            image: dog1Image,
            liked: false
        },
        {
            id: 2,
            name: "Tung Sahur",
            type: "DOG", 
            age: "1 year old",
            gender: "Female",
            image: dog2Image,
            liked: false
        },
        {
            id: 3,
            name: "Tralalero",
            type: "CAT",
            age: "1 month old", 
            gender: "Female",
            image: cat1Image,
            liked: false
        },
        {
            id: 4,
            name: "Tralala",
            type: "CAT",
            age: "1 year old",
            gender: "Male", 
            image: cat2Image,
            liked: false
        }
    ];

    return (
        <section className="features">
            <div className="features-container">
                {/* Header Section */}
                <div className="features-header">
                    <h2 className="features-title">
                        <span className="title-black">Meet Our</span>{' '}
                        <span className="title-blue">Adorable</span>{' '}
                        <span className="title-red">Pets</span>
                    </h2>
                    <p className="features-subtitle">
                        These loving animals are waiting for their forever homes. Could one of them be your perfect companion?
                    </p>
                </div>

                {/* Pet Cards Grid */}
                <div className="pet-cards-grid">
                    {pets.map((pet) => (
                        <div key={pet.id} className="pet-card">
                            {/* Pet Image */}
                            <div className="pet-image-container">
                                <img 
                                    src={pet.image} 
                                    alt={`${pet.name} - ${pet.type}`}
                                    className="pet-image"
                                />
                                <button className="favorite-btn">
                                    <Heart size={20} className="heart-icon" />
                                </button>
                            </div>

                            {/* Pet Info */}
                            <div className="pet-info">
                                <div className="pet-header">
                                    <h3 className="pet-name">
                                        {pet.name} ({pet.type})
                                    </h3>
                                    <img 
                                        src={pet.type === 'DOG' ? dogIcon : catIcon} 
                                        alt={`${pet.type} icon`}
                                        className="gender-icon"
                                    />
                                </div>

                                <div className="pet-details">
                                    <span className="pet-age">{pet.age}</span>
                                    <span className="pet-gender">{pet.gender}</span>
                                </div>

                                <button className="adopt-btn">
                                    Adopt Me!
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Show More Button */}
                <div className="show-more-container">
                    <button className="show-more-btn">
                        Show More...
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Features;
