import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    CheckCircle,
    XCircle,
    Eye,
    EyeOff,
    Mail,
    User,
    Lock,
    ArrowLeft,
} from "lucide-react";
import { useRegisterUser } from "../hooks/useRegisterUser";

const SignUp: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [userName, setUserName] = useState("");
    const [clientError, setClientError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { mutate, isPending, isError, isSuccess, error } = useRegisterUser();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setClientError("");

        if (!email || !password || !confirmPassword || !userName) {
            setClientError("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setClientError("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            setClientError("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setClientError("Passwords do not match.");
            return;
        }

        mutate(
            { email, password, username: userName },
            {
                onSuccess: () => {
                    setEmail("");
                    setPassword("");
                    setConfirmPassword("");
                    setUserName("");
                },
            }
        );
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 px-4 py-8">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-white/15 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white"
            >
                <Link
                    to="/"
                    className="absolute top-5 left-6 flex items-center gap-2 text-[#abff1d] hover:text-white transition-colors duration-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/40 rounded-lg px-2 py-1"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>
                <div className="mb-8 text-center mt-4">
                    <h1 className="text-4xl font-extrabold mb-2 drop-shadow-lg">
                        Create Account
                    </h1>
                    <p className="text-white/90 text-sm">
                        Join us today and start exploring!
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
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

                    {/* Username */}
                    <div>
                        <label className=" mb-2 font-semibold text-white text-sm flex items-center gap-2">
                            <User size={18} />
                            Username
                        </label>
                        <input
                            type="text"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            placeholder="Your username"
                            className="w-full p-3 rounded-lg bg-white/90 text-gray-800 outline-none focus:ring-2 focus:ring-purple-300 transition placeholder-gray-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className=" mb-2 font-semibold text-white text-sm flex items-center gap-2">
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

                    {/* Confirm Password */}
                    <div>
                        <label className=" mb-2 font-semibold text-white text-sm flex items-center gap-2">
                            <Lock size={18} />
                            Confirm Password
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                placeholder="••••••••"
                                className="w-full p-3 rounded-lg bg-white/90 text-gray-800 outline-none focus:ring-2 focus:ring-pink-300 transition placeholder-gray-400 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 transition"
                            >
                                {showConfirmPassword ? (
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
                    {isError && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 bg-red-600/30 border border-red-500 text-red-50 px-4 py-3 rounded-lg"
                        >
                            <XCircle size={18} />
                            <p className="text-sm">
                                {(error as any)?.response?.data?.mes ||
                                    "An unexpected error occurred."}
                            </p>
                        </motion.div>
                    )}

                    {/* ✅ Success */}
                    {isSuccess && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 bg-green-500/30 border border-green-400 text-green-50 px-4 py-3 rounded-lg"
                        >
                            <CheckCircle size={18} />
                            <p className="text-sm">
                                Registration successful! You can now log in.
                                <Link
                                    to="/login"
                                    className="text-black-500 font-semibold underline ml-1"
                                >
                                    Login here
                                </Link>
                            </p>
                        </motion.div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isPending}
                        className={`w-full py-3 rounded-lg font-bold text-lg mt-6 transition transform hover:scale-105 ${
                            isPending
                                ? "bg-gray-400/50 cursor-not-allowed"
                                : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg text-white cursor-pointer"
                        }`}
                    >
                        {isPending ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="animate-spin">⏳</span>
                                Registering...
                            </span>
                        ) : (
                            "Sign Up"
                        )}
                    </button>
                </form>

                <p className="text-center text-white/70 text-sm mt-6">
                    Already have an account?{" "}
                    <a
                        href="/login"
                        className="text-white font-semibold hover:underline"
                    >
                        Log in
                    </a>
                </p>
            </motion.div>
        </div>
    );
};

export default SignUp;
