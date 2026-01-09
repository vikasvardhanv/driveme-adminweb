'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getCookie } from 'cookies-next';

export default function CompaniesPage() {
    const router = useRouter();
    const [companies, setCompanies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = getCookie('token');
        if (!token) {
            router.push('/login');
            return;
        }

        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            const res = await api.get('/companies');
            setCompanies(res.data);
        } catch (error) {
            console.error('Failed to fetch companies', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
                <div className="px-4 sm:px-0">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
                        <Link
                            href="/companies/new"
                            className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                        >
                            Add Company
                        </Link>
                    </div>

                    <div className="overflow-hidden bg-white shadow sm:rounded-md">
                        {loading ? (
                            <div className="p-4 text-center">Loading...</div>
                        ) : (
                            <ul role="list" className="divide-y divide-gray-200">
                                {companies.map((company) => (
                                    <li key={company.id}>
                                        <div className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <p className="truncate text-sm font-medium text-indigo-600">
                                                    {company.name}
                                                </p>
                                                <div className="ml-2 flex flex-shrink-0">
                                                    <p className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                                                        ID: {company.ahcccsProviderId}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="mt-2 sm:flex sm:justify-between">
                                                <div className="sm:flex">
                                                    <p className="flex items-center text-sm text-gray-500">
                                                        {company.email}
                                                    </p>
                                                </div>
                                                <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                                    <p>{company.phone}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                                {companies.length === 0 && (
                                    <li className="px-4 py-8 text-center text-gray-500">
                                        No companies found. Create one to get started.
                                    </li>
                                )}
                            </ul>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
