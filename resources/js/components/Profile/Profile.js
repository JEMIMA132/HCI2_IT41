import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Header from '../Headers/Header';
import Footer from '../Footers/Footer';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="profile-page">
            <Header />
            
            <main className="profile-main">
                <div className="profile-container">
                    <h1>Profile</h1>
                    {user && (
                        <div className="profile-info">
                            <h2>Welcome, {user.fullName}!</h2>
                            <div className="profile-details">
                                <p><strong>First Name:</strong> {user.firstName}</p>
                                {user.middleName && <p><strong>Middle Name:</strong> {user.middleName}</p>}
                                <p><strong>Last Name:</strong> {user.lastName}</p>
                                {user.suffix && <p><strong>Suffix:</strong> {user.suffix}</p>}
                                <p><strong>Email:</strong> {user.email}</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Profile;
