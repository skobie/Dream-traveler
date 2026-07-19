"use client";

import { useState, useEffect } from 'react';
import { User, AuthCredentials, SignUpCredentials } from '@/types/users';
import { login as loginAction, signup as signupAction, logout as logoutAction, getSession, updateUser as updateUserAction } from '@/app/actions/auth';
import { useRouter } from 'next/navigation';

interface UseAuth {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: AuthCredentials) => Promise<void>;
    signup: (credentials: SignUpCredentials) => Promise<void>;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

const USER_CACHE_KEY = 'dream_traveler_user_cache';

export function useAuth(): UseAuth {
    // Always initialize to null to match SSR and prevent hydration mismatch
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Helper to update user and cache
    const setUserWithCache = (newUser: User | null) => {
        setUser(newUser);
        if (typeof window !== 'undefined') {
            if (newUser) {
                localStorage.setItem(USER_CACHE_KEY, JSON.stringify(newUser));
            } else {
                localStorage.removeItem(USER_CACHE_KEY);
            }
        }
    };

    // Load cached user immediately after hydration, then validate with session
    useEffect(() => {
        let hasCachedData = false;

        // First, restore from cache for instant display
        if (typeof window !== 'undefined') {
            try {
                const cached = localStorage.getItem(USER_CACHE_KEY);
                if (cached) {
                    const cachedUser = JSON.parse(cached);
                    setUser(cachedUser);
                    setIsAuthenticated(true);
                    hasCachedData = true;
                }
            } catch (error) {
                console.error("Failed to load cached user", error);
            }
        }

        // If we have cached data, stop showing loading immediately
        // Otherwise, wait for session check to complete
        if (hasCachedData) {
            setIsLoading(false);
        }

        // Then validate with server session in background
        const checkSession = async () => {
            try {
                const sessionUser = await getSession();
                if (sessionUser) {
                    setUserWithCache(sessionUser);
                    setIsAuthenticated(true);
                } else {
                    setUserWithCache(null);
                    setIsAuthenticated(false);
                }
            } catch (error) {
                console.error("Session check failed", error);
                setUserWithCache(null);
                setIsAuthenticated(false);
            } finally {
                // Only set loading to false here if we didn't have cached data
                if (!hasCachedData) {
                    setIsLoading(false);
                }
            }
        };
        checkSession();
    }, []);

    const login = async (credentials: AuthCredentials): Promise<void> => {
        const result = await loginAction(credentials);
        if (result.success && result.user) {
            setUserWithCache(result.user);
            setIsAuthenticated(true);
        } else {
            throw new Error(result.error || 'Login failed');
        }
    };

    const signup = async (credentials: SignUpCredentials): Promise<void> => {
        const result = await signupAction(credentials);
        if (result.success && result.user) {
            setUserWithCache(result.user);
            setIsAuthenticated(true);
        } else {
            throw new Error(result.error || 'Signup failed');
        }
    };

    const logout = async () => {
        await logoutAction();
        setUserWithCache(null);
        setIsAuthenticated(false);
        router.push('/');
    };

    const updateUser = async (updates: Partial<User>) => {
        if (!user) return; // Optimistic update requires current user

        // Optimistic UI update
        const previousUser = user;
        const optimisticUser = { ...user, ...updates };
        setUserWithCache(optimisticUser);

        try {
            const result = await updateUserAction(user.id, updates);
            if (!result.success || !result.user) {
                // Revert if failed
                setUserWithCache(previousUser);
                console.error("Update failed:", result.error);
            } else {
                // Confirm with server data
                setUserWithCache(result.user);
            }
        } catch (error) {
            setUserWithCache(previousUser);
            console.error("Update error:", error);
        }
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
    };
}
