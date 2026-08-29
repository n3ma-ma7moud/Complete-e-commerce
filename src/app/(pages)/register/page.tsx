"use client";

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const { confirmPassword, ...userData } = formData;
        register(userData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <div className="min-h-[90vh] flex flex-col items-center justify-center bg-white px-4 py-16">
            {/* Header */}
            <h1 className="text-3xl font-bold text-black mb-10 tracking-tight">
                Register now and Join US
            </h1>

            {/* Register Card */}
            <div className="w-full max-w-lg bg-white border border-gray-100 rounded-3xl p-10 shadow-sm shadow-gray-100/50">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Name Field */}
                    <div className="space-y-1.5">
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 ml-1">Name</label>
                        <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ahmed"
                            className="w-full h-11 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 ml-1">Email</label>
                        <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="ahmed@gmail.com..."
                            className="w-full h-11 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    {/* Password Field */}
                    <div className="space-y-1.5">
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700 ml-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            required
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Ahmed@123"
                            className="w-full h-11 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    {/* Confirm Password Field */}
                    <div className="space-y-1.5">
                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 ml-1">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            required
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Ahmed@123"
                            className="w-full h-11 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-1.5">
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 ml-1">Phone</label>
                        <input
                            type="tel"
                            id="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="01009000900"
                            className="w-full h-11 px-5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all placeholder:text-gray-300"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full h-12 bg-[#1C1C1C] hover:bg-black text-white font-bold rounded-full transition-all duration-300 mt-6 active:scale-[0.98]"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}
