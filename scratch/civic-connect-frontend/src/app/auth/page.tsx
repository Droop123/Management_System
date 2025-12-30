"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [role, setRole] = useState("User");
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [generalError, setGeneralError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        // Clear tokens authentication data when visiting auth page
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('role');
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error for field when typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const validate = () => {
        let newErrors: { [key: string]: string } = {};
        let isValid = true;

        if (!formData.username.trim()) {
            newErrors.username = "Username is required";
            isValid = false;
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
            isValid = false;
        }

        if (!isLogin) {
            if (!formData.email.trim()) {
                newErrors.email = "Email is required";
                isValid = false;
            } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
                newErrors.email = "Email is invalid (must contain @)";
                isValid = false;
            }

            if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = "Passwords do not match";
                isValid = false;
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setGeneralError("");
        setSuccessMessage("");

        if (!validate()) return;

        try {
            if (isLogin) {
                // Login API
                const response = await api.post('/auth/login/', {
                    username: formData.username,
                    password: formData.password
                });

                const { access, refresh, role } = response.data;
                localStorage.setItem('access_token', access);
                localStorage.setItem('refresh_token', refresh);
                localStorage.setItem('role', role);

                setSuccessMessage("Login Successful! Redirecting...");
                setTimeout(() => router.push(`/dashboard/${role.toLowerCase()}`), 1000);
            } else {
                // Register API
                await api.post('/auth/register/', {
                    username: formData.username,
                    email: formData.email,
                    password: formData.password,
                    role: role.toUpperCase() // Backend expects uppercase 'ADMIN', 'USER' etc.
                });

                // Auto Login
                const loginResponse = await api.post('/auth/login/', {
                    username: formData.username,
                    password: formData.password
                });

                const { access, refresh } = loginResponse.data;
                localStorage.setItem('access_token', access);
                localStorage.setItem('refresh_token', refresh);
                localStorage.setItem('role', role);

                setSuccessMessage("Registration Successful! Redirecting...");
                setTimeout(() => router.push(`/dashboard/${role.toLowerCase()}`), 1000);
            }
        } catch (err: any) {
            console.error(err);
            if (err.response && err.response.data) {
                // Display backend errors
                const data = err.response.data;
                if (data.detail) setGeneralError(data.detail);
                else if (data.username) setErrors(prev => ({ ...prev, username: data.username[0] }));
                else if (data.password) setErrors(prev => ({ ...prev, password: data.password[0] }));
                else setGeneralError("An error occurred. Please try again.");
            } else {
                setGeneralError("Network error. Please make sure the backend is running.");
            }
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setErrors({});
        setGeneralError("");
        setSuccessMessage("");
        setFormData({ username: "", email: "", password: "", confirmPassword: "" });
        setRole("User");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto my-10 bg-white p-8 rounded-xl shadow-lg border border-slate-100"
        >
            <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
                {isLogin ? "Welcome Back" : "Create Account"}
            </h2>

            {generalError && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center">
                    {generalError}
                </div>
            )}

            {successMessage && (
                <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm text-center">
                    {successMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.username ? "border-red-500" : "border-slate-300"
                            }`}
                        placeholder="Enter your username"
                    />
                    {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
                </div>

                {/* Email - Register Only */}
                {!isLogin && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.email ? "border-red-500" : "border-slate-300"
                                    }`}
                                placeholder="Enter your email"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        {/* Role Selection */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-white"
                            >
                                <option value="User">User</option>
                                <option value="Admin">Admin</option>
                                <option value="Donor">Donor</option>
                            </select>
                        </div>
                    </motion.div>
                )}

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.password ? "border-red-500" : "border-slate-300"
                            }`}
                        placeholder="Enter your password"
                    />
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                {/* Confirm Password - Register Only */}
                {!isLogin && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${errors.confirmPassword ? "border-red-500" : "border-slate-300"
                                    }`}
                                placeholder="Confirm your password"
                            />
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                            )}
                        </div>
                    </motion.div>
                )}

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md mt-6"
                >
                    {isLogin ? "Login" : "Register"}
                </motion.button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                    onClick={toggleMode}
                    className="text-blue-600 font-semibold hover:underline bg-transparent border-none cursor-pointer"
                >
                    {isLogin ? "Register here" : "Login here"}
                </button>
            </div>
        </motion.div>
    );
}
