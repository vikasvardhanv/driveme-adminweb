'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCookie, deleteCookie } from 'cookies-next';
import Navbar from '@/components/Navbar';

// Dynamic import for Leaflet (client-side only)
const LiveMap = dynamic(() => import('@/components/LiveMap'), {
    ssr: false,
    loading: () => <div className="h-[600px] w-full flex items-center justify-center bg-gray-100">Loading Map...</div>,
});

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const token = getCookie('token');
        const userData = getCookie('user');

        if (!token) {
            router.push('/login');
            return;
        }

        if (userData) {
            setUser(JSON.parse(userData as string));
        }
    }, [router]);

    const handleLogout = () => {
        deleteCookie('token');
        deleteCookie('user');
        router.push('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Stats Cards */}
                        <div className="overflow-hidden rounded-lg bg-white shadow">
                            <div className="px-4 py-5 sm:p-6">
                                <dt className="truncate text-sm font-medium text-gray-500">Active Trips</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">12</dd>
                            </div>
                        </div>
                        <div className="overflow-hidden rounded-lg bg-white shadow">
                            <div className="px-4 py-5 sm:p-6">
                                <dt className="truncate text-sm font-medium text-gray-500">Online Drivers</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">8</dd>
                            </div>
                        </div>
                        <div className="overflow-hidden rounded-lg bg-white shadow">
                            <div className="px-4 py-5 sm:p-6">
                                <dt className="truncate text-sm font-medium text-gray-500">Completed Today</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">45</dd>
                            </div>
                        </div>
                    </div>

                    <h2 className="mb-4 text-lg font-medium leading-6 text-gray-900">Live Fleet Tracking</h2>
                    <LiveMap />
                </div>
            </main>
        </div>
    );
}
