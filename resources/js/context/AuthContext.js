import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for stored authentication on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Error parsing stored user:', error);
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    // Helper function to get registered users
    const getRegisteredUsers = () => {
        const users = localStorage.getItem('registeredUsers');
        return users ? JSON.parse(users) : [];
    };

    // Helper function to save registered users
    const saveRegisteredUsers = (users) => {
        localStorage.setItem('registeredUsers', JSON.stringify(users));
    };

    const login = async (email, password) => {
        try {
            // Get registered users from localStorage
            const registeredUsers = getRegisteredUsers();
            
            // Find user with matching email and password
            const foundUser = registeredUsers.find(user => 
                user.email === email && user.password === password
            );

            if (foundUser) {
                // Remove password from user data before storing in state
                const { password: _, ...userWithoutPassword } = foundUser;
                
                setUser(userWithoutPassword);
                localStorage.setItem('user', JSON.stringify(userWithoutPassword));
                
                return { success: true, user: userWithoutPassword };
            } else {
                return { success: false, error: 'Invalid email or password. Please check your credentials.' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Login failed. Please try again.' };
        }
    };

    const signup = async (formData) => {
        try {
            // Basic validation
            if (!formData.email || !formData.firstName || !formData.lastName || !formData.password) {
                return { success: false, error: 'Please fill in all required fields.' };
            }

            if (formData.password !== formData.confirmPassword) {
                return { success: false, error: 'Passwords do not match.' };
            }

            if (formData.password.length < 6) {
                return { success: false, error: 'Password must be at least 6 characters long.' };
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                return { success: false, error: 'Please enter a valid email address.' };
            }

            // Check if email already exists
            const registeredUsers = getRegisteredUsers();
            const existingUser = registeredUsers.find(user => user.email === formData.email);
            
            if (existingUser) {
                return { success: false, error: 'An account with this email already exists. Please use a different email or try logging in.' };
            }

            // Create new user data
            const userData = {
                id: Date.now(),
                email: formData.email,
                firstName: formData.firstName,
                lastName: formData.lastName,
                middleName: formData.middleName,
                suffix: formData.suffix,
                fullName: `${formData.firstName} ${formData.lastName}`.trim(),
                password: formData.password, // Store password for login validation (in real app, this would be hashed)
                createdAt: new Date().toISOString()
            };

            // Add user to registered users list
            const updatedUsers = [...registeredUsers, userData];
            saveRegisteredUsers(updatedUsers);
            
            // DO NOT auto-login - just return success
            return { success: true, message: 'Account created successfully! Please log in with your credentials.' };
        } catch (error) {
            console.error('Signup error:', error);
            return { success: false, error: 'Registration failed. Please try again.' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
