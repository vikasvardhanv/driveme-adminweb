'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getCookie, deleteCookie } from 'cookies-next';

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const userData = getCookie('user');
        if (userData) {
            setUser(JSON.parse(userData as string));
        }
    }, []);

    const handleLogout = () => {
        deleteCookie('token');
        deleteCookie('user');
        router.push('/login');
    };

    const navLinks = [
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'Companies', href: '/companies' },
        { name: 'Trips', href: '/trips' },
    ];

    return (
        <nav className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between">
                    <div className="flex">
                        <div className="flex flex-shrink-0 items-center">
                            <span className="text-xl font-bold text-indigo-600">YazDrive Admin</span>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium ${pathname === link.href
                                            ? 'border-indigo-500 text-gray-900'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center">
                        <span className="mr-4 text-sm text-gray-700 hidden sm:block">
                            {user?.firstName ? `Welcome, ${user.firstName}` : ''}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="rounded-md bg-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
