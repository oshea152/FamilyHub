import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USERS } from '../lib/store';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted user
        const savedUserId = localStorage.getItem('family_calendar_user_id');
        if (savedUserId) {
            const foundUser = INITIAL_USERS.find(u => u.id === savedUserId);
            if (foundUser) setUser(foundUser);
        }
        setLoading(false);
    }, []);

    const login = (userId) => {
        const foundUser = INITIAL_USERS.find(u => u.id === userId);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem('family_calendar_user_id', userId);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('family_calendar_user_id');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, users: INITIAL_USERS }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
