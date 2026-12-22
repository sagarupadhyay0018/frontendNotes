
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Api from "../services/Api";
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

            if (response.status === 201) {
                setUser(response.data.data);
                navigate("/home");
            }
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F5EEE5] grid lg:grid-cols-2">

            <section className="hidden lg:flex bg-[#E51B16] text-white p-16 flex-col justify-between relative overflow-hidden">
                <div className="absolute -right-32 -bottom-32 w-[600px] h-[600px] rounded-full border-[80px] border-white/10" />
                <div className="absolute right-20 top-1/3 w-64 h-64 rounded-full border-[40px] border-white/10" />

                <NavLink to="/register" className="relative text-3xl font-bold tracking-[-0.08em]">
                    NOTES<span className="text-black">.</span>
                </NavLink>

                <div className="relative">
                    <p className="text-xs uppercase tracking-[0.3em] font-bold mb-8">
                        START SOMETHING NEW / 002
                    </p>

                    <h1 className="text-7xl xl:text-8xl font-bold tracking-[-0.09em] leading-[0.9]">
                        Make
                        <br />
                        room for
                        <br />
                        <span className="text-black">ideas.</span>
                    </h1>

                    <p className="max-w-sm mt-10 text-white/75 leading-8">
                        Your own little archive for everything you don't want to forget.
                    </p>
                </div>

                <p className="relative text-xs uppercase tracking-[0.2em] text-white/65">
                    NOTES. / YOUR PERSONAL ARCHIVE
                </p>
            </section>

            <section className="flex items-center justify-center px-6 py-16 sm:px-12">
                <div className="w-full max-w-md">
                    <NavLink to="/register" className="lg:hidden text-3xl font-bold tracking-[-0.08em]">
                        NOTES<span className="text-[#E51B16]">.</span>
                    </NavLink>

                    <p className="text-xs uppercase tracking-[0.25em] text-[#E51B16] font-bold mt-12 lg:mt-0 mb-5">
                        CREATE YOUR SPACE / 001
                    </p>

                    <h2 className="text-5xl sm:text-6xl font-bold tracking-[-0.08em] leading-none">
                        Join us<span className="text-[#E51B16]">.</span>
                    </h2>

                    <p className="text-black/50 mt-5 mb-10">
                        A fresh space for your next big idea.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold mb-3">
                                Full name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                required
                                disabled={loading}
                                className="input-brand"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold mb-3">
                                Email address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                disabled={loading}
                                className="input-brand"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest font-bold mb-3">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                required
                                disabled={loading}
                                className="input-brand"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-700 bg-red-100 px-4 py-3">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-brand py-4 font-bold text-xs uppercase tracking-[0.2em] disabled:opacity-50"
                        >
                            {loading ? "Creating account..." : "Create account ↗"}
                        </button>
                    </form>

                    <p className="text-sm text-black/50 mt-8">
                        Already have an account?{" "}
                        <NavLink to="/login" className="text-[#E51B16] font-bold hover:underline">
                            Sign in
                        </NavLink>
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Register;
