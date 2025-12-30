"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 mt-20 border-t border-gray-800">
            <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10">

                {/* Logo + About */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white">
                        <ShieldCheck className="w-6 h-6 text-blue-500" />
                        <span className="text-xl font-bold">CivicConnect</span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-400">
                        Empowering citizens to raise complaints, donate, and volunteer for a better, safer, and cleaner society.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                        <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                        <li><Link href="/donations" className="hover:text-blue-400 transition-colors">Donations</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>📍 Karachi, Pakistan</li>
                        <li>📧 support@civicconnect.com</li>
                        <li>📞 +92 123 456789</li>
                    </ul>
                </div>
            </div>

            <div className="text-center text-sm text-gray-600 mt-12 border-t border-gray-800 pt-8">
                © 2025 CivicConnect. All rights reserved.
            </div>
        </footer>
    );
}
