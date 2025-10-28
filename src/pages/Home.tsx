import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, User, LogIn, UserPlus } from "lucide-react";

const Home: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setIsLoggedIn(true);
            setUsername(JSON.parse(storedUser).username);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setIsLoggedIn(false);
        setUsername(null);
        navigate("/login");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 px-3 sm:px-4 py-6 sm:py-8">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-white/15 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-3xl p-6 sm:p-10 w-full max-w-[90%] sm:max-w-md md:max-w-lg text-white text-center"
            >
                {/* 🌟 Chưa đăng nhập */}
                {!isLoggedIn && (
                    <>
                        <motion.h1
                            className="text-3xl sm:text-4xl font-extrabold mb-3 drop-shadow-lg break-words"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                        >
                            Welcome 👋
                        </motion.h1>
                        <motion.p
                            className="text-white/90 mb-8 text-sm sm:text-base leading-relaxed px-1"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            Manage your account, register new users, or log in
                            to continue your journey.
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            {/* Login Button */}
                            <Link
                                to="/login"
                                className="flex items-center justify-center gap-2 py-3 px-4 w-full sm:w-1/2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 focus:ring-4 focus:ring-cyan-300 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
                            >
                                <LogIn size={18} />
                                Login
                            </Link>

                            {/* Sign Up Button */}
                            <Link
                                to="/signup"
                                className="flex items-center justify-center gap-2 py-3 px-4 w-full sm:w-1/2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 focus:ring-4 focus:ring-pink-300 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
                            >
                                <UserPlus size={18} />
                                Sign Up
                            </Link>
                        </motion.div>

                        <p className="text-xs sm:text-sm text-white/60 mt-8">
                            Designed by{" "}
                            <span className="font-semibold">
                                Nguyen Thanh Nhat
                            </span>
                        </p>
                    </>
                )}

                {/* ✅ Đã đăng nhập */}
                {isLoggedIn && (
                    <>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-col items-center justify-center space-y-5 sm:space-y-6"
                        >
                            <div className="bg-gradient-to-br from-purple-500 to-pink-400 rounded-full w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shadow-lg">
                                <User
                                    size={36}
                                    className="text-white sm:size-42"
                                />
                            </div>

                            <div className="px-2">
                                <h1 className="text-2xl sm:text-3xl font-extrabold drop-shadow-lg break-words">
                                    Hello,{" "}
                                    <span className="text-pink-300">
                                        {username}
                                    </span>{" "}
                                    🌈
                                </h1>
                                <p className="text-white/80 mt-2 text-sm sm:text-base">
                                    Welcome back! Hope you have a wonderful day
                                    ✨
                                </p>
                            </div>

                            {/* Logout Button */}
                            <motion.button
                                onClick={handleLogout}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center cursor-pointer justify-center gap-2 w-full sm:w-1/2 py-3 px-4 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 focus:ring-4 focus:ring-rose-300 text-white font-semibold rounded-xl shadow-lg transition-all duration-300"
                            >
                                <LogOut size={18} />
                                Logout
                            </motion.button>
                        </motion.div>

                        <p className="text-xs sm:text-sm text-white/60 mt-10">
                            Designed by{" "}
                            <span className="font-semibold">
                                Nguyen Thanh Nhat
                            </span>
                        </p>
                    </>
                )}
            </motion.div>
        </div>
    );
};

export default Home;
