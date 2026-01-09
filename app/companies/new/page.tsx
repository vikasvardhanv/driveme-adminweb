'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function NewCompanyPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        ahcccsProviderId: '',
        address: '',
        phone: '',
        email: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/companies', formData);
            router.push('/companies');
        } catch (error) {
            alert('Failed to create company');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
                <div className="px-4 sm:px-0">
                    <h1 className="mb-6 text-2xl font-bold text-gray-900">Add New Company</h1>

                    <div className="rounded-lg bg-white p-6 shadow">
                        <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                                <input
                                    type="text"
                                    required
                                    className="mt-1 block w-full rounded-md border text-black border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">AHCCCS Provider ID</label>
                                <input
                                    type="text"
                                    required
                                    className="mt-1 block w-full rounded-md border text-black border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={formData.ahcccsProviderId}
                                    onChange={(e) => setFormData({ ...formData, ahcccsProviderId: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email (For Reports)</label>
                                <input
                                    type="email"
                                    required
                                    className="mt-1 block w-full rounded-md border text-black border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone</label>
                                <input
                                    type="tel"
                                    required
                                    className="mt-1 block w-full rounded-md border text-black border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Address</label>
                                <textarea
                                    required
                                    rows={3}
                                    className="mt-1 block w-full rounded-md border text-black border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                                >
                                    Create Company
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
