'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setCookie } from 'cookies-next';
import api from '@/lib/api';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            // For MVP, Backend Login expects { email, role } "passwordless" for now in AuthService.ts
            // In production, this would send password.
            const res = await api.post('/auth/login', {
                email,
                role: 'ADMIN', // We force ADMIN role log in
            });

            const { access_token, user } = res.data;

            // Save token
            setCookie('token', access_token);
            setCookie('user', JSON.stringify(user));

            // Redirect
            router.push('/dashboard');
        } catch (err: any) {
            console.error(err);
            setError('Invalid credentials or unauthorized.');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
                    YazDrive Admin
                </h1>
                {error && (
                    <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
                        {error}
                    </div>
                )}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            required
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            placeholder="admin@yazdrive.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Sign In
                    </button>
                </form>
                <div className="mt-4 text-center text-xs text-gray-500">
                    Demo: Use <b>admin@yazdrive.com</b>
                </div>
            </div>
        </div>
    );
}
