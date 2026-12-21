import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Api from "../services/Api";
import useAuth from "../context/AuthContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await Api.post("/auth/login", {
                email,
                password
            });

            if (response.status !== 201) {
                setError("Invalid credentials");
                return;
            }

            setUser(response.data.data);
            navigate("/home");

        } catch (error) {
            setError(
                error.response?.data?.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-4">

            <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-stone-200/60 border border-stone-100">

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-14 h-14 bg-[#bd3028] rounded-2xl flex items-center justify-center mx-auto mb-5">
                        <span className="text-white text-3xl font-bold">N</span>
                    </div>

                    <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
                        Welcome back.
                    </h1>

                    <p className="text-stone-500 text-sm mt-2">
                        Your thoughts deserve a beautiful space.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                            Email address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            disabled={loading}
                            className="w-full bg-[#faf8f5] border border-stone-200 rounded-xl px-4 py-3.5 text-stone-800 placeholder-stone-400 outline-none focus:border-[#bd3028] focus:ring-2 focus:ring-red-100 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-semibold text-stone-700">
                                Password
                            </label>

                            <button
                                type="button"
                                className="text-xs text-[#bd3028] font-semibold hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            disabled={loading}
                            className="w-full bg-[#faf8f5] border border-stone-200 rounded-xl px-4 py-3.5 text-stone-800 placeholder-stone-400 outline-none focus:border-[#bd3028] focus:ring-2 focus:ring-red-100 transition"
                        />
                    </div>

                    {/* Remember */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            className="accent-[#bd3028] w-4 h-4"
                        />

                        <span className="text-sm text-stone-500">
                            Remember me
                        </span>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3">
                            {error}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#bd3028] hover:bg-[#a82721] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-lg shadow-red-900/10"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                {/* Register */}
                <p className="text-sm text-center text-stone-500 mt-5">
                    Don't have an account?{" "}
                    <NavLink
                        to="/register"
                        className="font-semibold text-[#bd3028] hover:text-[#a82721] transition"
                    >
                        Create account
                    </NavLink>
                </p>

            </div>
        </div>
    );
};

export default Login;