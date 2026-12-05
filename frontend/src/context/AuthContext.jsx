import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether the saved token is still valid.
    useEffect(() => {
        const loadUser = async () => {
            const token = localStorage.getItem('auth_token');

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get('/user');
                setUser(response.data);
            } catch (error) {
                localStorage.removeItem('auth_token');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    // Register a new account.
    const register = async (formData) => {
        const response = await api.post('/register', formData);
        return response.data;
    };

    // Log in an existing account.
    const login = async (credentials) => {
        const response = await api.post('/login', credentials);

        localStorage.setItem('auth_token', response.data.token);
        setUser(response.data.user);

        return response.data;
    };

    // Log out the current account.
    const logout = async () => {
        try {
            await api.post('/logout');
        } finally {
            localStorage.removeItem('auth_token');
            setUser(null);
        }
    };

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        register,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook for accessing authentication.
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used inside an AuthProvider.'
        );
    }

    return context;
}
