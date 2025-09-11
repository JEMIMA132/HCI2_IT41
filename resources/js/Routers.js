import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomeMain from "./components/Homepage/HomeMain";
import Login from "./components/LoginArea/Login";
import Signup from "./components/LoginArea/Signup";
import Profile from "./components/Profile/Profile";

// Placeholder components for other routes
const About = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>About Us</h2>
      <p>Learn more about our company and mission.</p>
    </div>
  );
};

const Services = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Our Services</h2>
      <p>Discover the services we offer to help your business grow.</p>
    </div>
  );
};

const Contact = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Contact Us</h2>
      <p>Get in touch with us for any inquiries or support.</p>
    </div>
  );
};


// Signup component is now imported from LoginArea/Signup.js

// Component to handle routing
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeMain />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<HomeMain />} />
    </Routes>
  );
};

const AppRouter = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

// Render the React app to the DOM when this module is required
if (document.getElementById('app')) {
    ReactDOM.render(<AppRouter />, document.getElementById('app'));
}

export default AppRouter;