"use client";

import { useState, useEffect } from "react";
import {
    Card, CardHeader, CardTitle, CardContent,
    Button, Input, Badge,
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
    Select, SelectTrigger, SelectValue, SelectContent, SelectItem
} from "@/components/ui/components";
import { HandCoins, PlusCircle, Clock, CheckCircle2, TrendingUp, Heart, GraduationCap, Stethoscope, ShieldAlert, Users } from "lucide-react";
import api from "@/lib/api";
import { motion } from "framer-motion";
import jsPDF from "jspdf";

export default function DonorDashboard() {
    // Donations fetched from API
    const [donations, setDonations] = useState<any[]>([]);
    const [myDonations, setMyDonations] = useState<any[]>([]); // Pending

    const fetchDonations = async () => {
        try {
            const res = await api.get('/donations/');
            const allDonations = res.data;
            setDonations(allDonations.filter((d: any) => d.status === 'COMPLETED'));
            setMyDonations(allDonations.filter((d: any) => d.status === 'PENDING'));
        } catch (err) {
            console.error("Failed to fetch donations", err);
        }
    };

    useEffect(() => {
        fetchDonations();
    }, []);

    // Form state for new donation
    const [form, setForm] = useState({
        project: "",
        type: "",
        amount: "",
    });

    const handleSubmit = async () => {
        if (!form.project || !form.type || !form.amount) {
            alert("Please fill all fields.");
            return;
        }

        try {
            await api.post('/donations/', {
                project_name: form.project,
                type: form.type,
                amount: form.amount,
                status: "PENDING"
            });
            fetchDonations();
            setForm({ project: "", type: "", amount: "" });
            alert("Donation added successfully! (Close modal manually)");
        } catch (err) {
            console.error("Failed to add donation", err);
            alert("Failed to add donation");
        }
    };

    const handleDownloadCertificate = (donation: any) => {
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        // Background / Border
        doc.setLineWidth(2);
        doc.setDrawColor(21, 128, 61); // Green border
        doc.rect(10, 10, 277, 190);

        doc.setLineWidth(0.5);
        doc.rect(15, 15, 267, 180);

        // Header
        doc.setFont("helvetica", "bold");
        doc.setFontSize(40);
        doc.setTextColor(21, 128, 61);
        doc.text("Certificate of Donation", 148.5, 50, { align: "center" });

        // Subheader
        doc.setFont("helvetica", "normal");
        doc.setFontSize(16);
        doc.setTextColor(100, 100, 100);
        doc.text("This certificate is proudly presented to", 148.5, 75, { align: "center" });

        // Donor Name (using username or a placeholder if name missing)
        doc.setFont("times", "bolditalic");
        doc.setFontSize(30);
        doc.setTextColor(0, 0, 0);
        doc.text(donation.donor_username || "Generous Donor", 148.5, 95, { align: "center" });

        // Body Text
        doc.setFont("helvetica", "normal");
        doc.setFontSize(16);
        doc.setTextColor(100, 100, 100);
        doc.text("For your generous contribution of", 148.5, 115, { align: "center" });

        // Amount
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.setTextColor(21, 128, 61);
        doc.text(`PKR ${donation.amount}`, 148.5, 130, { align: "center" });

        // Project Info
        doc.setFont("helvetica", "normal");
        doc.setFontSize(16);
        doc.setTextColor(100, 100, 100);
        doc.text(`Towards the project: ${donation.project_name} (${donation.type})`, 148.5, 145, { align: "center" });

        // Date & Signature area
        doc.setFontSize(12);
        doc.text(`Date: ${new Date(donation.date).toLocaleDateString()}`, 40, 170);

        doc.setLineWidth(0.5);
        doc.line(200, 170, 260, 170);
        doc.text("Authorized Signature", 230, 175, { align: "center" });
        doc.setFontSize(10);
        doc.text("CivicConnect Foundation", 230, 180, { align: "center" });

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(150, 150, 150);
        doc.text("Thank you for making a difference.", 148.5, 185, { align: "center" });

        doc.save(`Certificate_${donation.project_name}.pdf`);
    };

    // Derived Stats
    const totalDonated = donations.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0);
    const causesSupported = new Set(donations.map(d => d.type)).size;

    const getIconForType = (type: string) => {
        switch (type) {
            case 'Education': return <GraduationCap className="h-5 w-5 text-blue-500" />;
            case 'Health': return <Stethoscope className="h-5 w-5 text-red-500" />;
            case 'Emergency': return <ShieldAlert className="h-5 w-5 text-orange-500" />;
            case 'Welfare': return <Users className="h-5 w-5 text-green-500" />;
            default: return <Heart className="h-5 w-5 text-pink-500" />;
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8 p-1"
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Donor Dashboard</h1>
                    <p className="text-slate-500 mt-1">Your generosity is changing lives.</p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all rounded-full px-6">
                            <PlusCircle className="h-4 w-4 mr-2" />
                            Make a Donation
                        </Button>
                    </DialogTrigger>

                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Make a Difference</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 mt-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Project Name</label>
                                <Input
                                    placeholder="e.g. City School Fund"
                                    value={form.project}
                                    onChange={(e) => setForm({ ...form, project: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Cause Type</label>
                                <Select
                                    value={form.type}
                                    onValueChange={(value) => setForm({ ...form, type: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Cause" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Education">Education</SelectItem>
                                        <SelectItem value="Health">Health</SelectItem>
                                        <SelectItem value="Emergency">Emergency</SelectItem>
                                        <SelectItem value="Welfare">Welfare</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-slate-500">Amount (₨)</label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={form.amount}
                                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    className="text-lg font-medium"
                                />
                            </div>

                            <Button onClick={handleSubmit} className="w-full bg-green-600 hover:bg-green-700 text-white h-11 text-base">
                                Confirm Donation
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Impact Stats */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="bg-gradient-to-br from-green-500 to-emerald-600 border-none text-white shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-20">
                            <HandCoins className="h-24 w-24" />
                        </div>
                        <CardHeader className="pb-2 relative z-10">
                            <CardTitle className="text-green-100 font-medium text-sm uppercase tracking-wider">Total Contribution</CardTitle>
                        </CardHeader>
                        <CardContent className="relative z-10">
                            <div className="text-4xl font-bold">₨ {totalDonated.toLocaleString()}</div>
                            <p className="text-green-100/80 text-sm mt-1">Thank you for your support!</p>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="border-l-4 border-l-blue-500 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Causes Supported</CardTitle>
                            <Heart className="h-4 w-4 text-pink-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{causesSupported}</div>
                            <p className="text-slate-500 text-sm">Unique initiatives impacted</p>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="border-l-4 border-l-yellow-500 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Pending</CardTitle>
                            <Clock className="h-4 w-4 text-yellow-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{myDonations.length}</div>
                            <p className="text-slate-500 text-sm">Awaiting verification</p>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Recent / Pending Donations (Left Column) */}
                <div className="lg:col-span-2 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Clock className="h-5 w-5 text-slate-400" />
                            <h2 className="text-lg font-semibold text-slate-800">Pending Validations</h2>
                        </div>

                        {myDonations.length === 0 ? (
                            <Card className="bg-slate-50 border-dashed">
                                <CardContent className="flex flex-col items-center justify-center py-10 text-slate-500">
                                    <CheckCircle2 className="h-10 w-10 mb-2 text-slate-300" />
                                    <p>All contributions processed.</p>
                                </CardContent>
                            </Card>
                        ) : (
                            <div className="space-y-3">
                                {myDonations.map((d) => (
                                    <motion.div key={d.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <Card className="hover:shadow-md transition-shadow border-l-4 border-l-yellow-400">
                                            <CardContent className="flex items-center justify-between p-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                                        {getIconForType(d.type)}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">{d.project_name}</p>
                                                        <p className="text-xs text-slate-500 uppercase">{d.type}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-slate-900">₨ {d.amount}</p>
                                                    <Badge variant="outline" className="text-yellow-600 border-yellow-200 bg-yellow-50">Pending</Badge>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <CheckCircle2 className="h-5 w-5 text-slate-400" />
                            <h2 className="text-lg font-semibold text-slate-800">Contribution History</h2>
                        </div>

                        <Card className="overflow-hidden shadow-sm">
                            <CardContent className="p-0">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">Project / Cause</th>
                                            <th className="px-6 py-4 font-semibold">Date</th>
                                            <th className="px-6 py-4 font-semibold text-right">Amount</th>
                                            <th className="px-6 py-4 font-semibold text-right">Certificate</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {donations.map((d) => (
                                            <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-2 bg-slate-100 rounded-md text-slate-500">
                                                            {getIconForType(d.type)}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-slate-900">{d.project_name}</div>
                                                            <div className="text-xs text-slate-500">{d.type}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600">{d.date}</td>
                                                <td className="px-6 py-4 font-mono font-medium text-slate-900 text-right">₨ {d.amount}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <Button onClick={() => handleDownloadCertificate(d)} size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-8">
                                                        Download
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column (Info / Promo) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                    className="space-y-6"
                >
                    <Card className="bg-slate-900 text-white border-none shadow-xl">
                        <CardHeader>
                            <CardTitle className="text-lg">Your Impact</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-300 text-sm leading-relaxed">
                                Every donation helps build a stronger community. Your contributions have helped fund {causesSupported} distinct cause areas this year.
                            </p>
                            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-3/4 rounded-full" />
                            </div>
                            <p className="text-xs text-slate-400">Keep it up! You're a top contributor.</p>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    );
}
