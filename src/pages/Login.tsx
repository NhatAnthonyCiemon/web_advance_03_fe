import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    XCircle,
    CheckCircle,
    Eye,
    EyeOff,
    Mail,
    Lock,
    ArrowLeft,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const Login: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [clientError, setClientError] = useState("");
    const [serverError, setServerError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setClientError("");
        setServerError("");
        setSuccess(false);
        setLoading(true);

        // ✅ Client validation
        if (!email || !password) {
            setClientError("Please fill in both email and password.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setClientError("Invalid email address.");
            return;
        }

        // ✅ Fake backend check
        if (email === "test@email.com" && password === "123456") {
            setSuccess(true);
            toast.success("Login successful! Redirecting...", {
                duration: 2000,
            });
            localStorage.setItem(
                "user",
                JSON.stringify({ username: "John Doe" })
            );
            setTimeout(() => {
                navigate("/");
                setLoading(false);
            }, 2500);
        } else {
            setServerError("Incorrect email or password.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 px-4 py-8">
            <Toaster position="top-center" reverseOrder={false} />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative bg-white/15 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white"
            >
                {/* 🔙 Back to Home */}
                <Link
                    to="/"
                    className="absolute top-5 left-6 flex items-center gap-2 text-[#abff1d] hover:text-white transition-colors duration-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/40 rounded-lg px-2 py-1"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

                <div className="mb-8 mt-4 text-center">
                    <h1 className="text-4xl font-extrabold mb-2 drop-shadow-lg">
                        Welcome Back
                    </h1>
                    <p className="text-white/90 text-sm">
                        Log in to your account and continue your journey!
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="mb-2 font-semibold text-white text-sm flex items-center gap-2">
                            <Mail size={18} />
                            Email
                        </label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            className="w-full p-3 rounded-lg bg-white/90 text-gray-800 outline-none focus:ring-2 focus:ring-purple-300 transition placeholder-gray-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-2 font-semibold text-white text-sm flex items-center gap-2">
                            <Lock size={18} />
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 outline-none focus:ring-2 focus:ring-pink-300 transition placeholder-gray-400 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 transition"
                            >
                                {showPassword ? (
                                    <Eye size={20} />
                                ) : (
                                    <EyeOff size={20} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* 🔴 Client Error */}
                    {clientError && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 bg-red-500/20 border border-red-400 text-red-100 px-4 py-3 rounded-lg"
                        >
                            <XCircle size={18} />
                            <p className="text-sm">{clientError}</p>
                        </motion.div>
                    )}

                    {/* ⚠️ Server Error */}
                    {serverError && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 bg-red-600/30 border border-red-500 text-red-50 px-4 py-3 rounded-lg"
                        >
                            <XCircle size={18} />
                            <p className="text-sm">{serverError}</p>
                        </motion.div>
                    )}

                    {/* ✅ Success */}
                    {success && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex items-center gap-3 bg-green-500/30 border border-green-400 text-green-50 px-4 py-3 rounded-lg"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{
                                    scale: [0.8, 1.2, 1],
                                    rotate: [0, 15, -15, 0],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 1.5,
                                    ease: "easeInOut",
                                }}
                            >
                                <CheckCircle
                                    size={20}
                                    className="text-green-300"
                                />
                            </motion.div>

                            <motion.p
                                className="text-sm font-medium"
                                initial={{ opacity: 0.7 }}
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 1.5,
                                    ease: "easeInOut",
                                }}
                            >
                                Logging you in... Redirecting ✨
                            </motion.p>
                        </motion.div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 rounded-lg font-bold text-lg mt-6 transition transform hover:scale-105 ${
                            loading
                                ? "bg-gray-400/50 cursor-not-allowed"
                                : "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 shadow-lg text-white cursor-pointer"
                        }`}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="animate-spin">⏳</span>
                                Logging in...
                            </span>
                        ) : (
                            "Login"
                        )}
                    </button>
                </form>

                <p className="text-center text-white/70 text-sm mt-6">
                    Don’t have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-white font-semibold hover:underline"
                    >
                        Sign up
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
