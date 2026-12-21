import { useState } from "react";
import Api from "../services/Api";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/AuthContext";

const Register = () => {
    const [name, setName] = useState("");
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
            const response = await Api.post("/auth/register", {
                name,
                email,
                password
            });

            if (response.status !== 201) {
                setError("Unable to create account. Please try again.");
                return;
            }

            setUser(response.data.data);
            navigate("/home");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-stone-200/60 border border-stone-100">

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-14 h-14 bg-[#bd3028] rounded-2xl flex items-center justify-center mx-auto mb-5">
                        <span className="text-white text-3xl font-bold">N</span>
                    </div>

                    <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
                        Create account.
                    </h1>

                    <p className="text-stone-500 text-sm mt-2">
                        Start organizing your thoughts beautifully.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                            Full name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            required
                            disabled={loading}
                            className="w-full bg-[#faf8f5] border border-stone-200 rounded-xl px-4 py-3.5 text-stone-800 placeholder-stone-400 outline-none focus:border-[#bd3028] focus:ring-2 focus:ring-red-100 transition"
                        />
                    </div>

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
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create a password"
                            required
                            minLength={6}
                            disabled={loading}
                            className="w-full bg-[#faf8f5] border border-stone-200 rounded-xl px-4 py-3.5 text-stone-800 placeholder-stone-400 outline-none focus:border-[#bd3028] focus:ring-2 focus:ring-red-100 transition"
                        />
                    </div>

                    {/* Error */}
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
                        {loading ? "Creating account..." : "Create account"}
                    </button>

                </form>

                {/* Login */}
                <p className="text-center text-sm text-stone-500 mt-8">
                    Already have an account?{" "}
                    <NavLink
                        to="/login"
                        className="font-semibold text-[#bd3028] hover:text-[#a82721] transition"
                    >
                        Login
                    </NavLink>
                </p>

            </div>
        </div>
    );
};

export default Register;