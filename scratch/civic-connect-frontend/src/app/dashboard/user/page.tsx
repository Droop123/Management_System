"use client";

import { useEffect, useState } from "react";
import {
    Card, CardContent, CardHeader, CardTitle,
    Button, Input, Badge,
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/components";
import { User, FileText, Heart, MapPin, Plus, Trash2, CheckCircle, Clock, Edit, Image as ImageIcon, X, Settings } from "lucide-react";
import api from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

export default function UserDashboard() {
    const [activeTab, setActiveTab] = useState("complaints");
    const [complaints, setComplaints] = useState<any[]>([]);
    const [userProfile, setUserProfile] = useState({
        name: "User",
        email: "user@example.com",
        role: "Citizen",
        joined: "Jan 2024"
    });

    // Create State
    const [newComplaint, setNewComplaint] = useState<{ title: string, description: string, category: string, location: string, image: File | null }>({
        title: "", description: "", category: "Infrastructure", location: "", image: null
    });

    // Edit State
    const [editComplaint, setEditComplaint] = useState<any>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/auth/profile/');
            setUserProfile({
                name: res.data.username,
                email: res.data.email,
                role: res.data.role,
                joined: "2024"
            });
        } catch (err) {
            console.error("Failed to fetch profile", err);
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

    useEffect(() => {
        fetchProfile();
        fetchComplaints();
    }, []);


    const handleSubmitComplaint = async () => {
        if (!newComplaint.title || !newComplaint.description) return;

        try {
            const formData = new FormData();
            formData.append('title', newComplaint.title);
            formData.append('description', newComplaint.description);
            formData.append('category', newComplaint.category);
            formData.append('location', newComplaint.location);
            if (newComplaint.image) {
                formData.append('image', newComplaint.image);
            }

            const res = await api.post('/complaints/', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setComplaints([res.data, ...complaints]);
            setNewComplaint({ title: "", description: "", category: "Infrastructure", location: "", image: null });
            alert("Complaint Submitted!");
        } catch (err) {
            console.error("Failed to submit complaint", err);
            alert("Failed to submit");
        }
    };

    const handleDeleteComplaint = async (id: number) => {
        if (!confirm("Are you sure you want to remove this complaint?")) return;
        try {
            await api.delete(`/complaints/${id}/`);
            setComplaints(complaints.filter(c => c.id !== id));
        } catch (err) {
            console.error("Failed to delete complaint", err);
        }
    };

    const handleEditClick = (complaint: any) => {
        setEditComplaint({ ...complaint }); // Copy to avoid direct mutation
        setIsEditOpen(true);
    };

    const handleUpdateComplaint = async () => {
        if (!editComplaint) return;
        try {
            const formData = new FormData();
            formData.append('title', editComplaint.title);
            formData.append('description', editComplaint.description);
            formData.append('category', editComplaint.category);
            formData.append('location', editComplaint.location || "");

            // Only append image if a new file object is present (not string url)
            if (editComplaint.newImage instanceof File) {
                formData.append('image', editComplaint.newImage);
            }

            const res = await api.patch(`/complaints/${editComplaint.id}/`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setComplaints(complaints.map(c => c.id === editComplaint.id ? res.data : c));
            setIsEditOpen(false);
            setEditComplaint(null);
            alert("Complaint Updated!");
        } catch (err) {
            console.error("Failed to update complaint", err);
            alert("Update failed");
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8 p-1"
        >
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Citizen Portal</h1>
                    <p className="text-slate-500 mt-1">Track your requests and manage your profile.</p>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button onClick={() => setActiveTab("complaints")} className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "complaints" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>Complaints</button>
                    <button onClick={() => setActiveTab("profile")} className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "profile" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>Profile</button>
                    <button onClick={() => setActiveTab("volunteer")} className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "volunteer" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>Volunteering</button>
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                    {activeTab === "complaints" && (
                        <motion.div
                            key="complaints"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-6"
                        >
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-semibold text-slate-800">My Reports</h2>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                                            <Plus className="mr-2 h-4 w-4" /> New Complaint
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
                                        <DialogHeader>
                                            <DialogTitle>File a Complaint</DialogTitle>
                                        </DialogHeader>
                                        <div className="space-y-4 py-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-semibold uppercase text-slate-500">Subject</label>
                                                <Input
                                                    placeholder="Brief title of the issue"
                                                    value={newComplaint.title}
                                                    onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                                                    className="bg-slate-50 border-slate-200"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-semibold uppercase text-slate-500">Category</label>
                                                    <Select
                                                        value={newComplaint.category}
                                                        onValueChange={(val) => setNewComplaint({ ...newComplaint, category: val })}
                                                    >
                                                        <SelectTrigger className="bg-slate-50 border-slate-200"><SelectValue /></SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                                                            <SelectItem value="Sanitation">Sanitation</SelectItem>
                                                            <SelectItem value="Safety">Safety</SelectItem>
                                                            <SelectItem value="Environment">Environment</SelectItem>
                                                            <SelectItem value="Other">Other</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-semibold uppercase text-slate-500">Location</label>
                                                    <Input
                                                        placeholder="Where is this?"
                                                        value={newComplaint.location}
                                                        onChange={(e) => setNewComplaint({ ...newComplaint, location: e.target.value })}
                                                        className="bg-slate-50 border-slate-200"
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-semibold uppercase text-slate-500">Photo (Optional)</label>
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => setNewComplaint({ ...newComplaint, image: e.target.files ? e.target.files[0] : null })}
                                                    className="bg-slate-50 border-slate-200 cursor-pointer"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-semibold uppercase text-slate-500">Details</label>
                                                <textarea
                                                    className="w-full min-h-[100px] rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
                                                    placeholder="Please provide specific details..."
                                                    value={newComplaint.description}
                                                    onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                                                />
                                            </div>
                                            <Button onClick={handleSubmitComplaint} className="w-full bg-blue-600 text-white font-semibold h-11">
                                                Submit Report
                                            </Button>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>

                            {/* Edit Dialog */}
                            {isEditOpen && editComplaint && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                                        <div className="flex justify-between items-center p-6 border-b border-slate-100">
                                            <h3 className="text-lg font-semibold">Edit Complaint</h3>
                                            <button onClick={() => setIsEditOpen(false)} className="text-slate-400 hover:text-slate-600">
                                                <X className="h-5 w-5" />
                                            </button>
                                        </div>
                                        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                                            <div className="space-y-2">
                                                <label className="text-xs font-medium text-slate-500">Subject</label>
                                                <Input value={editComplaint.title} onChange={(e) => setEditComplaint({ ...editComplaint, title: e.target.value })} />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-medium text-slate-500">Description</label>
                                                <textarea
                                                    className="w-full min-h-[100px] rounded-md border border-slate-200 p-2 text-sm"
                                                    value={editComplaint.description}
                                                    onChange={(e) => setEditComplaint({ ...editComplaint, description: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-medium text-slate-500">Update Photo (Optional)</label>
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => setEditComplaint({ ...editComplaint, newImage: e.target.files ? e.target.files[0] : null })}
                                                />
                                            </div>
                                            <Button onClick={handleUpdateComplaint} className="w-full bg-blue-600 text-white mt-4">Save Changes</Button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {complaints.length === 0 ? (
                                    <div className="col-span-full flex flex-col items-center justify-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                                        <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                                            <FileText className="h-6 w-6 text-slate-400" />
                                        </div>
                                        <p className="text-slate-500 font-medium">No complaints filed.</p>
                                        <p className="text-slate-400 text-sm">See something wrong? File a report.</p>
                                    </div>
                                ) : (
                                    complaints.map((complaint, index) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            key={complaint.id}
                                        >
                                            <Card className="hover:shadow-lg transition-all border-slate-200 group overflow-hidden h-full flex flex-col">
                                                {/* Image Preview */}
                                                {complaint.image && (
                                                    <div className="h-40 w-full overflow-hidden bg-slate-100 relative border-b border-slate-100">
                                                        <img
                                                            src={complaint.image}
                                                            alt={complaint.title}
                                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                    </div>
                                                )}

                                                <CardHeader className="pb-2 pt-4 px-4 relative">
                                                    <div className="flex justify-between items-start">
                                                        <div className="space-y-1">
                                                            <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                                                                {complaint.category}
                                                            </div>
                                                            <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                                                                {complaint.title}
                                                            </CardTitle>
                                                        </div>
                                                        <div className={`
                                                            px-2.5 py-0.5 rounded-full text-xs font-bold border whitespace-nowrap
                                                            ${complaint.status === 'RESOLVED' ? 'bg-green-50 text-green-700 border-green-200' :
                                                                complaint.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                                    'bg-yellow-50 text-yellow-700 border-yellow-200'}
                                                        `}>
                                                            {complaint.status}
                                                        </div>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="px-4 pb-4 flex flex-col flex-grow">
                                                    <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-grow">
                                                        {complaint.description}
                                                    </p>
                                                    <div className="pt-3 border-t border-slate-100 mt-2">
                                                        <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                                                            <div className="flex items-center gap-1.5">
                                                                <MapPin className="h-3.5 w-3.5" />
                                                                <span className="truncate max-w-[100px]">{complaint.location || "N/A"}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1.5">
                                                                <Clock className="h-3.5 w-3.5" />
                                                                <span>{new Date(complaint.created_at).toLocaleDateString()}</span>
                                                            </div>
                                                        </div>

                                                        {/* Actions: Edit/Delete - Only for Pending/InProgress? User said "edit or delete (only his own)" */}
                                                        {/* Usually resolved complaints shouldn't be deleted, but sticking to user request 'only his own' implied ownership */}
                                                        {complaint.status === "PENDING" && (
                                                            <div className="flex gap-2 justify-end">
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    className="h-8 px-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 border-slate-200"
                                                                    onClick={() => handleEditClick(complaint)}
                                                                >
                                                                    <Edit className="h-3.5 w-3.5 mr-1" /> Edit
                                                                </Button>
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    className="h-8 px-2 text-slate-600 hover:text-red-600 hover:bg-red-50 border-slate-200"
                                                                    onClick={() => handleDeleteComplaint(complaint.id)}
                                                                >
                                                                    <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                                                                </Button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === "profile" && (
                        <motion.div
                            key="profile"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card className="max-w-3xl mx-auto overflow-hidden shadow-xl border-slate-200">
                                <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                                    <div className="absolute -bottom-10 left-8 p-1 bg-white rounded-full">
                                        <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-2xl font-bold shadow-inner">
                                            {userProfile.name.charAt(0).toUpperCase()}
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-12 pb-8 px-8">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-900">{userProfile.name}</h2>
                                            <div className="text-slate-500 flex items-center gap-2">
                                                <Badge variant="secondary" className="mt-1">{userProfile.role}</Badge>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            <Settings className="h-4 w-4 mr-2" /> Edit Details
                                        </Button>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                                        <div className="space-y-1">
                                            <p className="text-xs font-semibold uppercase text-slate-400">Contact Email</p>
                                            <p className="font-medium text-slate-800">{userProfile.email}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs font-semibold uppercase text-slate-400">Member Since</p>
                                            <p className="font-medium text-slate-800">{userProfile.joined}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs font-semibold uppercase text-slate-400">Status</p>
                                            <div className="flex items-center gap-2 text-green-600 font-medium text-sm">
                                                <CheckCircle className="h-4 w-4" /> Account Verified
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {activeTab === "volunteer" && (
                        <motion.div
                            key="volunteer"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50"
                        >
                            <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                                <Heart className="h-10 w-10 text-red-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800">Community Events</h3>
                            <p className="text-slate-500 mt-2 max-w-md text-center">
                                We're working on gathering volunteer opportunities in your area. Check back soon to see how you can help!
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
