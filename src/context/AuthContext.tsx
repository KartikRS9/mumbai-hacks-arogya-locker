import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { db } from '../db/db';
import type { User } from '../types';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string) => Promise<void>;
    register: (email: string, name: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing session (mock implementation using localStorage for persistence across reloads)
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
            db.users.get(Number(storedUserId)).then((foundUser) => {
                if (foundUser) {
                    setUser(foundUser);
                }
                setLoading(false);
            }).catch(() => {
                setLoading(false);
            });
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email: string) => {
        const foundUser = await db.users.where('email').equals(email).first();
        if (foundUser) {
            setUser(foundUser);
            if (foundUser.id) {
                localStorage.setItem('userId', foundUser.id.toString());
            }
        } else {
            throw new Error('User not found');
        }
    };

    const register = async (email: string, name: string) => {
        const existingUser = await db.users.where('email').equals(email).first();
        if (existingUser) {
            throw new Error('User already exists');
        }
        const id = await db.users.add({ email, name });
        const newUser = { id: Number(id), email, name };
        setUser(newUser);
        localStorage.setItem('userId', id.toString());
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('userId');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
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
