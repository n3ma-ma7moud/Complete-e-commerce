"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface User {
    name: string;
    email: string;
    phone: string;
    password?: string;
}

interface AuthContextType {
    user: User | null;
    register: (userData: User) => void;
    login: (email: string, password: string) => boolean;
    logout: () => void;
    updatePassword: (newPassword: string) => void;
    isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isInitialized, setIsInitialized] = useState(false);
    const router = useRouter();

    // Initialize from localStorage
    useEffect(() => {
        const activeUser = localStorage.getItem('activeUser');
        if (activeUser) {
            setUser(JSON.parse(activeUser));
        }
        setIsInitialized(true);
    }, []);

    const register = (userData: User) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const existingUser = users.find((u: User) => u.email === userData.email);

        if (existingUser) {
            alert("Email already registered!");
            return;
        }

        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        alert("Registration successful! You can now log in.");
        router.push('/login');
    };

    const login = (email: string, password: string) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const foundUser = users.find((u: User) => u.email === email && u.password === password);

        if (foundUser) {
            const { password, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('activeUser', JSON.stringify(userWithoutPassword));
            alert(`Welcome back, ${foundUser.name}!`);
            router.push('/');
            return true;
        } else {
            alert("Invalid email or password!");
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('activeUser');
        router.push('/login');
    };

    const updatePassword = (newPassword: string) => {
        if (!user) return;

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map((u: User) =>
            u.email === user.email ? { ...u, password: newPassword } : u
        );

        localStorage.setItem('users', JSON.stringify(updatedUsers));
        alert("Password updated successfully!");
    };

    return (
        <AuthContext.Provider value={{ user, register, login, logout, updatePassword, isInitialized }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
