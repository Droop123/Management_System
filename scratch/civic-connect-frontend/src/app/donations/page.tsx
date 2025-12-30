"use client";
import { Button } from "@/components/ui/components";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function DonationsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full border border-gray-100">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-10 h-10 text-red-500" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Support Our Cause</h1>
                <p className="text-gray-600 mb-8">
                    Your contributions help us build a better, cleaner, and safer community.
                    Donations are currently processed through our secure dashboard.
                </p>
                <div className="space-y-4">
                    <Link href="/auth">
                        <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl">
                            Login to Donate
                        </Button>
                    </Link>
                    <Link href="/">
                        <Button variant="outline" className="w-full py-6 text-lg rounded-xl">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
