"use client";

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('role');
        router.push('/');
    };

    const isDashboard = pathname?.startsWith('/dashboard');

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <ShieldCheck className="w-8 h-8 text-primary" />
                    </div>
                    <span className="text-2xl font-bold text-gray-900 tracking-tight">
                        Civic<span className="text-primary">Connect</span>
                    </span>
                </Link>
                <div className="space-x-8 hidden md:flex items-center">
                    <Link href="/" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        Home
                    </Link>
                    <Link href="/about" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        About Us
                    </Link>
                    <Link href="/contact" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        Contact Us
                    </Link>

                    {isDashboard ? (
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-red-500/30 hover:shadow-red-500/40 hover:-translate-y-0.5 transition-all"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link
                            href="/auth"
                            className="bg-primary text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
                        >
                            Login / Register
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

