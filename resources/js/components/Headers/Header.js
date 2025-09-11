import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import hciLogo from '../../../Img/hcilogo.svg';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
    const [adoptDropdownOpen, setAdoptDropdownOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    const { user, logout, isAuthenticated } = useAuth();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleAboutDropdown = () => {
        setAboutDropdownOpen(!aboutDropdownOpen);
        setAdoptDropdownOpen(false); // Close other dropdown
    };

    const toggleAdoptDropdown = () => {
        setAdoptDropdownOpen(!adoptDropdownOpen);
        setAboutDropdownOpen(false); // Close other dropdown
        setProfileDropdownOpen(false);
    };

    const toggleProfileDropdown = () => {
        setProfileDropdownOpen(!profileDropdownOpen);
        setAboutDropdownOpen(false);
        setAdoptDropdownOpen(false);
    };

    const closeAllDropdowns = () => {
        setAboutDropdownOpen(false);
        setAdoptDropdownOpen(false);
        setProfileDropdownOpen(false);
    };

    const handleLogout = () => {
        logout();
        closeAllDropdowns();
    };

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <div className="header-logo">
                    <Link to="/" className="logo-link" onClick={closeAllDropdowns}>
                        <img src={hciLogo} alt="HCI Logo" className="logo-image" />
                    </Link>
                </div>

                {/* Centered Navigation Menu */}
                <nav className={`header-nav ${isMenuOpen ? 'nav-open' : ''}`}>
                    <ul className="nav-list">
                        <li className="nav-item">
                            <Link to="/" className="nav-link" onClick={closeAllDropdowns}>Home</Link>
                        </li>
                        <li className={`nav-item dropdown ${aboutDropdownOpen ? 'dropdown-open' : ''}`}>
                            <button 
                                className="nav-link dropdown-toggle"
                                onClick={toggleAboutDropdown}
                                aria-expanded={aboutDropdownOpen}
                            >
                                About Us
                                <ChevronDown 
                                    size={16} 
                                    className={`dropdown-icon ${aboutDropdownOpen ? 'rotated' : ''}`}
                                />
                            </button>
                            <ul className="dropdown-menu">
                                <li><Link to="/about/our-story" className="dropdown-link" onClick={closeAllDropdowns}>Our Story</Link></li>
                                <li><Link to="/about/mission" className="dropdown-link" onClick={closeAllDropdowns}>Our Mission</Link></li>
                                <li><Link to="/about/team" className="dropdown-link" onClick={closeAllDropdowns}>Our Team</Link></li>
                                <li><Link to="/about/volunteer" className="dropdown-link" onClick={closeAllDropdowns}>Volunteer</Link></li>
                            </ul>
                        </li>
                        <li className={`nav-item dropdown ${adoptDropdownOpen ? 'dropdown-open' : ''}`}>
                            <button 
                                className="nav-link dropdown-toggle"
                                onClick={toggleAdoptDropdown}
                                aria-expanded={adoptDropdownOpen}
                            >
                                Adopt
                                <ChevronDown 
                                    size={16} 
                                    className={`dropdown-icon ${adoptDropdownOpen ? 'rotated' : ''}`}
                                />
                            </button>
                            <ul className="dropdown-menu">
                                <li><Link to="/adopt/dogs" className="dropdown-link" onClick={closeAllDropdowns}>Dogs</Link></li>
                                <li><Link to="/adopt/cats" className="dropdown-link" onClick={closeAllDropdowns}>Cats</Link></li>
                                <li><Link to="/adopt/process" className="dropdown-link" onClick={closeAllDropdowns}>Adoption Process</Link></li>
                                <li><Link to="/adopt/requirements" className="dropdown-link" onClick={closeAllDropdowns}>Requirements</Link></li>
                                <li><Link to="/adopt/fees" className="dropdown-link" onClick={closeAllDropdowns}>Adoption Fees</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link to="/donate" className="nav-link" onClick={closeAllDropdowns}>Donate</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/contact" className="nav-link" onClick={closeAllDropdowns}>Contact Us</Link>
                        </li>
                    </ul>
                </nav>

                {/* Auth Buttons or Profile */}
                <div className="header-auth">
                    {isAuthenticated ? (
                        <div className={`profile-dropdown ${profileDropdownOpen ? 'dropdown-open' : ''}`}>
                            <button 
                                className="profile-btn"
                                onClick={toggleProfileDropdown}
                                aria-expanded={profileDropdownOpen}
                            >
                                <User size={18} />
                                <span className="profile-name">{user?.fullName || user?.firstName || 'User'}</span>
                                <ChevronDown 
                                    size={14} 
                                    className={`dropdown-icon ${profileDropdownOpen ? 'rotated' : ''}`}
                                />
                            </button>
                            <div className="profile-menu">
                                <Link to="/profile" className="profile-menu-link" onClick={closeAllDropdowns}>
                                    <User size={16} />
                                    Profile
                                </Link>
                                <button className="profile-menu-link logout-btn" onClick={handleLogout}>
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="auth-btn login-btn" onClick={closeAllDropdowns}>
                                Login
                            </Link>
                            <Link to="/signup" className="auth-btn signup-btn" onClick={closeAllDropdowns}>
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className={`mobile-toggle ${isMenuOpen ? 'toggle-open' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle navigation menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    );
};

export default Header;
