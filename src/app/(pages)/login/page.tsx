"use client";

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, password);
    };

    const handleForgetPassword = (e: React.MouseEvent) => {
        e.preventDefault();
        const email = prompt("Please enter your email to reset password:");
        if (email) {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find((u: any) => u.email === email);
            if (user) {
                alert(`Found your account! Your password hint is: ${user.password.substring(0, 2)}***`);
            } else {
                alert("Email not found in our records.");
            }
        }
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-4 py-12">
            {/* Header */}
            <h1 className="text-3xl font-bold text-black mb-10 tracking-tight">
                Welcome Back !
            </h1>

            {/* Login Card */}
            <div className="w-full max-w-md bg-white border border-gray-100 rounded-3xl p-10 shadow-sm shadow-gray-100/50">
                <form className="space-y-8" onSubmit={handleSubmit}>
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 ml-1">Email</label>
                        <input
                            type="email"
                            id="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ahmed@gmail.com.."
                            className="w-full h-12 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 ml-1">Password</label>
                            <button
                                type="button"
                                onClick={handleForgetPassword}
                                className="text-xs text-blue-500 hover:underline font-medium"
                            >
                                Forget Password?
                            </button>
                        </div>
                        <input
                            type="password"
                            id="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ahmed@123"
                            className="w-full h-12 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full h-12 bg-[#1C1C1C] hover:bg-black text-white font-bold rounded-full transition-all duration-300 mt-4 active:scale-[0.98]"
                    >
                        Submit
                    </button>
                </form>
            </div>

            {/* Footer Link */}
            <p className="mt-8 text-sm text-gray-500 font-medium">
                If you don't have account, please{' '}
                <Link href="/register" className="text-blue-500 hover:text-blue-600 transition-colors font-semibold">
                    SignUp Now
                </Link>
            </p>
        </div>
    );
}
