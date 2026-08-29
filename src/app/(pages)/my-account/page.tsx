"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function MyAccountPage() {
    const { user, updatePassword, isInitialized, logout } = useAuth();
    const router = useRouter();
    const [newPassword, setNewPassword] = useState('');
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    // Protected route check
    useEffect(() => {
        if (isInitialized && !user) {
            router.push('/login');
        }
    }, [isInitialized, user, router]);

    if (!isInitialized) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!user) return null;

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-4 py-12">
            <h1 className="text-3xl font-bold text-black mb-10 tracking-tight uppercase">My Account</h1>

            <div className="w-full max-w-xl bg-white border border-gray-100 rounded-3xl p-10 shadow-sm">
                <div className="space-y-8">
                    {/* User Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-gray-50">
                        <div className="space-y-1">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Name</span>
                            <p className="text-lg font-bold text-black">{user.name}</p>
                        </div>
                        <div className="space-y-1">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Email</span>
                            <p className="text-lg font-bold text-black">{user.email}</p>
                        </div>
                        <div className="space-y-1">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Phone</span>
                            <p className="text-lg font-bold text-black">{user.phone}</p>
                        </div>
                    </div>

                    <div className="pt-4 flex flex-col gap-4">
                        <button
                            onClick={() => setShowPasswordForm(!showPasswordForm)}
                            className="text-sm font-bold text-[#B43C36] hover:underline text-left"
                        >
                            {showPasswordForm ? "Cancel Change" : "Change Password"}
                        </button>

                        {showPasswordForm && (
                            <div className="p-6 bg-gray-50 rounded-2xl space-y-4 animate-in fade-in duration-500">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase">New Password</label>
                                    <input
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder="Enter new password"
                                        className="w-full h-11 px-4 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none"
                                    />
                                </div>
                                <button
                                    onClick={() => {
                                        updatePassword(newPassword);
                                        setNewPassword('');
                                        setShowPasswordForm(false);
                                    }}
                                    className="w-full h-11 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full"
                                >
                                    Update Now
                                </button>
                            </div>
                        )}

                        <button
                            onClick={logout}
                            className="mt-4 text-sm font-medium text-gray-400 hover:text-red-600 transition-colors"
                        >
                            Logout from account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
