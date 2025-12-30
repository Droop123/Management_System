"use client";

import { useState, useEffect } from "react";
import {
    Card, CardContent, CardHeader, CardTitle,
    Button, Input, Badge,
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/components";
import { Edit, Trash2, Search, Plus, Users, MessageSquare, HandCoins, CheckCircle, XCircle, TrendingUp, AlertCircle, Shield } from "lucide-react";
import api from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminUsersPage() {
    const [activeTab, setActiveTab] = useState("users");

    // Data States
    const [users, setUsers] = useState<any[]>([]);
    const [complaints, setComplaints] = useState<any[]>([]);
    const [donations, setDonations] = useState<any[]>([]);

    // Filter States
    const [filterRole, setFilterRole] = useState("all");
    const [search, setSearch] = useState("");

    // User Modal States
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userRole, setUserRole] = useState("USER");

    // Delete Complaint State
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [complaintToDelete, setComplaintToDelete] = useState<any>(null);
    const [deleteReason, setDeleteReason] = useState("");

    // Fetch Data
    const fetchUsers = async () => {
        try {
            const res = await api.get('/auth/users/');
            setUsers(res.data);
        } catch (err) {
            console.error("Failed to fetch users", err);
        }
    };

    const fetchComplaints = async () => {
        try {
            const res = await api.get('/complaints/');
            setComplaints(res.data);
        } catch (err) {
            console.error("Failed to fetch complaints", err);
        }
    };

    const fetchDonations = async () => {
        try {
            const res = await api.get('/donations/');
            setDonations(res.data);
        } catch (err) {
            console.error("Failed to fetch donations", err);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchComplaints();
        fetchDonations();
    }, []);

    // User Management Handlers
    const handleAddUser = async () => {
        if (!userName.trim() || !userEmail.trim()) return;
        try {
            await api.post('/auth/register/', {
                username: userName,
                email: userEmail,
                password: "password123", // Default password
                role: userRole,
            });
            fetchUsers();
            setUserName("");
            setUserEmail("");
            alert("User added! (Default password: password123)");
        } catch (err) {
            console.error("Failed to add user", err);
            alert("Failed to add user");
        }
    };

    const handleDeleteUser = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await api.delete(`/auth/users/${id}/`);
            setUsers(users.filter((u) => u.id !== id));
        } catch (err) {
            console.error("Failed to delete user", err);
        }
    };

    // Status Updates
    const updateComplaintStatus = async (id: number, newStatus: string) => {
        try {
            await api.patch(`/complaints/${id}/`, { status: newStatus });
            setComplaints(complaints.map(c => c.id === id ? { ...c, status: newStatus } : c));
        } catch (err) {
            console.error("Failed to update complaint", err);
        }
    };

    const updateDonationStatus = async (id: number, newStatus: string) => {
        try {
            await api.patch(`/donations/${id}/`, { status: newStatus });
            setDonations(donations.map(d => d.id === id ? { ...d, status: newStatus } : d));
        } catch (err) {
            console.error("Failed to update donation", err);
        }
    };

    // Admin Delete Complaint Handler
    const initiateDeleteComplaint = (complaint: any) => {
        setComplaintToDelete(complaint);
        setDeleteReason("Violation of community guidelines."); // Default reason
        setIsDeleteOpen(true);
    };

    const confirmDeleteComplaint = async () => {
        if (!complaintToDelete || !deleteReason) return;

        try {
            await api.post(`/complaints/${complaintToDelete.id}/admin_delete/`, { reason: deleteReason });
            setComplaints(complaints.filter(c => c.id !== complaintToDelete.id));
            setIsDeleteOpen(false);
            setComplaintToDelete(null);
            setDeleteReason("");
            alert("Complaint deleted and user notified.");
        } catch (err) {
            console.error("Failed to delete complaint", err);
            alert("Failed to delete complaint.");
        }
    };

    // Filter Users
    const filteredUsers = users.filter(
        (user) =>
            (filterRole === "all" || user.role === filterRole) &&
            user.username.toLowerCase().includes(search.toLowerCase())
    );

    // Derived Stats
    const totalUsers = users.length;
    const pendingComplaints = complaints.filter(c => c.status !== 'RESOLVED').length;
    const totalDonations = donations.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8 p-1"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
                    <p className="text-slate-500 mt-1">Manage users, complaints, and donations efficiently.</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm text-sm text-slate-600">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <span>Administrator Access</span>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-3">
                <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="border-l-4 border-l-blue-500 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Total Users</CardTitle>
                            <Users className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{totalUsers}</div>
                            <p className="text-xs text-slate-500">Registered on platform</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="border-l-4 border-l-orange-500 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Active Complaints</CardTitle>
                            <AlertCircle className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{pendingComplaints}</div>
                            <p className="text-xs text-slate-500">Pending resolution</p>
                        </CardContent>
                    </Card>
                </motion.div>
                <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="border-l-4 border-l-green-500 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Total Funds</CardTitle>
                            <TrendingUp className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">₨ {totalDonations.toLocaleString()}</div>
                            <p className="text-xs text-slate-500">Raised for causes</p>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Navigation Tabs */}
            <div className="border-b border-slate-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    {['users', 'complaints', 'donations'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`
                                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors capitalize
                                ${activeTab === tab
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
                            `}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            <AnimatePresence mode="wait">
                {/* USERS TAB */}
                {activeTab === "users" && (
                    <motion.div
                        key="users"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                    >
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <div className="flex gap-3 w-full sm:w-auto items-center">
                                <div className="relative w-full sm:w-64">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                                    <Input
                                        placeholder="Search users..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-9 bg-white"
                                    />
                                </div>
                                <Select value={filterRole} onValueChange={setFilterRole}>
                                    <SelectTrigger className="w-[180px] bg-white">
                                        <SelectValue placeholder="Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Roles</SelectItem>
                                        <SelectItem value="USER">User</SelectItem>
                                        <SelectItem value="VOLUNTEER">Volunteer</SelectItem>
                                        <SelectItem value="DONOR">Donor</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button className="bg-slate-900 text-white hover:bg-slate-800 shadow-md transition-all hover:scale-105">
                                        <Plus className="h-4 w-4 mr-2" /> Add New User
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader><DialogTitle>Add New User</DialogTitle></DialogHeader>
                                    <div className="space-y-4 pt-4">
                                        <Input placeholder="Username" value={userName} onChange={(e) => setUserName(e.target.value)} />
                                        <Input placeholder="Email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
                                        <Select value={userRole} onValueChange={setUserRole}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="USER">User</SelectItem>
                                                <SelectItem value="VOLUNTEER">Volunteer</SelectItem>
                                                <SelectItem value="DONOR">Donor</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Button onClick={handleAddUser} className="w-full bg-blue-600 hover:bg-blue-700 text-white">Create User</Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>

                        <Card className="overflow-hidden shadow-lg border-0 ring-1 ring-slate-200">
                            <CardContent className="p-0">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">User Details</th>
                                            <th className="px-6 py-4 font-semibold">Role</th>
                                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {filteredUsers.map((user) => (
                                            <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                                            {user.username.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-slate-900">{user.username}</div>
                                                            <div className="text-slate-500 text-xs">{user.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge className={
                                                        user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' :
                                                            user.role === 'DONOR' ? 'bg-green-600 text-white hover:bg-green-700' :
                                                                user.role === 'VOLUNTEER' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' :
                                                                    'bg-blue-600 text-white hover:bg-blue-700'
                                                    }>
                                                        {user.role}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-red-600 hover:bg-red-50" onClick={() => handleDeleteUser(user.id)}>
                                                        <Trash2 className="h-5 w-5" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {/* COMPLAINTS TAB */}
                {activeTab === "complaints" && (
                    <motion.div
                        key="complaints"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                    >
                        {/* DELETE DIALOG */}
                        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Delete Complaint</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <p className="text-sm text-slate-600">
                                        Are you sure you want to delete the complaint "{complaintToDelete?.title}"? This action cannot be undone.
                                    </p>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Reason for Deletion (Will be emailed to user)</label>
                                        <textarea
                                            className="w-full min-h-[100px] rounded-md border border-slate-200 p-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                                            placeholder="e.g. Violation of community guidelines..."
                                            value={deleteReason}
                                            onChange={(e) => setDeleteReason(e.target.value)}
                                        />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
                                        <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={confirmDeleteComplaint}>
                                            Delete & Notify
                                        </Button>
                                    </DialogFooter>
                                </div>
                            </DialogContent>
                        </Dialog>

                        <Card className="overflow-hidden shadow-lg border-0 ring-1 ring-slate-200">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                                <CardTitle className="text-base text-slate-700">Complaint Management</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">Issue</th>
                                            <th className="px-6 py-4 font-semibold">Category</th>
                                            <th className="px-6 py-4 font-semibold">Reported By</th>
                                            <th className="px-6 py-4 font-semibold">Status</th>
                                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {complaints.map((c) => (
                                            <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-slate-900">
                                                    {c.title}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-600">
                                                        {c.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600">{c.created_username}</td>
                                                <td className="px-6 py-4">
                                                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${c.status === "RESOLVED" ? "bg-green-50 text-green-700 border-green-200" :
                                                        c.status === "IN_PROGRESS" ? "bg-blue-50 text-blue-700 border-blue-200" :
                                                            "bg-yellow-50 text-yellow-700 border-yellow-200"
                                                        }`}>
                                                        {c.status === "RESOLVED" && <CheckCircle className="h-3 w-3" />}
                                                        {c.status}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50"
                                                            title="Delete Complaint"
                                                            onClick={() => initiateDeleteComplaint(c)}
                                                        >
                                                            <Trash2 className="h-5 w-5" />
                                                        </Button>
                                                        {c.status !== "RESOLVED" && (
                                                            <>
                                                                <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => updateComplaintStatus(c.id, "IN_PROGRESS")}>
                                                                    Processing
                                                                </Button>
                                                                <Button size="sm" className="h-8 text-xs bg-green-600 hover:bg-green-700 text-white" onClick={() => updateComplaintStatus(c.id, "RESOLVED")}>
                                                                    Resolve
                                                                </Button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {/* DONATIONS TAB */}
                {activeTab === "donations" && (
                    <motion.div
                        key="donations"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                    >
                        <Card className="overflow-hidden shadow-lg border-0 ring-1 ring-slate-200">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                                <CardTitle className="text-base text-slate-700">Donations Overview</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">Project</th>
                                            <th className="px-6 py-4 font-semibold">Donor</th>
                                            <th className="px-6 py-4 font-semibold">Amount</th>
                                            <th className="px-6 py-4 font-semibold">Status</th>
                                            <th className="px-6 py-4 font-semibold text-right">Verification</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {donations.map((d) => (
                                            <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-slate-900">{d.project_name}</td>
                                                <td className="px-6 py-4 text-slate-600">{d.donor_username}</td>
                                                <td className="px-6 py-4 font-mono text-slate-700">₨ {d.amount}</td>
                                                <td className="px-6 py-4">
                                                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${d.status === "COMPLETED" ? "bg-green-50 text-green-700 border-green-200" :
                                                        "bg-orange-50 text-orange-700 border-orange-200"
                                                        }`}>
                                                        {d.status}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    {d.status !== "COMPLETED" && (
                                                        <Button size="sm" className="h-8 text-xs bg-green-600 hover:bg-green-700 text-white" onClick={() => updateDonationStatus(d.id, "COMPLETED")}>
                                                            <CheckCircle className="h-3 w-3 mr-1" /> Mark Verified
                                                        </Button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
