import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Sample users for demo
const sampleUsers = [
    {
        id: '1',
        email: 'seeker@demo.com',
        password: 'demo123',
        role: 'seeker',
        name: 'John Doe',
        phone: '+1 234 567 8900',
        avatar: null,
        resume: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf',
        skills: ['React', 'JavaScript', 'Node.js', 'CSS'],
        experience: '3 years',
        location: 'New York, NY',
        bio: 'Passionate full-stack developer looking for new opportunities.',
        createdAt: new Date().toISOString()
    },
    {
        id: '2',
        email: 'employer@demo.com',
        password: 'demo123',
        role: 'employer',
        name: 'Sarah Wilson',
        phone: '+1 987 654 3210',
        avatar: null,
        company: 'TechCorp Inc.',
        companyLogo: null,
        companyDescription: 'Leading technology company specializing in innovative software solutions.',
        website: 'https://techcorp.com',
        location: 'San Francisco, CA',
        createdAt: new Date().toISOString()
    }
];

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load users from localStorage
        const storedUsers = localStorage.getItem('jobportal_users');
        if (storedUsers) {
            setUsers(JSON.parse(storedUsers));
        } else {
            setUsers(sampleUsers);
            localStorage.setItem('jobportal_users', JSON.stringify(sampleUsers));
        }

        // Check for logged in user
        const storedUser = localStorage.getItem('jobportal_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const foundUser = users.find(u => u.email === email && u.password === password);
        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('jobportal_user', JSON.stringify(userWithoutPassword));
            return { success: true, user: userWithoutPassword };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const register = (userData) => {
        const existingUser = users.find(u => u.email === userData.email);
        if (existingUser) {
            return { success: false, error: 'Email already registered' };
        }

        const newUser = {
            id: Date.now().toString(),
            ...userData,
            createdAt: new Date().toISOString()
        };

        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        localStorage.setItem('jobportal_users', JSON.stringify(updatedUsers));

        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        localStorage.setItem('jobportal_user', JSON.stringify(userWithoutPassword));

        return { success: true, user: userWithoutPassword };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('jobportal_user');
    };

    const updateProfile = (updates) => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('jobportal_user', JSON.stringify(updatedUser));

        const updatedUsers = users.map(u =>
            u.id === user.id ? { ...u, ...updates } : u
        );
        setUsers(updatedUsers);
        localStorage.setItem('jobportal_users', JSON.stringify(updatedUsers));

        return { success: true, user: updatedUser };
    };

    const getUserById = (userId) => {
        return users.find(u => u.id === userId);
    };

    const value = {
        user,
        users,
        loading,
        login,
        register,
        logout,
        updateProfile,
        getUserById,
        isAuthenticated: !!user,
        isSeeker: user?.role === 'seeker',
        isEmployer: user?.role === 'employer'
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
