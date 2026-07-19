"use server";

import dbConnect from "@/lib/mongodb";
import User, { IUser } from "@/models/User";
import { AuthCredentials, SignUpCredentials, User as UserType } from "@/types/users";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "dream_traveler_session";

export async function signup(credentials: SignUpCredentials): Promise<{ success: boolean; user?: UserType; error?: string }> {
    try {
        await dbConnect();

        // Check if user exists
        const existingUser = await User.findOne({ email: credentials.email });
        if (existingUser) {
            return { success: false, error: "User already exists" };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(credentials.password, 10);

        // Create user
        const newUser = await User.create({
            name: credentials.name,
            email: credentials.email,
            password: hashedPassword,
        });

        // Create session
        const plainUser = mapUserToType(newUser);
        await createSession(newUser._id.toString());

        return { success: true, user: plainUser };
    } catch (error: any) {
        console.error("Signup error:", error);
        return { success: false, error: error.message || "Failed to create account" };
    }
}

export async function login(credentials: AuthCredentials): Promise<{ success: boolean; user?: UserType; error?: string }> {
    try {
        await dbConnect();

        // Find user and include password for check
        const user = await User.findOne({ email: credentials.email }).select("+password");

        if (!user) {
            return { success: false, error: "Invalid email or password" };
        }

        // Check password
        const isMatch = await bcrypt.compare(credentials.password, user.password || "");
        if (!isMatch) {
            return { success: false, error: "Invalid email or password" };
        }

        // Create session
        const plainUser = mapUserToType(user);
        await createSession(user._id.toString());

        return { success: true, user: plainUser };
    } catch (error: any) {
        console.error("Login error:", error);
        return { success: false, error: "Failed to login" };
    }
}

export async function logout(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSession(): Promise<UserType | null> {
    try {
        const cookieStore = await cookies();
        const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

        if (!sessionCookie?.value) {
            console.log('[Auth] No session cookie found');
            return null;
        }

        console.log('[Auth] Session cookie found, validating user...');
        await dbConnect();
        const user = await User.findById(sessionCookie.value);

        if (!user) {
            console.log('[Auth] User not found for session cookie');
            return null;
        }

        console.log('[Auth] Session validated for user:', user.email);
        return mapUserToType(user);
    } catch (error) {
        console.error('[Auth] Session check error:', error);
        return null;
    }
}

export async function updateUser(userId: string, updates: Partial<UserType>): Promise<{ success: boolean; user?: UserType; error?: string }> {
    try {
        await dbConnect();

        // Verify session matches user to prevent unauthorized updates
        const cookieStore = await cookies();
        const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
        if (sessionCookie?.value !== userId) {
            return { success: false, error: "Unauthorized" };
        }

        const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true });

        if (!updatedUser) {
            return { success: false, error: "User not found" };
        }

        return { success: true, user: mapUserToType(updatedUser) };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

async function createSession(userId: string) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, userId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: "/",
    });
}

function mapUserToType(mongoUser: IUser): UserType {
    return {
        id: mongoUser._id.toString(),
        name: mongoUser.name,
        email: mongoUser.email,
        bio: mongoUser.bio,
        avatar: mongoUser.avatar,
        archetype: mongoUser.archetype,
        trips: mongoUser.trips?.map(t => t.toString()) || [],
        createdAt: mongoUser.createdAt?.toISOString() || new Date().toISOString(),
    };
}
